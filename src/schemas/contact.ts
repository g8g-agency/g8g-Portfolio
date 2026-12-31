import { z } from 'zod'

export const serviceOptions = [
  { value: 'social-media-management', label: 'Social Media Management' },
  { value: 'instagram-growth', label: 'Instagram Management & Growth' },
  { value: 'linkedin-management', label: 'LinkedIn Management' },
  { value: 'content-creation', label: 'Content Creation' },
  { value: 'video-production', label: 'Video Production' },
  { value: 'cgi-3d-animation', label: '3D Animation & Motion' },
  { value: 'ai-video-creation', label: 'AI Video Creation' },
  { value: 'brand-strategy', label: 'Brand Strategy & Digital Growth' },
  { value: 'digital-campaigns', label: 'Digital Campaigns' },
  { value: 'other-services', label: 'Other' },
] as const

export type ServiceOptionValue = (typeof serviceOptions)[number]['value']

export const ALL_SERVICE_VALUES = [
  'social-media-management',
  'instagram-growth',
  'linkedin-management',
  'content-creation',
  'video-production',
  'cgi-3d-animation',
  'ai-video-creation',
  'brand-strategy',
  'digital-campaigns',
  'other-services',
  // Legacy / alias service values retained for deep links and backwards compatibility
  'instagram-linkedin-growth',
  'product-demo-video',
  'explainer-video',
  'promotional-advertising',
  'product-launch-video',
  'brand-film',
  'marketing-campaign-creative',
] as const

export type AllServiceValue = (typeof ALL_SERVICE_VALUES)[number]

export const SERVICE_LABEL_MAP: Record<string, string> = {
  'social-media-management': 'Social Media Management',
  'instagram-growth': 'Instagram Management & Growth',
  'linkedin-management': 'LinkedIn Management',
  'content-creation': 'Content Creation',
  'video-production': 'Video Production',
  'cgi-3d-animation': '3D Animation & Motion',
  'ai-video-creation': 'AI Video Creation',
  'brand-strategy': 'Brand Strategy & Digital Growth',
  'digital-campaigns': 'Digital Campaigns',
  'other-services': 'Other',
  'instagram-linkedin-growth': 'Instagram & LinkedIn Growth',
  'product-demo-video': 'Video & 3D Animation',
  'explainer-video': 'Explainer / Demo',
  'promotional-advertising': 'Commercial Film',
  'product-launch-video': 'Product Launch Film',
  'brand-film': 'Brand Film',
  'marketing-campaign-creative': 'Digital Campaigns',
}

export const currencyOptions = [
  { value: 'INR', label: 'INR (₹)' },
  { value: 'USD', label: 'USD ($)' },
] as const

export type CurrencyValue = (typeof currencyOptions)[number]['value']

export const budgetOptionsByCurrency: Record<
  CurrencyValue,
  readonly { value: string; label: string }[]
> = {
  INR: [
    { value: 'inr-under-50k', label: 'Under ₹50,000' },
    { value: 'inr-50k-1-5l', label: '₹50,000 – ₹1.5L' },
    { value: 'inr-1-5l-3l', label: '₹1.5L – ₹3L' },
    { value: 'inr-3l-5l', label: '₹3L – ₹5L' },
    { value: 'inr-5l-plus', label: '₹5L+' },
    { value: 'not-decided', label: 'Not decided yet' },
    { value: 'open-to-recommendations', label: 'Open to recommendations' },
  ],
  USD: [
    { value: 'usd-under-1k', label: 'Under $1,000' },
    { value: 'usd-1k-3k', label: '$1,000 – $3,000' },
    { value: 'usd-3k-7k', label: '$3,000 – $7,000' },
    { value: 'usd-7k-15k', label: '$7,000 – $15,000' },
    { value: 'usd-15k-plus', label: '$15,000+' },
    { value: 'not-decided', label: 'Not decided yet' },
    { value: 'open-to-recommendations', label: 'Open to recommendations' },
  ],
}

export const ALL_BUDGET_VALUES = [
  'inr-under-50k',
  'inr-50k-1-5l',
  'inr-1-5l-3l',
  'inr-3l-5l',
  'inr-5l-plus',
  'usd-under-1k',
  'usd-1k-3k',
  'usd-3k-7k',
  'usd-7k-15k',
  'usd-15k-plus',
  'not-decided',
  'open-to-recommendations',
  // Legacy budget values
  'under-1000',
  '1000-5000',
  '5000-10000',
  '10000-plus',
  '10k-25k',
  '25k-50k',
  '50k-100k-plus',
] as const

export const BUDGET_LABEL_MAP: Record<string, string> = {
  'inr-under-50k': 'Under ₹50,000',
  'inr-50k-1-5l': '₹50,000 – ₹1.5L',
  'inr-1-5l-3l': '₹1.5L – ₹3L',
  'inr-3l-5l': '₹3L – ₹5L',
  'inr-5l-plus': '₹5L+',
  'usd-under-1k': 'Under $1,000',
  'usd-1k-3k': '$1,000 – $3,000',
  'usd-3k-7k': '$3,000 – $7,000',
  'usd-7k-15k': '$7,000 – $15,000',
  'usd-15k-plus': '$15,000+',
  'not-decided': 'Not decided yet',
  'open-to-recommendations': 'Open to recommendations',
  '10k-25k': '$10k – $25k',
  '25k-50k': '$25k – $50k',
  '50k-100k-plus': '$50k – $100k+',
  '10000-plus': '$10,000+',
  '5000-10000': '$5,000 – $10,000',
  '1000-5000': '$1,000 – $5,000',
  'under-1000': 'Under $1,000',
}

const phoneRegex = /^\+?[\d\s().-]{7,25}$/
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function isValidPhone(val: string): boolean {
  if (!phoneRegex.test(val)) return false
  const digits = val.replace(/\D/g, '')
  return digits.length >= 7 && digits.length <= 15
}

/** Zod Schema for 3-Step Contact & Project Enquiry */
export const contactFormSchema = z
  .object({
    services: z
      .array(z.enum(ALL_SERVICE_VALUES))
      .min(1, 'Please select at least one service you are interested in'),
    projectOverview: z
      .string()
      .trim()
      .max(3000, 'Project notes must not exceed 3,000 characters')
      .optional()
      .or(z.literal('')),
    currency: z.enum(['INR', 'USD']).default('INR'),
    budget: z.enum(ALL_BUDGET_VALUES).default('not-decided'),
    fullName: z
      .string()
      .trim()
      .min(2, 'Please enter your name (at least 2 characters)')
      .max(100, 'Name must not exceed 100 characters'),
    email: z
      .string()
      .trim()
      .max(120, 'Email must not exceed 120 characters')
      .optional()
      .or(z.literal(''))
      .refine((val) => !val || emailRegex.test(val), {
        message: 'Please enter a valid email address',
      }),
    phone: z
      .string()
      .trim()
      .max(30, 'Phone number must not exceed 30 characters')
      .optional()
      .or(z.literal(''))
      .refine((val) => !val || isValidPhone(val), {
        message: 'Please enter a valid phone or WhatsApp number (7–15 digits)',
      }),
    honeypot: z.string().optional(),
    projectContext: z.string().max(100).optional(),
  })
  .superRefine((data, ctx) => {
    const hasEmail = !!data.email && data.email.trim().length > 0
    const hasPhone = !!data.phone && data.phone.trim().length > 0

    if (!hasEmail && !hasPhone) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['email'],
        message: 'Please enter an email address or a phone / WhatsApp number so we can reach you.',
      })
    }
  })

export type ContactFormInputs = z.input<typeof contactFormSchema>
export type ContactFormData = z.output<typeof contactFormSchema>

/**
 * Normalizes raw JSON payloads (including legacy single-service callers) before Zod validation.
 */
export function normalizeContactPayload(rawPayload: Record<string, unknown>): Record<string, unknown> {
  const normalized: Record<string, unknown> = {
    currency: 'INR',
    budget: 'not-decided',
    email: '',
    phone: '',
    projectOverview: '',
    ...rawPayload,
  }

  if (!Array.isArray(rawPayload.services) && typeof rawPayload.service === 'string' && rawPayload.service.trim()) {
    normalized.services = [rawPayload.service.trim()]
  }

  return normalized
}

/**
 * Maps known query parameter strings to verified service options.
 * If an invalid or unknown value is supplied, returns undefined.
 */
export function mapQueryToService(queryParam: string | null): ServiceOptionValue | undefined {
  if (!queryParam) return undefined
  const normalized = queryParam.toLowerCase().trim()

  const map: Record<string, ServiceOptionValue> = {
    'social-media-management': 'social-media-management',
    'social-management': 'social-media-management',
    'social-media': 'social-media-management',
    'instagram-growth': 'instagram-growth',
    'instagram-linkedin-growth': 'instagram-growth',
    'instagram': 'instagram-growth',
    'linkedin-management': 'linkedin-management',
    'linkedin-growth': 'linkedin-management',
    'linkedin': 'linkedin-management',
    'content-creation': 'content-creation',
    'short-form': 'content-creation',
    'video-production': 'video-production',
    'product-demo-video': 'video-production',
    'product-demo': 'video-production',
    'product-demos': 'video-production',
    'product-video': 'video-production',
    'explainer-video': 'video-production',
    'explainer': 'video-production',
    'explainers': 'video-production',
    'promotional-advertising': 'video-production',
    'promotional': 'video-production',
    'commercials': 'video-production',
    'advertising': 'video-production',
    'product-launch-video': 'video-production',
    'product-launch': 'video-production',
    'launch': 'video-production',
    'brand-film': 'video-production',
    'brand-films': 'video-production',
    'cgi-3d-animation': 'cgi-3d-animation',
    'cgi': 'cgi-3d-animation',
    '3d-animation': 'cgi-3d-animation',
    'motion-graphics': 'cgi-3d-animation',
    'ai-video-creation': 'ai-video-creation',
    'ai-video': 'ai-video-creation',
    'brand-strategy': 'brand-strategy',
    'creative-direction': 'brand-strategy',
    'content-strategy': 'brand-strategy',
    'digital-campaigns': 'digital-campaigns',
    'marketing-campaign-creative': 'digital-campaigns',
    'marketing-creatives': 'digital-campaigns',
    'campaign': 'digital-campaigns',
    'other-services': 'other-services',
    'digital-product': 'other-services',
    'other': 'other-services',
  }

  return map[normalized]
}
