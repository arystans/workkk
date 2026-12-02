import { z } from 'zod';

const phoneRegex = /^[+]?[0-9\s()\-]{7,25}$/;

export const contactSchema = z.object({
  fullName: z.string().min(2).max(120),
  email: z.string().email().max(150),
  phone: z.string().regex(phoneRegex),
  company: z.string().max(160).optional().default(''),
  message: z.string().min(5).max(3000),
  consent: z.literal(true),
  website_url: z.string().max(0).optional().default(''),
});

export const quoteSchema = z.object({
  fullName: z.string().min(2).max(120),
  company: z.string().min(2).max(160),
  email: z.string().email().max(150),
  phone: z.string().regex(phoneRegex),
  region: z.string().min(2).max(120),
  serviceType: z.string().min(2).max(120),
  facilityType: z.string().min(2).max(200),
  message: z.string().min(5).max(4000),
  consent: z.literal(true),
  website_url: z.string().max(0).optional().default(''),
});

export const careerMetaSchema = z.object({
  fullName: z.string().min(2).max(120),
  email: z.string().email().max(150),
  phone: z.string().regex(phoneRegex),
  region: z.string().min(2).max(120),
  position: z.string().min(2).max(160),
  message: z.string().max(2000).optional().default(''),
  consent: z.literal(true),
  website_url: z.string().max(0).optional().default(''),
});
