import { NextRequest, NextResponse } from 'next/server';
import { quoteSchema } from '@/lib/validation';
import { checkRateLimit, generateTicketId, sanitizeText } from '@/lib/security';
import { dispatchSubmission } from '@/lib/mailer';

export async function POST(req: NextRequest) {
  try {
    const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown';
    const rate = checkRateLimit(`quote:${ip}`);
    if (!rate.allowed) {
      return NextResponse.json(
        { ok: false, error: 'Too many requests. Please try again later.' },
        { status: 429, headers: { 'Retry-After': String(rate.retryAfterSec) } }
      );
    }

    const body = await req.json();
    const parsed = quoteSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, error: 'Validation failed', details: parsed.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    if (parsed.data.website_url) {
      return NextResponse.json({ ok: true, ticketId: 'KP-OK' }, { status: 200 });
    }

    const ticketId = generateTicketId('KP');
    await dispatchSubmission({
      ticketId,
      channel: 'commercial',
      subject: `Запрос КП (${sanitizeText(parsed.data.serviceType)}) — ${sanitizeText(parsed.data.company)}`,
      fields: {
        'Организация': sanitizeText(parsed.data.company),
        'Контактное лицо': sanitizeText(parsed.data.fullName),
        'Email': sanitizeText(parsed.data.email),
        'Телефон': sanitizeText(parsed.data.phone),
        'Регион объекта': sanitizeText(parsed.data.region),
        'Направление услуг': sanitizeText(parsed.data.serviceType),
        'Тип ОПО': sanitizeText(parsed.data.facilityType),
        'Техническое описание': sanitizeText(parsed.data.message),
      },
    });

    return NextResponse.json({ ok: true, ticketId }, { status: 200 });
  } catch (error) {
    console.error('[API_QUOTE_ERROR]', error);
    return NextResponse.json(
      { ok: false, error: 'Internal server error while registering proposal request.' },
      { status: 500 }
    );
  }
}
