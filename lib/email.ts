type ContactNotification = {
  name: string;
  email: string;
  phone: string | null;
  message: string;
};

export async function sendContactNotification(contact: ContactNotification) {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM_EMAIL;
  const to = process.env.CONTACT_NOTIFICATION_EMAIL;

  if (!apiKey || !from || !to) {
    throw new Error('Contact email notifications require RESEND_API_KEY, RESEND_FROM_EMAIL, and CONTACT_NOTIFICATION_EMAIL.');
  }

  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from,
      to: [to],
      reply_to: contact.email,
      subject: 'New Nexiquill inquiry',
      text: [
        `Name: ${contact.name}`,
        `Email: ${contact.email}`,
        `Phone: ${contact.phone || 'Not provided'}`,
        '',
        'Message:',
        contact.message,
      ].join('\n'),
    }),
  });

  if (!response.ok) {
    const details = await response.text();
    throw new Error(`Contact email provider returned ${response.status}: ${details}`);
  }
}
