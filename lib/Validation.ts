// lib/validation.ts
import { z } from "zod";

// ---- قيم ثابتة (استخدمها في الفورم كمان عشان تفضل متطابقة) ----
export const VISITOR_ROLES = [
  "practitioner",
  "student",
  "researcher",
  "entrepreneur",
  "investor",
  "government",
  "job_seeker",
  "other",
] as const;

export const SECTORS = [
  "clinical_care",
  "biotech_pharma",
  "medical_devices",
  "digital_health",
  "ai_health",
  "health_investment",
  "medical_recruitment",
] as const;

export const VISIT_REASONS = [
  "sessions",
  "workshops",
  "recruitment",
  "b2b",
  "exhibition",
  "investment",
] as const;

export const EVENT_DAYS = ["day1", "day2", "day3"] as const;

export const SOURCES = [
  "instagram",
  "snapchat",
  "tiktok",
  "whatsapp",
  "x",
  "email",
  "friend",
  "other",
] as const;

export const SPONSOR_TIERS = [
  "diamond",
  "gold",
  "silver",
  "session",
  "workshop",
  "media",
  "undecided",
] as const;

export const SPONSOR_GOALS = [
  "brand_visibility",
  "product_showcase",
  "recruitment",
  "partnerships",
  "investment",
] as const;

export const BUDGET_RANGES = [
  "lt_50k",
  "50k_150k",
  "150k_500k",
  "gt_500k",
  "unsure",
] as const;

export const PHONE_DIGIT_COUNTS: Record<string, number> = {
  "+966": 9,
  "+971": 9,
  "+965": 8,
  "+974": 8,
  "+973": 8,
  "+968": 8,
  "+20": 10,
  "+962": 9,
  "+961": 8,
  "+964": 10,
  "+967": 9,
  "+218": 9,
  "+216": 8,
  "+213": 9,
  "+212": 9,
  "+249": 9,
  "+970": 9,
  "+963": 9,
  "+1": 10,
  "+44": 10,
  "+49": 11,
  "+33": 9,
  "+91": 10,
  "+92": 10,
  "+90": 10,
  "+65": 8,
  "+60": 9,
  "+61": 9,
  "+81": 10,
  "+86": 11,
  "+27": 9,
};

// ---- مساعدات ----
const text = (max = 120) => z.string().trim().min(1).max(max);
const optionalText = (max = 120) =>
  z
    .string()
    .trim()
    .max(max)
    .optional()
    .transform((v) => (v ? v : undefined));

const phone = z
  .string()
  .trim()
  .superRefine((value, ctx) => {
    const match = value.match(/^(\+\d{1,3})\s(\d+)$/);
    const expectedDigits = match ? PHONE_DIGIT_COUNTS[match[1]] : undefined;

    if (!expectedDigits || !match || match[2].length !== expectedDigits) {
      ctx.addIssue({ code: "custom", message: "invalid_phone" });
    }
  });

const email = z.string().trim().toLowerCase().email().max(190);

// ---- فورم الزائر ----
export const visitorSchema = z.object({
  fullName: text(100).min(2),
  email,
  phone,
  country: text(80),
  city: optionalText(80),
  role: z.enum(VISITOR_ROLES),
  specialty: optionalText(120),
  jobTitle: optionalText(120),
  sectors: z.array(z.enum(SECTORS)).min(1).max(SECTORS.length),
  reasons: z.array(z.enum(VISIT_REASONS)).min(1).max(VISIT_REASONS.length),
  days: z.array(z.enum(EVENT_DAYS)).min(1).max(EVENT_DAYS.length),
  source: z.enum(SOURCES).optional(),
  marketingOptIn: z.boolean().default(false),
  // موافقة صريحة على سياسة الخصوصية (PDPL)
  consent: z.literal(true, { message: "consent_required" }),
});

export type VisitorInput = z.infer<typeof visitorSchema>;

// ---- فورم الراعي ----
export const sponsorSchema = z.object({
  company: text(150),
  industry: z.enum(SECTORS),
  size: optionalText(40),
  country: text(80),
  contactName: text(100).min(2),
  email,
  phone,
  tier: z.enum(SPONSOR_TIERS),
  budget: z.enum(BUDGET_RANGES).optional(),
  goals: z.array(z.enum(SPONSOR_GOALS)).min(1).max(SPONSOR_GOALS.length),
  needsBooth: z.boolean().default(false),
  notes: text(2000),
  consent: z.literal(true, { message: "consent_required" }),
});

export type SponsorInput = z.infer<typeof sponsorSchema>;
