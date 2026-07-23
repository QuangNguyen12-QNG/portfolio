import type { ContactFormValues } from '@/types';

const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';

export type SubmitResult =
  | { ok: true }
  | { ok: false; reason: 'missing-key' | 'request-failed' };

/**
 * Submit the contact form to Web3Forms.
 *
 * Requires NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY (see .env.example). If the key
 * is not configured we short-circuit with a clear reason instead of firing
 * a doomed request, so the UI can show a helpful message during local dev.
 */
export async function sendContactMessage(
  values: ContactFormValues,
): Promise<SubmitResult> {
  const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;

  if (!accessKey || accessKey === 'your-web3forms-access-key') {
    return { ok: false, reason: 'missing-key' };
  }

  try {
    const response = await fetch(WEB3FORMS_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        access_key: accessKey,
        subject: `[Portfolio] ${values.subject}`,
        from_name: values.name,
        name: values.name,
        email: values.email,
        message: values.message,
      }),
    });

    if (!response.ok) {
      return { ok: false, reason: 'request-failed' };
    }

    const data: { success?: boolean } = await response.json();
    return data.success ? { ok: true } : { ok: false, reason: 'request-failed' };
  } catch {
    return { ok: false, reason: 'request-failed' };
  }
}
