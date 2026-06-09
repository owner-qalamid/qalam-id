import { resend } from './client';

export interface SendEmailOptions {
  to: string | string[];
  subject: string;
  react: React.ReactElement;
  from?: string;
  replyTo?: string;
}

export async function sendEmail(options: SendEmailOptions) {
  const { to, subject, react, from, replyTo } = options;

  return resend.emails.send({
    from: from || 'Qalam.id <noreply@qalam.id>',
    to: Array.isArray(to) ? to : [to],
    subject,
    react,
    replyTo,
  });
}
