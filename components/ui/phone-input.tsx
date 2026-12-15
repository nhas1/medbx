"use client";

import * as React from "react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import { ChevronsUpDown } from "lucide-react";
import { PHONE_DIGIT_COUNTS } from "@/lib/Validation";

export type DialCode = { code: string; dial: string; flag: string; name: string; nameAr: string };

export const DIAL_CODES: DialCode[] = [
  { code: "SA", dial: "+966", flag: "🇸🇦", name: "Saudi Arabia", nameAr: "السعودية" },
  { code: "AE", dial: "+971", flag: "🇦🇪", name: "UAE", nameAr: "الإمارات" },
  { code: "KW", dial: "+965", flag: "🇰🇼", name: "Kuwait", nameAr: "الكويت" },
  { code: "QA", dial: "+974", flag: "🇶🇦", name: "Qatar", nameAr: "قطر" },
  { code: "BH", dial: "+973", flag: "🇧🇭", name: "Bahrain", nameAr: "البحرين" },
  { code: "OM", dial: "+968", flag: "🇴🇲", name: "Oman", nameAr: "عُمان" },
  { code: "EG", dial: "+20", flag: "🇪🇬", name: "Egypt", nameAr: "مصر" },
  { code: "JO", dial: "+962", flag: "🇯🇴", name: "Jordan", nameAr: "الأردن" },
  { code: "LB", dial: "+961", flag: "🇱🇧", name: "Lebanon", nameAr: "لبنان" },
  { code: "IQ", dial: "+964", flag: "🇮🇶", name: "Iraq", nameAr: "العراق" },
  { code: "YE", dial: "+967", flag: "🇾🇪", name: "Yemen", nameAr: "اليمن" },
  { code: "LY", dial: "+218", flag: "🇱🇾", name: "Libya", nameAr: "ليبيا" },
  { code: "TN", dial: "+216", flag: "🇹🇳", name: "Tunisia", nameAr: "تونس" },
  { code: "DZ", dial: "+213", flag: "🇩🇿", name: "Algeria", nameAr: "الجزائر" },
  { code: "MA", dial: "+212", flag: "🇲🇦", name: "Morocco", nameAr: "المغرب" },
  { code: "SD", dial: "+249", flag: "🇸🇩", name: "Sudan", nameAr: "السودان" },
  { code: "PS", dial: "+970", flag: "🇵🇸", name: "Palestine", nameAr: "فلسطين" },
  { code: "SY", dial: "+963", flag: "🇸🇾", name: "Syria", nameAr: "سوريا" },
  { code: "US", dial: "+1", flag: "🇺🇸", name: "USA", nameAr: "الولايات المتحدة" },
  { code: "GB", dial: "+44", flag: "🇬🇧", name: "UK", nameAr: "المملكة المتحدة" },
  { code: "DE", dial: "+49", flag: "🇩🇪", name: "Germany", nameAr: "ألمانيا" },
  { code: "FR", dial: "+33", flag: "🇫🇷", name: "France", nameAr: "فرنسا" },
  { code: "CA", dial: "+1", flag: "🇨🇦", name: "Canada", nameAr: "كندا" },
  { code: "IN", dial: "+91", flag: "🇮🇳", name: "India", nameAr: "الهند" },
  { code: "PK", dial: "+92", flag: "🇵🇰", name: "Pakistan", nameAr: "باكستان" },
  { code: "TR", dial: "+90", flag: "🇹🇷", name: "Turkey", nameAr: "تركيا" },
  { code: "SG", dial: "+65", flag: "🇸🇬", name: "Singapore", nameAr: "سنغافورة" },
  { code: "MY", dial: "+60", flag: "🇲🇾", name: "Malaysia", nameAr: "ماليزيا" },
  { code: "AU", dial: "+61", flag: "🇦🇺", name: "Australia", nameAr: "أستراليا" },
  { code: "JP", dial: "+81", flag: "🇯🇵", name: "Japan", nameAr: "اليابان" },
  { code: "CN", dial: "+86", flag: "🇨🇳", name: "China", nameAr: "الصين" },
  { code: "ZA", dial: "+27", flag: "🇿🇦", name: "South Africa", nameAr: "جنوب أفريقيا" },
];

interface PhoneInputProps {
  value: string;
  onChange: (value: string) => void;
  locale?: "ar" | "en";
  required?: boolean;
  id?: string;
}

function getInitialPhone(value: string) {
  const matched = DIAL_CODES.find((d) => value.startsWith(d.dial));
  return {
    dialCode: matched?.dial ?? "+966",
    local: matched ? value.slice(matched.dial.length).trim() : value,
  };
}

export function PhoneInput({
  value,
  onChange,
  locale = "ar",
  required,
  id,
}: PhoneInputProps) {
  const [open, setOpen] = React.useState(false);
  const [initialPhone] = React.useState(() => getInitialPhone(value));
  const [dialCode, setDialCode] = React.useState(initialPhone.dialCode);
  const [local, setLocal] = React.useState(initialPhone.local);
  const digitCount = PHONE_DIGIT_COUNTS[dialCode] ?? 10;

  function handleLocalChange(e: React.ChangeEvent<HTMLInputElement>) {
    const raw = e.target.value.replace(/\D/g, "").slice(0, digitCount);
    setLocal(raw);
    onChange(raw ? `${dialCode} ${raw}`.trim() : "");
  }

  function handleDialChange(dial: string) {
    setDialCode(dial);
    const nextLocal = local.slice(0, PHONE_DIGIT_COUNTS[dial] ?? 10);
    setLocal(nextLocal);
    onChange(nextLocal ? `${dial} ${nextLocal}` : "");
    setOpen(false);
  }

  const selectedFlag =
    DIAL_CODES.find((d) => d.dial === dialCode)?.flag ?? "🌍";

  return (
    <InputGroup className="h-12" dir={locale === "ar" ? "rtl" : "ltr"}>
      <InputGroupAddon align="inline-start" className="p-0">
        <Popover open={open} onOpenChange={setOpen}>
          <PopoverTrigger
            className="flex h-10 items-center gap-1 rounded-none border-e bg-transparent px-2 text-sm font-normal hover:bg-accent"
          >
            <span>{selectedFlag}</span>
            <span className="text-muted-foreground">{dialCode}</span>
            <ChevronsUpDown className="size-3 opacity-50" />
          </PopoverTrigger>
          <PopoverContent className="w-56 p-0" align="start">
            <Command>
              <CommandInput
                placeholder={locale === "ar" ? "ابحث..." : "Search..."}
              />
              <CommandList>
                <CommandEmpty>
                  {locale === "ar" ? "لا توجد نتائج" : "No results"}
                </CommandEmpty>
                <CommandGroup>
                  {DIAL_CODES.map((d) => (
                    <CommandItem
                      key={`${d.code}-${d.dial}`}
                      value={`${d.name} ${d.nameAr} ${d.dial}`}
                      onSelect={() => handleDialChange(d.dial)}
                    >
                      <span className="me-2">{d.flag}</span>
                      <span className="flex-1 text-sm">
                        {locale === "ar" ? d.nameAr : d.name}
                      </span>
                      <span className="text-xs text-muted-foreground">
                        {d.dial}
                      </span>
                    </CommandItem>
                  ))}
                </CommandGroup>
              </CommandList>
            </Command>
          </PopoverContent>
        </Popover>
      </InputGroupAddon>
      <InputGroupInput
        id={id}
        type="tel"
        inputMode="numeric"
        required={required}
        value={local}
        onChange={handleLocalChange}
        maxLength={digitCount}
        placeholder={
          locale === "ar"
            ? `أدخل ${digitCount} أرقام`
            : `${digitCount} digits`
        }
        className={`h-10 ${locale === "ar" ? "text-right" : "text-left"}`}
        pattern={`\\d{${digitCount}}`}
        title={
          locale === "ar"
            ? `أدخل رقم الهاتف بدون مفتاح الدولة (${digitCount} أرقام)`
            : `Enter ${digitCount} digits without the country code`
        }
      />
    </InputGroup>
  );
}
