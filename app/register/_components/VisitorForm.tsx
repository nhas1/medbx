"use client";

import { useState } from "react";
import { registerVisitor } from "@/actions/register";
import { useLanguage } from "@/app/context/LanguageContext";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { CountrySelect } from "@/components/ui/country-select";
import { PhoneInput } from "@/components/ui/phone-input";
import { ChoiceCheckbox, RegisterField, SubmitButton } from "./RegisterField";
import { RegistrationSuccess } from "./RegistrationSuccess";
import {
  EVENT_DAYS,
  SECTORS,
  SOURCES,
  VISIT_REASONS,
  VISITOR_ROLES,
  type VisitorInput,
} from "@/lib/Validation";

type VisitorFormState = Omit<VisitorInput, "consent" | "role"> & {
  role: VisitorInput["role"] | "";
  consent: boolean;
};

const initialForm: VisitorFormState = {
  fullName: "",
  email: "",
  phone: "",
  country: "",
  city: undefined,
  role: "",
  specialty: undefined,
  jobTitle: undefined,
  sectors: [],
  reasons: [],
  days: [],
  source: undefined,
  marketingOptIn: false,
  consent: false,
};

export default function VisitorForm() {
  const { t, locale } = useLanguage();
  const labels = t.register.visitor;
  const [form, setForm] = useState<VisitorFormState>(initialForm);
  const [pending, setPending] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [fieldErrors, setFieldErrors] = useState<
    Record<string, string[] | undefined>
  >({});

  const update = <K extends keyof VisitorFormState>(
    key: K,
    value: VisitorFormState[K],
  ) => setForm((current) => ({ ...current, [key]: value }));

  const toggle = <K extends "sectors" | "reasons" | "days">(
    key: K,
    value: VisitorInput[K][number],
  ) => {
    const values = form[key] as string[];
    update(
      key,
      (values.includes(value as string)
        ? values.filter((item) => item !== value)
        : [...values, value]) as VisitorInput[K],
    );
  };

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const role = form.role;
    if (!role) {
      const roleRequired =
        locale === "ar" ? "يرجى اختيار دورك." : "Please choose your role.";
      setFieldErrors({ role: [roleRequired] });
      setError(roleRequired);
      return;
    }
    if (!form.consent) {
      setError(labels.consentError);
      return;
    }
    setPending(true);
    setMessage("");
    setError("");
    setFieldErrors({});
    const result = await registerVisitor({ ...form, role, consent: true });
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
    setForm(initialForm);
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
          {labels.title}
        </h1>
        <p className="mt-4 text-on-surface-variant">{labels.intro}</p>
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
          {/* Full name */}
          <RegisterField id="fullName" label={labels.fullName} required error={fieldErrors.fullName?.[0]}>
            <Input
              id="fullName"
              required
              value={form.fullName}
              onChange={(e) => update("fullName", e.target.value)}
            />
          </RegisterField>

          {/* Email */}
          <RegisterField id="email" label={labels.email} required error={fieldErrors.email?.[0]}>
            <Input
              id="email"
              required
              type="email"
              value={form.email}
              onChange={(e) => update("email", e.target.value)}
            />
          </RegisterField>

          {/* Phone with dial code */}
          <RegisterField id="phone" label={labels.phone} required error={fieldErrors.phone?.[0]}>
            <PhoneInput
              id="phone"
              required
              value={form.phone}
              onChange={(value) => update("phone", value)}
              locale={locale}
            />
          </RegisterField>

          {/* Country — searchable scroll list */}
          <RegisterField id="country" label={labels.country} required error={fieldErrors.country?.[0]}>
            <CountrySelect
              value={form.country}
              onChange={(code) => update("country", code)}
              locale={locale}
              placeholder={locale === "ar" ? "اختر الدولة" : "Select country"}
              searchPlaceholder={locale === "ar" ? "ابحث..." : "Search..."}
              emptyText={locale === "ar" ? "لا توجد نتائج" : "No results"}
              required
            />
          </RegisterField>

          {/* City */}
          <RegisterField id="city" label={labels.city} required error={fieldErrors.city?.[0]}>
            <Input
              id="city"
              required
              value={form.city ?? ""}
              onChange={(e) => update("city", e.target.value || undefined)}
            />
          </RegisterField>

          {/* Role */}
          <RegisterField id="role" label={labels.role} required error={fieldErrors.role?.[0]}>
            <Select
              value={form.role}
              onValueChange={(value) => {
                update("role", value as VisitorInput["role"]);
                setFieldErrors((current) => ({ ...current, role: undefined }));
                setError("");
              }}
            >
              <SelectTrigger id="role" className="h-12 w-full">
                <SelectValue
                  className={locale === "ar" ? "text-right" : "text-left"}
                  placeholder={locale === "ar" ? "اختر دورك" : "Choose your role"}
                >
                  {form.role ? labels.options[form.role] : undefined}
                </SelectValue>
              </SelectTrigger>
              <SelectContent>
                {VISITOR_ROLES.map((value) => (
                  <SelectItem key={value} value={value}>
                    {labels.options[value]}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </RegisterField>

          {/* Specialty */}
          <RegisterField id="specialty" label={labels.specialty} required error={fieldErrors.specialty?.[0]}>
            <Input
              id="specialty"
              required
              value={form.specialty ?? ""}
              onChange={(e) => update("specialty", e.target.value || undefined)}
            />
          </RegisterField>

          {/* Job title */}
          <RegisterField id="jobTitle" label={labels.jobTitle} required error={fieldErrors.jobTitle?.[0]}>
            <Input
              id="jobTitle"
              required
              value={form.jobTitle ?? ""}
              onChange={(e) => update("jobTitle", e.target.value || undefined)}
            />
          </RegisterField>

          {/* Source */}
          <RegisterField id="source" label={labels.source} required error={fieldErrors.source?.[0]}>
            <Select
              value={form.source ?? ""}
              onValueChange={(value) =>
                update("source", (value || undefined) as VisitorInput["source"])
              }
            >
              <SelectTrigger id="source" className="h-12 w-full">
                <SelectValue
                  className={locale === "ar" ? "text-right" : "text-left"}
                  placeholder={labels.select}
                >
                  {form.source ? labels.options[form.source] : undefined}
                </SelectValue>
              </SelectTrigger>
              <SelectContent>
                {SOURCES.map((value) => (
                  <SelectItem key={value} value={value}>
                    {labels.options[value]}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </RegisterField>
        </div>

        {/* Sectors */}
        <ChoiceGroup
          label={labels.sectors}
          required
          values={SECTORS}
          optionLabels={labels.options}
          selected={form.sectors}
          onToggle={(value) => toggle("sectors", value)}
          error={fieldErrors.sectors?.[0]}
        />

        {/* Reasons */}
        <ChoiceGroup
          label={labels.reasons}
          required
          values={VISIT_REASONS}
          optionLabels={labels.options}
          selected={form.reasons}
          onToggle={(value) => toggle("reasons", value)}
          error={fieldErrors.reasons?.[0]}
        />

        {/* Days */}
        <ChoiceGroup
          label={labels.days}
          required
          values={EVENT_DAYS}
          optionLabels={labels.options}
          selected={form.days}
          onToggle={(value) => toggle("days", value)}
          error={fieldErrors.days?.[0]}
        />

        <div className="space-y-4 border-t border-outline-variant pt-6">
          <ChoiceCheckbox
            id="visitorConsent"
            label={labels.consent}
            checked={form.consent}
            onChange={() => update("consent", !form.consent)}
          />
        </div>

        {message && <p className="text-sm text-secondary">{message}</p>}
        {error && <p className="text-sm text-error">{error}</p>}

        <SubmitButton pending={pending} pendingText={labels.submitting}>
          {labels.submit}
        </SubmitButton>
        </form>
      )}
    </section>
  );
}

// ─── Internal helpers ─────────────────────────────────────────────────────────

function ChoiceGroup<T extends string>({
  label,
  required,
  values,
  optionLabels,
  selected,
  onToggle,
  error,
}: {
  label: string;
  required?: boolean;
  values: readonly T[];
  optionLabels: Readonly<Record<string, string>>;
  selected: readonly T[];
  onToggle: (value: T) => void;
  error?: string;
}) {
  return (
    <fieldset>
      <legend className="mb-3 text-sm font-medium text-on-surface">
        {label}
        {required && (
          <span className="ms-1 text-error" aria-hidden>
            *
          </span>
        )}
      </legend>
      <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-3">
        {values.map((value) => (
          <ChoiceCheckbox
            key={value}
            id={`${label}-${value}`}
            label={optionLabels[value]}
            checked={selected.includes(value)}
            onChange={() => onToggle(value)}
          />
        ))}
      </div>
      {error && <p className="mt-2 text-xs text-error">{error}</p>}
    </fieldset>
  );
}
