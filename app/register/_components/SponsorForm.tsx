"use client";

import { useState } from "react";
import { registerSponsor } from "@/actions/register";
import { useLanguage } from "@/app/context/LanguageContext";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { CountrySelect } from "@/components/ui/country-select";
import { PhoneInput } from "@/components/ui/phone-input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  SECTORS,
  SPONSOR_GOALS,
  SPONSOR_TIERS,
  type SponsorInput,
} from "@/lib/Validation";
import { ChoiceCheckbox, RegisterField, SubmitButton } from "./RegisterField";
import { RegistrationSuccess } from "./RegistrationSuccess";

type SponsorFormState = Omit<SponsorInput, "consent" | "industry" | "budget"> & {
  industry: SponsorInput["industry"] | "";
  consent: boolean;
};

const initialForm: SponsorFormState = {
  company: "",
  industry: "",
  size: undefined,
  country: "",
  contactName: "",
  email: "",
  phone: "",
  tier: "undecided",
  goals: [],
  needsBooth: false,
  notes: "",
  consent: false,
};

export default function SponsorForm({
  requestType = "sponsorship",
}: {
  requestType?: "sponsorship" | "booth";
}) {
  const { t, locale } = useLanguage();
  const labels = t.register.sponsor;
  const [form, setForm] = useState<SponsorFormState>(initialForm);
  const [pending, setPending] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [fieldErrors, setFieldErrors] = useState<
    Record<string, string[] | undefined>
  >({});
  const update = <K extends keyof SponsorFormState>(
    key: K,
    value: SponsorFormState[K],
  ) => setForm((current) => ({ ...current, [key]: value }));
  const toggleGoal = (value: SponsorInput["goals"][number]) =>
    update(
      "goals",
      form.goals.includes(value)
        ? form.goals.filter((item) => item !== value)
        : [...form.goals, value],
    );

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    setMessage("");
    setError("");
    if (!form.consent) {
      setError(labels.consentError);
      setPending(false);
      return;
    }
    if (!form.industry || !form.country || !form.phone) {
      setError(labels.error);
      setPending(false);
      return;
    }
    if (form.goals.length === 0) {
      setError(labels.goalsError);
      setPending(false);
      return;
    }
    const { industry } = form;
    if (!industry) {
      setError(labels.error);
      setPending(false);
      return;
    }
    setFieldErrors({});
    const result = await registerSponsor({
      ...form,
      industry,
      consent: true,
    });
    if (!result.success) {
      if (result.error === "rate_limit_exceeded") {
        setError(
          locale === "ar"
            ? `يرجى المحاولة مرة أخرى بعد ${result.retryAfter ?? 60} ثانية.`
            : `Please retry after ${result.retryAfter ?? 60} seconds.`,
        );
      } else if (result.error === "validation_failed") {
        setFieldErrors(result.fields ?? {});
        setError(
          locale === "ar"
            ? "يرجى تصحيح الحقول المحددة والمحاولة مرة أخرى."
            : "Please correct the marked fields and try again.",
        );
      } else {
        setError(labels.error);
      }
      setPending(false);
      return;
    }
    setMessage(labels.success);
    setPending(false);
  }

  return (
    <section
      className="mx-auto max-w-4xl px-6"
      lang={locale}
      dir={locale === "ar" ? "rtl" : "ltr"}
    >
      <div className="mb-10 max-w-2xl">
        <h1 className="text-4xl font-semibold tracking-tight text-primary md:text-5xl">
          {requestType === "booth"
            ? locale === "ar"
              ? "طلب جناح"
              : "Exhibition Booth Request"
            : labels.title}
        </h1>
        <p className="mt-6 text-on-surface-variant">{labels.intro}</p>
      </div>
      {message ? (
        <RegistrationSuccess
          title={labels.successTitle}
          message={message}
        />
      ) : (
        <form
          onSubmit={submit}
          className="space-y-8 rounded-xl bg-white p-6 shadow-clinical-lg md:p-10"
        >
          <div className="grid gap-5 md:grid-cols-2">
            <RegisterField id="company" label={labels.company} required error={fieldErrors.company?.[0]}>
              <Input
                id="company"
                required
                value={form.company}
                onChange={(e) => update("company", e.target.value)}
              />
            </RegisterField>
            <RegisterField id="industry" label={labels.industry} required error={fieldErrors.industry?.[0]}>
              <Select
                value={form.industry}
                onValueChange={(value) =>
                  update("industry", value as SponsorInput["industry"])
                }
              >
                <SelectTrigger id="industry" className="h-12 w-full">
                  <SelectValue
                    className={locale === "ar" ? "text-right" : "text-left"}
                    placeholder={labels.select}
                  >
                    {form.industry ? labels.options[form.industry] : undefined}
                  </SelectValue>
                </SelectTrigger>
                <SelectContent>
                  {SECTORS.map((value) => (
                    <SelectItem key={value} value={value}>
                      {labels.options[value]}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </RegisterField>
            <RegisterField id="size" label={labels.size} error={fieldErrors.size?.[0]}>
              <Input
                id="size"
                value={form.size ?? ""}
                onChange={(e) => update("size", e.target.value || undefined)}
              />
            </RegisterField>
            <RegisterField id="country" label={labels.country} required error={fieldErrors.country?.[0]}>
              <CountrySelect
                value={form.country}
                onChange={(value) => update("country", value)}
                locale={locale}
                placeholder={locale === "ar" ? "اختر الدولة" : "Select country"}
                searchPlaceholder={locale === "ar" ? "ابحث..." : "Search..."}
                emptyText={locale === "ar" ? "لا توجد نتائج" : "No results"}
                required
              />
            </RegisterField>
            <RegisterField id="contactName" label={labels.contactName} required error={fieldErrors.contactName?.[0]}>
              <Input
                id="contactName"
                required
                value={form.contactName}
                onChange={(e) => update("contactName", e.target.value)}
              />
            </RegisterField>
            <RegisterField id="email" label={labels.email} required error={fieldErrors.email?.[0]}>
              <Input
                id="email"
                required
                type="email"
                value={form.email}
                onChange={(e) => update("email", e.target.value)}
              />
            </RegisterField>
            <RegisterField id="phone" label={labels.phone} required error={fieldErrors.phone?.[0]}>
              <PhoneInput
                id="phone"
                required
                value={form.phone}
                onChange={(value) => update("phone", value)}
                locale={locale}
              />
            </RegisterField>
            <RegisterField id="tier" label={labels.tier} error={fieldErrors.tier?.[0]}>
              <Select
                value={form.tier}
                onValueChange={(value) =>
                  update("tier", value as SponsorInput["tier"])
                }
              >
                <SelectTrigger id="tier" className="h-12 w-full">
                  <SelectValue className={locale === "ar" ? "text-right" : "text-left"}>
                    {labels.options[form.tier]}
                  </SelectValue>
                </SelectTrigger>
                <SelectContent>
                  {SPONSOR_TIERS.map((value) => (
                    <SelectItem key={value} value={value}>
                      {labels.options[value]}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </RegisterField>
          </div>
          <fieldset>
            <legend className="mb-3 text-sm font-medium text-on-surface">
              {labels.goals}
              <span className="ms-1 text-error" aria-hidden>
                *
              </span>
            </legend>
            <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-3">
              {SPONSOR_GOALS.map((value) => (
                <ChoiceCheckbox
                  key={value}
                  id={`goal-${value}`}
                  label={labels.options[value]}
                  checked={form.goals.includes(value)}
                  onChange={() => toggleGoal(value)}
                />
              ))}
            </div>
            {fieldErrors.goals?.[0] && (
              <p className="mt-2 text-xs text-error">
                {fieldErrors.goals[0]}
              </p>
            )}
          </fieldset>
          <RegisterField id="notes" label={labels.notes}  error={fieldErrors.notes?.[0]}>
            <Textarea
              id="notes"
              // required
              placeholder={labels.notesPlaceholder}
              rows={5}
              value={form.notes}
              onChange={(e) => update("notes", e.target.value)}
            />
          </RegisterField>
          <div className="space-y-4 border-t border-outline-variant pt-6">
            <ChoiceCheckbox
              id="needsBooth"
              label={labels.booth}
              checked={form.needsBooth}
              onChange={() => update("needsBooth", !form.needsBooth)}
            />
            <ChoiceCheckbox
              id="sponsorConsent"
              label={labels.consent}
              checked={form.consent}
              onChange={() => update("consent", !form.consent)}
            />
          </div>
          {error && <p className="text-sm text-error">{error}</p>}
          <SubmitButton pending={pending} pendingText={labels.submitting}>
            {requestType === "booth"
              ? locale === "ar"
                ? "إرسال طلب جناح"
                : "Submit Booth Request"
              : labels.submit}
          </SubmitButton>
        </form>
      )}
    </section>
  );
}
