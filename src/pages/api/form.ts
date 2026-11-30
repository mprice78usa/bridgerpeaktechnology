import type { APIRoute } from 'astro';
import {
  RESEND_API_KEY,
  FORM_TO_EMAIL,
  FORM_FROM_EMAIL,
  SEND_ACKNOWLEDGMENT,
  TURNSTILE_SECRET_KEY,
} from 'astro:env/server';
import { parseSubmission, looksAutomated, type FormKind } from '../../lib/forms';
import { buildNotification, buildAcknowledgment, sendWithResend } from '../../lib/email';

export const prerender = false;

const PAGES: Record<FormKind, { form: string; thanks: string }> = {
  quote: { form: '/request-quote', thanks: '/request-quote/thanks' },
  contact: { form: '/contact', thanks: '/contact/thanks' },
};

export const POST: APIRoute = async ({ request, clientAddress }) => {
  const wantsJson = request.headers.get('accept')?.includes('application/json') ?? false;
  const reply = (status: number, body: Record<string, unknown>, redirect: string) =>
    wantsJson
      ? new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } })
      : new Response(null, { status: 303, headers: { Location: redirect } });

  const contentLength = Number(request.headers.get('content-length') ?? 0);
  if (contentLength > 4.5 * 1024 * 1024) {
    return reply(413, { ok: false, errors: { drawings: 'Attachments must be 4 MB or less in total.' } }, '/request-quote?status=error');
  }

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return reply(400, { ok: false, message: 'The form could not be read. Try again.' }, '/request-quote?status=error');
  }

  const kind: FormKind = form.get('kind') === 'contact' ? 'contact' : 'quote';
  const pages = PAGES[kind];

  // Quietly accept likely bots so they don't learn what tripped the check.
  if (looksAutomated(form)) return reply(200, { ok: true, redirect: pages.thanks }, pages.thanks);

  if (TURNSTILE_SECRET_KEY) {
    const token = form.get('cf-turnstile-response');
    const verify = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      body: new URLSearchParams({ secret: TURNSTILE_SECRET_KEY, response: String(token ?? ''), remoteip: clientAddress }),
      signal: AbortSignal.timeout(8_000),
    })
      .then((r) => r.json() as Promise<{ success: boolean }>)
      .catch(() => ({ success: false }));
    if (!verify.success) {
      return reply(400, { ok: false, message: 'The spam check did not complete. Reload the page and try again.' }, `${pages.form}?status=error`);
    }
  }

  const { submission, errors } = await parseSubmission(form);
  if (!submission) return reply(422, { ok: false, errors }, `${pages.form}?status=invalid`);

  const notification = buildNotification(submission);

  if (!RESEND_API_KEY || !FORM_TO_EMAIL || !FORM_FROM_EMAIL) {
    if (import.meta.env.DEV) {
      console.info('[form] Email not configured. Submission would be sent as:\n', notification.subject, '\n', notification.text);
      return reply(200, { ok: true, redirect: pages.thanks }, pages.thanks);
    }
    console.error('[form] RESEND_API_KEY, FORM_TO_EMAIL or FORM_FROM_EMAIL is not set.');
    return reply(503, { ok: false, message: 'The form is not accepting submissions right now. Email us instead.' }, `${pages.form}?status=error`);
  }

  try {
    await sendWithResend({
      apiKey: RESEND_API_KEY,
      from: FORM_FROM_EMAIL,
      to: FORM_TO_EMAIL,
      replyTo: submission.fields.email,
      ...notification,
      attachments: submission.attachments,
    });
  } catch (err) {
    console.error('[form] Notification failed:', err);
    return reply(502, { ok: false, message: 'Your request could not be sent. Try again, or email us directly.' }, `${pages.form}?status=error`);
  }

  if (SEND_ACKNOWLEDGMENT) {
    // The request is already delivered; a failed acknowledgment shouldn't fail the submission.
    await sendWithResend({
      apiKey: RESEND_API_KEY,
      from: FORM_FROM_EMAIL,
      to: submission.fields.email,
      replyTo: FORM_TO_EMAIL,
      ...buildAcknowledgment(submission),
    }).catch((err) => console.error('[form] Acknowledgment failed:', err));
  }

  return reply(200, { ok: true, redirect: pages.thanks }, pages.thanks);
};
