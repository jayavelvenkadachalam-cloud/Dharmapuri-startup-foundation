interface SendEmailParams {
  to: string;
  subject: string;
  html: string;
}

/**
 * Optional transactional email notification helper via Resend.
 * Silently skips if RESEND_API_KEY is not configured.
 */
export async function sendEmailNotification(params: SendEmailParams): Promise<{ sent: boolean; skipped?: boolean }> {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.EMAIL_FROM || "no-reply@dharmapuristartup.org";

  if (!apiKey) {
    return { sent: false, skipped: true };
  }

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: params.to,
        subject: params.subject,
        html: params.html,
      }),
    });
    return { sent: res.ok };
  } catch {
    return { sent: false };
  }
}
