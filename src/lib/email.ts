import { FIELD_LABELS, type Submission } from './forms';

const escape = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);
const oneLine = (s: string) => s.replace(/[\r\n]+/g, ' ').slice(0, 120);

export function buildNotification(sub: Submission) {
  const rows = FIELD_LABELS[sub.kind].filter(([key]) => sub.fields[key]);
  const who = [sub.fields.name, sub.fields.company].filter(Boolean).join(', ');
  const subject = oneLine(
    sub.kind === 'quote'
      ? `Quote request (${sub.fields.service}): ${who} (${sub.fields.location ?? 'location not given'})`
      : `Website inquiry (${sub.fields.inquiry ?? 'General inquiry'}): ${who}`,
  );
  const text =
    rows.map(([key, label]) => `${label}:\n${sub.fields[key]}`).join('\n\n') +
    (sub.attachments.length ? `\n\nAttachments: ${sub.attachments.map((a) => a.filename).join(', ')}` : '');
  const html = `<table cellpadding="8" style="border-collapse:collapse;font-family:Arial,sans-serif;font-size:14px">${rows
    .map(
      ([key, label]) =>
        `<tr><th align="left" valign="top" style="color:#173A24;border-bottom:1px solid #e5e5e5;white-space:nowrap">${escape(label)}</th><td style="border-bottom:1px solid #e5e5e5">${escape(sub.fields[key]).replace(/\n/g, '<br>')}</td></tr>`,
    )
    .join('')}</table>`;
  return { subject, text, html };
}

export function buildAcknowledgment(sub: Submission) {
  const first = sub.fields.name.split(/\s+/)[0];
  const isQuote = sub.kind === 'quote';
  const subject = isQuote ? 'We received your quote request' : 'We received your message';
  const text = [
    `Hi ${first},`,
    '',
    isQuote
      ? `Thank you for reaching out about your project in ${sub.fields.location}. We've received your request and will follow up within one business day.`
      : "Thanks for reaching out. We've received your message and will be in touch.",
    '',
    'If anything changes in the meantime, reply to this email.',
    '',
    'BridgerPeak Technology',
    'Bozeman, MT',
  ].join('\n');
  return { subject, text };
}

interface SendArgs {
  apiKey: string;
  from: string;
  to: string;
  replyTo?: string;
  subject: string;
  text: string;
  html?: string;
  attachments?: Submission['attachments'];
}

export async function sendWithResend(args: SendArgs): Promise<void> {
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${args.apiKey}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: args.from,
      to: [args.to],
      reply_to: args.replyTo,
      subject: args.subject,
      text: args.text,
      html: args.html,
      attachments: args.attachments?.map((a) => ({ filename: a.filename, content: a.content.toString('base64') })),
    }),
    signal: AbortSignal.timeout(10_000),
  });
  if (!res.ok) throw new Error(`Resend responded ${res.status}: ${(await res.text()).slice(0, 300)}`);
}
