import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { getIp, rateLimit } from "@/lib/rate-limit";
import {
  sponsorSchema,
  visitorSchema,
} from "@/lib/Validation";

export type RegisterResult =
  | { success: true }
  | {
      success: false;
      error:
        | "rate_limit_exceeded"
        | "validation_failed"
        | "internal_server_error";
      fields?: Record<string, string[] | undefined>;
      retryAfter?: number;
    };

async function getClientIp() {
  try {
    return await getIp();
  } catch (error) {
    console.error("Failed to resolve client IP", error);
    return "unknown";
  }
}

export async function createVisitorLead(
  payload: unknown,
): Promise<RegisterResult> {
  const ip = await getClientIp();
  const limit = rateLimit(`visitor:${ip}`);
  if (!limit.ok) {
    return {
      success: false,
      error: "rate_limit_exceeded",
      retryAfter: limit.retryAfter,
    };
  }

  const result = visitorSchema.safeParse(payload);
  if (!result.success) {
    return {
      success: false,
      error: "validation_failed",
      fields: result.error.flatten().fieldErrors,
    };
  }

  try {
    await prisma.visitor.create({
      data: {
        fullName: result.data.fullName,
        email: result.data.email,
        phone: result.data.phone,
        country: result.data.country,
        city: result.data.city,
        role: result.data.role,
        specialty: result.data.specialty,
        jobTitle: result.data.jobTitle,
        sectors: result.data.sectors,
        reasons: result.data.reasons,
        days: result.data.days,
        source: result.data.source,
        marketingOptIn: result.data.marketingOptIn,
      },
    });
  } catch (error) {
    console.error("Failed to create visitor registration", error);
    return { success: false, error: "internal_server_error" };
  }

  try {
    revalidatePath("/admin");
    revalidatePath("/admin/visitors");
  } catch (error) {
    console.error("Failed to revalidate visitor registration paths", error);
  }
  return { success: true };
}

export async function createSponsorLead(
  payload: unknown,
): Promise<RegisterResult> {
  const ip = await getClientIp();
  const limit = rateLimit(`sponsor:${ip}`);
  if (!limit.ok) {
    return {
      success: false,
      error: "rate_limit_exceeded",
      retryAfter: limit.retryAfter,
    };
  }

  const result = sponsorSchema.safeParse(payload);
  if (!result.success) {
    return {
      success: false,
      error: "validation_failed",
      fields: result.error.flatten().fieldErrors,
    };
  }

  try {
    await prisma.sponsorLead.create({
      data: {
        company: result.data.company,
        industry: result.data.industry,
        size: result.data.size,
        country: result.data.country,
        contactName: result.data.contactName,
        email: result.data.email,
        phone: result.data.phone,
        tier: result.data.tier,
        goals: result.data.goals,
        needsBooth: result.data.needsBooth,
        notes: result.data.notes,
      },
    });
  } catch (error) {
    console.error("Failed to create sponsor lead", error);
    return { success: false, error: "internal_server_error" };
  }

  try {
    revalidatePath("/admin");
    revalidatePath("/admin/sponsors");
  } catch (error) {
    console.error("Failed to revalidate sponsor registration paths", error);
  }
  return { success: true };
}
