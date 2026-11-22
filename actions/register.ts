"use server";

import type { SponsorInput, VisitorInput } from "@/lib/Validation";
import {
  createSponsorLead,
  createVisitorLead,
  type RegisterResult,
} from "@/lib/services/registration";

export async function registerVisitor(
  input: VisitorInput,
): Promise<RegisterResult> {
  return createVisitorLead(input);
}

export async function registerSponsor(
  input: SponsorInput,
): Promise<RegisterResult> {
  return createSponsorLead(input);
}
