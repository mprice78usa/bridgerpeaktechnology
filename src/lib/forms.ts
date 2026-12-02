// Server-side validation for the quote and contact forms. The browser checks the same
// rules for fast feedback, but this file is the source of truth.

export type FormKind = 'quote' | 'contact';

export const DURATIONS = ['Under 3 months', '3–6 months', '6–12 months', '12+ months', 'Not sure'] as const;

export const COVERAGE = ['Inside the trailers only', 'Inside and outdoors', 'Not sure'] as const;
export const POWER = ['Existing power', 'Temporary power', 'Off-grid power needed', 'Not sure'] as const;

export const INQUIRIES = [
  'Jobsite connectivity',
  'Commercial network design',
  'Wi-Fi surveys and troubleshooting',
  'Firewall and network security',
  'Managed infrastructure',
  'Business satellite internet',
  'Contractor or technology partnership',
  'General inquiry',
] as const;

/** ?service= values that preselect an inquiry type on /contact. Display only; never trusted as data. */
export const SERVICE_PARAM: Record<string, (typeof INQUIRIES)[number]> = {
  commercial: 'Commercial network design',
  managed: 'Managed infrastructure',
  wifi: 'Wi-Fi surveys and troubleshooting',
  firewall: 'Firewall and network security',
  satellite: 'Business satellite internet',
};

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
    ['name', 'Full name'],
    ['company', 'Company'],
    ['email', 'Work email'],
    ['phone', 'Phone'],
    ['location', 'Project location'],
    ['start_date', 'Estimated start'],
    ['duration', 'Project duration'],
    ['requirements', 'About the project'],
    ['trailers_users', 'Trailers and users'],
    ['coverage', 'Coverage'],
    ['existing_service', 'Existing internet on or near site'],
    ['power', 'Power'],
    ['cameras', 'Site cameras need to connect'],
    ['redundancy', 'Backup connection wanted'],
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
  const flag = (name: string) => {
    if (clean(form.get(name))) fields[name] = 'Yes';
  };

  text('name', { required: 'Enter your name.' });
  text('company', kind === 'quote' ? { required: 'Enter your company name.' } : {});
  text('email', { required: 'Enter your email address.', max: LIMITS.medium });
  if (fields.email && !EMAIL_RE.test(fields.email)) errors.email = 'Enter an email address like name@company.com.';
  text('phone', { max: 40 });

  if (kind === 'quote') {
    text('location', { required: 'Enter the project location, such as an address or nearest town.', max: LIMITS.medium });
    text('start_date', { max: 40 });
    oneOf('duration', DURATIONS);
    text('requirements', { max: LIMITS.long });
    text('trailers_users', { max: LIMITS.medium });
    oneOf('coverage', COVERAGE);
    text('existing_service', { max: LIMITS.medium });
    oneOf('power', POWER);
    flag('cameras');
    flag('redundancy');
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
