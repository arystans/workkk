import crypto from 'crypto';

interface RateLimitRecord {
  count: number;
  resetAt: number;
}

const rateStore = new Map<string, RateLimitRecord>();

export function checkRateLimit(identifier: string): { allowed: boolean; retryAfterSec: number } {
  const maxRequests = Number(process.env.RATE_LIMIT_MAX_REQUESTS || 10);
  const windowMs = Number(process.env.RATE_LIMIT_WINDOW_MS || 600_000);
  const now = Date.now();

  const existing = rateStore.get(identifier);
  if (!existing || existing.resetAt <= now) {
    rateStore.set(identifier, { count: 1, resetAt: now + windowMs });
    return { allowed: true, retryAfterSec: 0 };
  }

  if (existing.count >= maxRequests) {
    return {
      allowed: false,
      retryAfterSec: Math.ceil((existing.resetAt - now) / 1000),
    };
  }

  existing.count += 1;
  return { allowed: true, retryAfterSec: 0 };
}

export function sanitizeText(input: string): string {
  return input
    .replace(/[<>]/g, '')
    .replace(/[\u0000-\u001F\u007F]/g, ' ')
    .trim();
}

export function generateTicketId(prefix: string): string {
  const datePart = new Date().toISOString().slice(0, 10).replace(/-/g, '');
  const randomPart = crypto.randomBytes(3).toString('hex').toUpperCase();
  return `${prefix}-${datePart}-${randomPart}`;
}

const ALLOWED_MIME_TYPES = new Set([
  'application/pdf',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
]);

export function validateResumeBuffer(
  buffer: Buffer,
  mimeType: string,
  originalName: string
): { valid: boolean; reason?: string; safeFilename?: string } {
  const maxBytes = Number(process.env.MAX_RESUME_SIZE_MB || 5) * 1024 * 1024;

  if (buffer.length === 0 || buffer.length > maxBytes) {
    return { valid: false, reason: 'File size exceeds 5 MB limit or file is empty.' };
  }

  if (!ALLOWED_MIME_TYPES.has(mimeType)) {
    return { valid: false, reason: 'Unsupported file MIME type. Allowed: PDF, DOC, DOCX.' };
  }

  const hexHeader = buffer.subarray(0, 4).toString('hex').toUpperCase();
  const isPdf = buffer.subarray(0, 4).toString('ascii') === '%PDF';
  const isZipDocx = hexHeader === '504B0304';
  const isOleDoc = hexHeader === 'D0CF11E0';

  if (!isPdf && !isZipDocx && !isOleDoc) {
    return { valid: false, reason: 'Invalid binary file signature.' };
  }

  const ext = originalName.split('.').pop()?.toLowerCase().replace(/[^a-z0-9]/g, '') || 'pdf';
  const safeExt = ['pdf', 'doc', 'docx'].includes(ext) ? ext : 'pdf';
  const safeFilename = `resume_${Date.now()}_${crypto.randomBytes(4).toString('hex')}.${safeExt}`;

  return { valid: true, safeFilename };
}
