import { NextRequest, NextResponse } from 'next/server';
import { careerMetaSchema } from '@/lib/validation';
import {
  checkRateLimit,
  generateTicketId,
  sanitizeText,
  validateResumeBuffer,
} from '@/lib/security';
import { dispatchSubmission } from '@/lib/mailer';

export async function POST(req: NextRequest) {
  try {
    const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown';
    const rate = checkRateLimit(`careers:${ip}`);
    if (!rate.allowed) {
      return NextResponse.json(
        { ok: false, error: 'Too many requests. Please try again later.' },
        { status: 429, headers: { 'Retry-After': String(rate.retryAfterSec) } }
      );
    }

    const formData = await req.formData();
    const rawMeta = {
      fullName: String(formData.get('fullName') || ''),
      email: String(formData.get('email') || ''),
      phone: String(formData.get('phone') || ''),
      region: String(formData.get('region') || ''),
      position: String(formData.get('position') || ''),
      message: String(formData.get('message') || ''),
      consent: formData.get('consent') === 'true',
      website_url: String(formData.get('website_url') || ''),
    };

    const parsed = careerMetaSchema.safeParse(rawMeta);
    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, error: 'Validation failed', details: parsed.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    if (parsed.data.website_url) {
      return NextResponse.json({ ok: true, ticketId: 'HR-OK' }, { status: 200 });
    }

    const fileEntry = formData.get('resume');
    if (!fileEntry || !(fileEntry instanceof File)) {
      return NextResponse.json(
        { ok: false, error: 'Resume file is required.' },
        { status: 400 }
      );
    }

    const arrayBuffer = await fileEntry.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    const fileValidation = validateResumeBuffer(buffer, fileEntry.type, fileEntry.name);

    if (!fileValidation.valid || !fileValidation.safeFilename) {
      return NextResponse.json(
        { ok: false, error: fileValidation.reason || 'Invalid resume file.' },
        { status: 400 }
      );
    }

    const ticketId = generateTicketId('HR');
    await dispatchSubmission({
      ticketId,
      channel: 'hr',
      subject: `Резюме кандидата (${sanitizeText(parsed.data.position)}) — ${sanitizeText(parsed.data.fullName)}`,
      fields: {
        'ФИО кандидата': sanitizeText(parsed.data.fullName),
        'Email': sanitizeText(parsed.data.email),
        'Телефон': sanitizeText(parsed.data.phone),
        'Регион': sanitizeText(parsed.data.region),
        'Желаемая должность': sanitizeText(parsed.data.position),
        'Сопроводительное письмо': sanitizeText(parsed.data.message || 'Не приложено'),
      },
      attachment: {
        filename: fileValidation.safeFilename,
        content: buffer,
        contentType: fileEntry.type,
      },
    });

    return NextResponse.json({ ok: true, ticketId }, { status: 200 });
  } catch (error) {
    console.error('[API_CAREERS_ERROR]', error);
    return NextResponse.json(
      { ok: false, error: 'Internal server error while uploading resume.' },
      { status: 500 }
    );
  }
}
