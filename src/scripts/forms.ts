// Progressive enhancement for the quote and contact forms. Without JavaScript the forms
// post normally and the browser's built-in validation applies.

const MAX_FILES = 3;
const MAX_TOTAL = 4 * 1024 * 1024;
const FILE_TYPES = /\.(pdf|png|jpe?g)$/i;

type Errors = Record<string, string>;

type TurnstileApi = {
  render: (el: HTMLElement, opts: { sitekey: string; action: string; theme: 'light' }) => string;
  reset: (widgetId: string) => void;
  getResponse: (widgetId: string) => string | undefined;
};
const tsWindow = window as Window & { turnstile?: TurnstileApi };
let turnstileLoad: Promise<void> | undefined;

/** Load Turnstile once, in explicit-render mode, so each form keeps its own widget ID. */
function loadTurnstile(): Promise<void> {
  turnstileLoad ??= new Promise((resolve, reject) => {
    if (tsWindow.turnstile) return resolve();
    const script = document.createElement('script');
    script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
    script.async = true;
    script.addEventListener('load', () => resolve(), { once: true });
    script.addEventListener('error', () => reject(new Error('Turnstile failed to load')), { once: true });
    document.head.append(script);
  });
  return turnstileLoad;
}

function fieldMessage(el: HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement): string | null {
  const v = el.validity;
  if (v.valueMissing) return el.dataset.requiredMsg || 'This field is required.';
  if (v.typeMismatch && el.type === 'email') return 'Enter an email address like name@company.com.';
  if (v.tooLong) return 'This is too long.';
  if (!v.valid) return 'Check this field.';
  return null;
}

function checkFiles(input: HTMLInputElement | null): string | null {
  const files = input?.files ? [...input.files] : [];
  if (files.length > MAX_FILES) return `Attach up to ${MAX_FILES} files.`;
  if (files.reduce((n, f) => n + f.size, 0) > MAX_TOTAL)
    return 'Attachments must be 4 MB or less in total. Email larger drawings after we reply.';
  const bad = files.find((f) => !FILE_TYPES.test(f.name));
  if (bad) return `${bad.name} isn't a PDF, PNG or JPG file.`;
  return null;
}

function showErrors(form: HTMLFormElement, errors: Errors, message?: string) {
  const summary = form.querySelector<HTMLElement>('[data-form-summary]')!;
  const list = summary.querySelector<HTMLUListElement>('[data-summary-list]')!;
  const title = summary.querySelector<HTMLElement>('[data-summary-title]')!;

  form.querySelectorAll<HTMLElement>('[data-error-for]').forEach((p) => (p.textContent = ''));
  form.querySelectorAll('[aria-invalid]').forEach((el) => el.removeAttribute('aria-invalid'));
  list.replaceChildren();

  const entries = Object.entries(errors);
  if (!entries.length && !message) {
    summary.classList.add('hidden');
    return;
  }

  title.textContent = message ?? 'Check the highlighted fields';
  for (const [name, msg] of entries) {
    const control = form.querySelector<HTMLElement>(`[name="${name}"]`);
    const slot = form.querySelector<HTMLElement>(`[data-error-for="${name}"]`);
    // Errors inside a collapsed section: open it so the field and message are visible.
    slot?.closest('details')?.setAttribute('open', '');
    if (slot) slot.textContent = msg;
    control?.setAttribute('aria-invalid', 'true');
    const li = document.createElement('li');
    const a = document.createElement('a');
    a.href = `#${control?.id ?? ''}`;
    a.className = 'link';
    a.textContent = msg;
    a.addEventListener('click', (e) => {
      e.preventDefault();
      control?.focus();
    });
    li.append(a);
    list.append(li);
  }
  summary.classList.remove('hidden');
  summary.focus();
}

export function enhanceForms() {
  document.querySelectorAll<HTMLFormElement>('form[data-enhanced-form]').forEach((form) => {
    form.noValidate = true;
    const started = form.querySelector<HTMLInputElement>('[data-started-at]');
    if (started) started.value = String(Date.now());
    const submit = form.querySelector<HTMLButtonElement>('[data-submit]')!;
    const label = submit.textContent;

    const tsContainer = form.querySelector<HTMLElement>('[data-turnstile]');
    let widgetId: string | undefined;
    if (tsContainer) {
      loadTurnstile()
        .then(() => {
          widgetId = tsWindow.turnstile!.render(tsContainer, {
            sitekey: tsContainer.dataset.sitekey!,
            action: tsContainer.dataset.action!,
            theme: 'light',
          });
        })
        .catch(() => {
          const slot = form.querySelector<HTMLElement>('[data-error-for="cf-turnstile-response"]');
          if (slot) slot.textContent = 'The security check could not load. Check your connection, or email us instead.';
        });
    }
    const resetTurnstile = () => {
      if (widgetId !== undefined) tsWindow.turnstile?.reset(widgetId);
    };

    // Clear a field's error as soon as it's corrected.
    form.addEventListener('input', (e) => {
      const el = e.target as HTMLInputElement;
      if (el.getAttribute('aria-invalid') === 'true' && (el.type === 'file' ? !checkFiles(el) : el.validity.valid)) {
        el.removeAttribute('aria-invalid');
        const slot = form.querySelector<HTMLElement>(`[data-error-for="${el.name}"]`);
        if (slot) slot.textContent = '';
      }
    });

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const errors: Errors = {};
      form.querySelectorAll<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>('.field-input').forEach((el) => {
        const msg = fieldMessage(el);
        if (msg && !errors[el.name]) errors[el.name] = msg;
      });
      const fileMsg = checkFiles(form.querySelector<HTMLInputElement>('input[type="file"]'));
      if (fileMsg) errors.drawings = fileMsg;
      if (tsContainer && !(widgetId !== undefined && tsWindow.turnstile?.getResponse(widgetId))) {
        errors['cf-turnstile-response'] = 'Complete the security check before sending.';
      }
      if (Object.keys(errors).length) return showErrors(form, errors);

      showErrors(form, {});
      submit.disabled = true;
      submit.textContent = 'Sending…';
      try {
        const res = await fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
        const data = (await res.json().catch(() => ({}))) as { ok?: boolean; redirect?: string; errors?: Errors; message?: string };
        if (res.ok && data.ok) {
          window.location.assign(data.redirect ?? '/');
          return;
        }
        showErrors(form, data.errors ?? {}, data.message ?? (data.errors ? undefined : form.dataset.failMsg));
      } catch {
        showErrors(form, {}, form.dataset.failMsg);
      }
      // Tokens are single-use: get a fresh one before any retry.
      resetTurnstile();
      submit.disabled = false;
      submit.textContent = label;
    });
  });
}
