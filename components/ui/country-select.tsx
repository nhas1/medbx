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
import { ChevronsUpDown, Check } from "lucide-react";
import { cn } from "@/lib/utils";

export type Country = { code: string; name: string; nameAr: string };

export const COUNTRIES: Country[] = [
  { code: "SA", name: "Saudi Arabia", nameAr: "المملكة العربية السعودية" },
  { code: "AE", name: "United Arab Emirates", nameAr: "الإمارات العربية المتحدة" },
  { code: "KW", name: "Kuwait", nameAr: "الكويت" },
  { code: "QA", name: "Qatar", nameAr: "قطر" },
  { code: "BH", name: "Bahrain", nameAr: "البحرين" },
  { code: "OM", name: "Oman", nameAr: "عُمان" },
  { code: "EG", name: "Egypt", nameAr: "مصر" },
  { code: "JO", name: "Jordan", nameAr: "الأردن" },
  { code: "LB", name: "Lebanon", nameAr: "لبنان" },
  { code: "SY", name: "Syria", nameAr: "سوريا" },
  { code: "IQ", name: "Iraq", nameAr: "العراق" },
  { code: "YE", name: "Yemen", nameAr: "اليمن" },
  { code: "LY", name: "Libya", nameAr: "ليبيا" },
  { code: "TN", name: "Tunisia", nameAr: "تونس" },
  { code: "DZ", name: "Algeria", nameAr: "الجزائر" },
  { code: "MA", name: "Morocco", nameAr: "المغرب" },
  { code: "SD", name: "Sudan", nameAr: "السودان" },
  { code: "SO", name: "Somalia", nameAr: "الصومال" },
  { code: "MR", name: "Mauritania", nameAr: "موريتانيا" },
  { code: "PS", name: "Palestine", nameAr: "فلسطين" },
  { code: "US", name: "United States", nameAr: "الولايات المتحدة" },
  { code: "GB", name: "United Kingdom", nameAr: "المملكة المتحدة" },
  { code: "DE", name: "Germany", nameAr: "ألمانيا" },
  { code: "FR", name: "France", nameAr: "فرنسا" },
  { code: "CA", name: "Canada", nameAr: "كندا" },
  { code: "AU", name: "Australia", nameAr: "أستراليا" },
  { code: "IN", name: "India", nameAr: "الهند" },
  { code: "PK", name: "Pakistan", nameAr: "باكستان" },
  { code: "TR", name: "Turkey", nameAr: "تركيا" },
  { code: "IR", name: "Iran", nameAr: "إيران" },
  { code: "NG", name: "Nigeria", nameAr: "نيجيريا" },
  { code: "ZA", name: "South Africa", nameAr: "جنوب أفريقيا" },
  { code: "KE", name: "Kenya", nameAr: "كينيا" },
  { code: "ET", name: "Ethiopia", nameAr: "إثيوبيا" },
  { code: "GH", name: "Ghana", nameAr: "غانا" },
  { code: "SN", name: "Senegal", nameAr: "السنغال" },
  { code: "JP", name: "Japan", nameAr: "اليابان" },
  { code: "CN", name: "China", nameAr: "الصين" },
  { code: "KR", name: "South Korea", nameAr: "كوريا الجنوبية" },
  { code: "SG", name: "Singapore", nameAr: "سنغافورة" },
  { code: "MY", name: "Malaysia", nameAr: "ماليزيا" },
  { code: "ID", name: "Indonesia", nameAr: "إندونيسيا" },
  { code: "BR", name: "Brazil", nameAr: "البرازيل" },
  { code: "MX", name: "Mexico", nameAr: "المكسيك" },
  { code: "AR", name: "Argentina", nameAr: "الأرجنتين" },
  { code: "RU", name: "Russia", nameAr: "روسيا" },
  { code: "IT", name: "Italy", nameAr: "إيطاليا" },
  { code: "ES", name: "Spain", nameAr: "إسبانيا" },
  { code: "NL", name: "Netherlands", nameAr: "هولندا" },
  { code: "SE", name: "Sweden", nameAr: "السويد" },
  { code: "CH", name: "Switzerland", nameAr: "سويسرا" },
];

interface CountrySelectProps {
  value: string;
  onChange: (value: string) => void;
  locale?: "ar" | "en";
  placeholder?: string;
  searchPlaceholder?: string;
  emptyText?: string;
  required?: boolean;
}

export function CountrySelect({
  value,
  onChange,
  locale = "ar",
  placeholder = "اختر الدولة",
  searchPlaceholder = "ابحث...",
  emptyText = "لا توجد نتائج",
  required,
}: CountrySelectProps) {
  const [open, setOpen] = React.useState(false);

  const selected = COUNTRIES.find((c) => c.code === value);
  const displayName = selected
    ? locale === "ar"
      ? selected.nameAr
      : selected.name
    : null;

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger
        aria-expanded={open}
        aria-required={required}
        className="inline-flex h-12 w-full items-center justify-between rounded-lg border border-input bg-background px-3 text-sm font-normal hover:bg-accent"
      >
        <span className={cn(!displayName && "text-muted-foreground")}>
          {displayName ?? placeholder}
        </span>
        <ChevronsUpDown className="ms-2 size-4 shrink-0 opacity-50" />
      </PopoverTrigger>
      <PopoverContent className="w-[--radix-popover-trigger-width] p-0" align="start">
        <Command>
          <CommandInput placeholder={searchPlaceholder} />
          <CommandList>
            <CommandEmpty>{emptyText}</CommandEmpty>
            <CommandGroup>
              {COUNTRIES.map((country) => (
                <CommandItem
                  key={country.code}
                  value={`${country.name} ${country.nameAr}`}
                  onSelect={() => {
                    onChange(country.code);
                    setOpen(false);
                  }}
                >
                  <Check
                    className={cn(
                      "me-2 size-4",
                      value === country.code ? "opacity-100" : "opacity-0"
                    )}
                  />
                  {locale === "ar" ? country.nameAr : country.name}
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
}
