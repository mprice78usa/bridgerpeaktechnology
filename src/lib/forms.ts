// Server-side validation for the quote and contact forms. The browser checks the same
// rules for fast feedback, but this file is the source of truth.

export type FormKind = 'quote' | 'contact';

export const DURATIONS = ['Under 3 months', '3–6 months', '6–12 months', '12+ months', 'Not sure'] as const;

export const COVERAGE = ['Inside the trailers only', 'Inside and outdoors', 'Not sure'] as const;
export const POWER = ['Existing power', 'Temporary power', 'Off-grid power needed', 'Not sure'] as const;

/** Quote form services (brief V2). `value` is also the ?service= query value. */
export const SERVICES = [
  { value: 'jobsite', label: 'Jobsite connectivity' },
  { value: 'cabling', label: 'Structured cabling installation' },
  { value: 'network', label: 'Network design & buildout' },
  { value: 'managed', label: 'Managed services' },
  { value: 'multiple', label: 'Multiple services / complete project' },
  { value: 'other', label: 'Other / not sure' },
] as const;
export type ServiceValue = (typeof SERVICES)[number]['value'];
export const SERVICE_VALUES = SERVICES.map((s) => s.value) as readonly string[];

/** Optional field groups and the services that show (and accept) them. */
export const FIELD_GROUPS: Record<'jobsite' | 'build' | 'managed', readonly ServiceValue[]> = {
  jobsite: ['jobsite', 'multiple'],
  build: ['cabling', 'network', 'multiple'],
  managed: ['managed'],
};

export const PROJECT_TYPES = ['New construction', 'Tenant improvement', 'Existing building upgrade', 'Other'] as const;

/** Contact form inquiry types: the quote services plus a general inquiry. */
export const INQUIRIES = [...SERVICES.map((s) => s.label), 'General inquiry'] as const;

export const UPLOAD = {
  maxFiles: 3,
  // Keeps attachments well inside email size limits.
  maxTotalBytes: 4 * 1024 * 1024,
  accept: '.pdf,.png,.jpg,.jpeg',
  types: {
    'application/pdf': [0x25, 0x50, 0x44, 0x46], // %PDF
    'image/png': [0x89, 0x50, 0x4e, 0x47],
    'image/jpeg': [0xff, 0xd8, 0xff],
  } as Record<string, number[]>,
};

const LIMITS = { short: 120, medium: 200, long: 4000 };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export interface Attachment {
  filename: string;
  contentType: string;
  content: Buffer;
}

export interface Submission {
  kind: FormKind;
  fields: Record<string, string>;
  attachments: Attachment[];
}

export type Errors = Record<string, string>;

const clean = (v: FormDataEntryValue | null) => (typeof v === 'string' ? v.replace(/\r\n?/g, '\n').trim() : '');

/** Labels used in the email, in display order. */
export const FIELD_LABELS: Record<FormKind, [string, string][]> = {
  quote: [
    ['service', 'Service'],
    ['name', 'Full name'],
    ['company', 'Company'],
    ['email', 'Work email'],
    ['phone', 'Phone'],
    ['location', 'Project location'],
    ['start_date', 'Anticipated start'],
    ['requirements', 'About the project'],
    ['duration', 'Project duration'],
    ['trailers', 'Trailer count'],
    ['power', 'Power availability'],
    ['coverage', 'Coverage needs'],
    ['project_type', 'Project type'],
    ['square_feet', 'Approximate square footage'],
    ['bid_due', 'Bid due date'],
    ['existing_infra', 'Existing infrastructure'],
  ],
  contact: [
    ['inquiry', 'Inquiry type'],
    ['name', 'Full name'],
    ['company', 'Company'],
    ['email', 'Email'],
    ['phone', 'Phone'],
    ['message', 'Message'],
  ],
};

export async function parseSubmission(form: FormData): Promise<{ submission?: Submission; errors: Errors }> {
  const kind: FormKind = clean(form.get('kind')) === 'contact' ? 'contact' : 'quote';
  const errors: Errors = {};
  const fields: Record<string, string> = {};

  const text = (name: string, opts: { required?: string; max?: number } = {}) => {
    const value = clean(form.get(name));
    const max = opts.max ?? LIMITS.short;
    if (!value && opts.required) errors[name] = opts.required;
    else if (value.length > max) errors[name] = `Keep this under ${max} characters.`;
    if (value) fields[name] = value;
  };
  const oneOf = (name: string, options: readonly string[], required?: string) => {
    const value = clean(form.get(name));
    if (!value) {
      if (required) errors[name] = required;
      return;
    }
    if (!options.includes(value)) errors[name] = 'Choose one of the listed options.';
    else fields[name] = value;
  };

  text('name', { required: 'Enter your name.' });
  text('company');
  text('email', { required: 'Enter your email address.', max: LIMITS.medium });
  if (fields.email && !EMAIL_RE.test(fields.email)) errors.email = 'Enter an email address like name@company.com.';
  text('phone', { max: 40 });

  if (kind === 'quote') {
    const service = clean(form.get('service'));
    const svc = SERVICES.find((s) => s.value === service);
    if (!svc) errors.service = 'Choose what we can help you with.';
    else fields.service = svc.label;
    text('location', { required: 'Enter the project location, such as a town or general area.', max: LIMITS.medium });
    text('start_date', { max: 40 });
    text('requirements', { required: 'Tell us briefly about your project.', max: LIMITS.long });
    // Only the groups that apply to the chosen service are read; anything else is ignored.
    const applies = (group: keyof typeof FIELD_GROUPS) => !!svc && FIELD_GROUPS[group].includes(svc.value);
    if (applies('jobsite')) {
      oneOf('duration', DURATIONS);
      text('trailers', { max: 40 });
      oneOf('power', POWER);
      oneOf('coverage', COVERAGE);
    }
    if (applies('build')) {
      oneOf('project_type', PROJECT_TYPES);
      text('square_feet', { max: 40 });
      text('bid_due', { max: 40 });
    }
    if (applies('managed')) text('existing_infra', { max: LIMITS.long });
  } else {
    oneOf('inquiry', INQUIRIES, 'Choose an inquiry type.');
    text('message', { required: 'Enter a message.', max: LIMITS.long });
  }

  const attachments: Attachment[] = [];
  if (kind === 'quote') {
    const files = form.getAll('drawings').filter((f): f is File => f instanceof File && f.size > 0);
    const total = files.reduce((n, f) => n + f.size, 0);
    if (files.length > UPLOAD.maxFiles) errors.drawings = `Attach up to ${UPLOAD.maxFiles} files.`;
    else if (total > UPLOAD.maxTotalBytes) errors.drawings = 'Attachments must be 4 MB or less in total. Email larger drawings after we reply.';
    else {
      for (const file of files) {
        const buf = Buffer.from(await file.arrayBuffer());
        const type = Object.entries(UPLOAD.types).find(([, magic]) => magic.every((b, i) => buf[i] === b))?.[0];
        if (!type) {
          errors.drawings = `${file.name} isn't a PDF, PNG or JPG file.`;
          break;
        }
        const safeName = file.name.replace(/[^\w.\- ]+/g, '_').slice(0, 100) || 'attachment';
        attachments.push({ filename: safeName, contentType: type, content: buf });
      }
    }
  }

  if (Object.keys(errors).length) return { errors };
  return { submission: { kind, fields, attachments }, errors };
}

/** Bot checks that don't need a third party: honeypot field and minimum fill time. */
export function looksAutomated(form: FormData): boolean {
  if (clean(form.get('website'))) return true;
  const started = Number(clean(form.get('started_at')));
  // Only enforced when the browser script set the timestamp.
  return Number.isFinite(started) && started > 0 && Date.now() - started < 2500;
}
