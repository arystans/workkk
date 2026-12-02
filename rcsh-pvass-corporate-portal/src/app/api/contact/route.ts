import { NextRequest, NextResponse } from 'next/server';
import { contactSchema } from '@/lib/validation';
import { checkRateLimit, generateTicketId, sanitizeText } from '@/lib/security';
import { dispatchSubmission } from '@/lib/mailer';

export async function POST(req: NextRequest) {
  try {
    const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown';
    const rate = checkRateLimit(`contact:${ip}`);
    if (!rate.allowed) {
      return NextResponse.json(
        { ok: false, error: 'Too many requests. Please try again later.' },
        { status: 429, headers: { 'Retry-After': String(rate.retryAfterSec) } }
      );
    }

    const body = await req.json();
    const parsed = contactSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, error: 'Validation failed', details: parsed.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    if (parsed.data.website_url) {
      return NextResponse.json({ ok: true, ticketId: 'RSP-OK' }, { status: 200 });
    }

    const ticketId = generateTicketId('CNT');
    await dispatchSubmission({
      ticketId,
      channel: 'general',
      subject: `Обращение с сайта от ${sanitizeText(parsed.data.fullName)}`,
      fields: {
        'ФИО': sanitizeText(parsed.data.fullName),
        'Организация': sanitizeText(parsed.data.company || 'Не указана'),
        'Email': sanitizeText(parsed.data.email),
        'Телефон': sanitizeText(parsed.data.phone),
        'Сообщение': sanitizeText(parsed.data.message),
      },
    });

    return NextResponse.json({ ok: true, ticketId }, { status: 200 });
  } catch (error) {
    console.error('[API_CONTACT_ERROR]', error);
    return NextResponse.json(
      { ok: false, error: 'Internal server error while processing inquiry.' },
      { status: 500 }
    );
  }
}
