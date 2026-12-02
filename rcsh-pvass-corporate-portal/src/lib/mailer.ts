import nodemailer from 'nodemailer';

export interface DispatchPayload {
  ticketId: string;
  channel: 'general' | 'commercial' | 'hr';
  subject: string;
  fields: Record<string, string>;
  attachment?: {
    filename: string;
    content: Buffer;
    contentType: string;
  };
}

export async function dispatchSubmission(payload: DispatchPayload): Promise<{ deliveredVia: string }> {
  const recipientMap: Record<DispatchPayload['channel'], string | undefined> = {
    general: process.env.MAIL_TO_GENERAL,
    commercial: process.env.MAIL_TO_COMMERCIAL || process.env.MAIL_TO_GENERAL,
    hr: process.env.MAIL_TO_HR || process.env.MAIL_TO_GENERAL,
  };

  const toAddress = recipientMap[payload.channel];
  const smtpHost = process.env.SMTP_HOST;
  const webhookUrl = process.env.CRM_WEBHOOK_URL;

  const textBody = [
    `Регистрационный номер: ${payload.ticketId}`,
    `Канал обращения: ${payload.channel.toUpperCase()}`,
    `Дата (UTC): ${new Date().toISOString()}`,
    '----------------------------------------',
    ...Object.entries(payload.fields).map(([k, v]) => `${k}: ${v}`),
  ].join('\n');

  if (smtpHost && process.env.SMTP_USER && process.env.SMTP_PASS && toAddress) {
    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: Number(process.env.SMTP_PORT || 587),
      secure: process.env.SMTP_SECURE === 'true',
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    await transporter.sendMail({
      from: `"Портал ТОО РЦШ ПВАСС" <${process.env.SMTP_USER}>`,
      to: toAddress,
      subject: `[${payload.ticketId}] ${payload.subject}`,
      text: textBody,
      attachments: payload.attachment
        ? [
            {
              filename: payload.attachment.filename,
              content: payload.attachment.content,
              contentType: payload.attachment.contentType,
            },
          ]
        : [],
    });

    return { deliveredVia: 'smtp' };
  }

  if (webhookUrl) {
    const res = await fetch(webhookUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(process.env.CRM_WEBHOOK_SECRET
          ? { 'X-Webhook-Secret': process.env.CRM_WEBHOOK_SECRET }
          : {}),
      },
      body: JSON.stringify({
        ticketId: payload.ticketId,
        channel: payload.channel,
        subject: payload.subject,
        fields: payload.fields,
        hasAttachment: Boolean(payload.attachment),
        attachmentName: payload.attachment?.filename ?? null,
      }),
    });

    if (!res.ok) {
      throw new Error(`CRM webhook rejected payload with status ${res.status}`);
    }
    return { deliveredVia: 'webhook' };
  }

  console.info('[SUBMISSION_AUDIT]', JSON.stringify({
    ticketId: payload.ticketId,
    channel: payload.channel,
    subject: payload.subject,
    fields: payload.fields,
    attachment: payload.attachment?.filename ?? null,
  }));

  return { deliveredVia: 'audit_queue' };
}
