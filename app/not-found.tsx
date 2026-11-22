"use client";

import Link from "next/link";
import { LuArrowLeft, LuHouse } from "react-icons/lu";
import { useLanguage } from "./context/LanguageContext";

export default function NotFound() {
  const { locale } = useLanguage();
  const isArabic = locale === "ar";

  return (
    <main
      className="relative isolate min-h-[calc(100svh-5rem)] overflow-hidden bg-(--color-surface) px-6 py-32 md:px-10"
      dir={isArabic ? "rtl" : "ltr"}
    >
      <div
        className="absolute inset-0 bg-pattern-dots opacity-30 mask-[linear-gradient(to_bottom,black,transparent_85%)]"
        aria-hidden="true"
      />

      <div
        className="absolute -top-24 -right-24 size-72 rounded-full bg-secondary/10 blur-3xl md:size-105"
        aria-hidden="true"
      />
      <div
        className="absolute -bottom-28 -left-28 size-72 rounded-full bg-primary/8 blur-3xl md:size-105"
        aria-hidden="true"
      />

      <div className="relative mx-auto flex min-h-[calc(100svh-17rem)] max-w-5xl items-center justify-center">
        <section className="w-full text-center">
          <div className="animate-scale-up" style={{ animationDelay: "80ms" }}>
            <p
              className="text-gradient text-[clamp(7rem,22vw,14rem)] leading-[0.75] font-black tracking-[-0.08em]"
              aria-label="404"
            >
              404
            </p>
          </div>

          <div
            className="animate-fade-up mx-auto mt-10 max-w-xl"
            style={{ animationDelay: "160ms" }}
          >
            <h1 className="text-3xl font-bold tracking-tight text-(--color-primary)] md:text-5xl">
              {isArabic
                ? "هذه الصفحة غير موجودة"
                : "This page could not be found"}
            </h1>
            <p className="mx-auto mt-4 max-w-md text-base leading-7 text-(--color-on-surface-variant)] md:text-lg">
              {isArabic
                ? "يبدو أن الرابط الذي اتبعته غير صحيح أو أن الصفحة انتقلت إلى مكان جديد."
                : "The link may be incorrect, or the page may have moved to a new location."}
            </p>

            <Link
              href="/"
              className="group mx-auto mt-8 inline-flex h-12 items-center justify-center gap-2 rounded-md bg-(--color-primary) px-6 text-sm font-bold text-white shadow-clinical-lg transition-standard hover:-translate-y-0.5 hover:bg-(--color-primary-container)"
            >
              <LuHouse className="text-base" />
              <span>{isArabic ? "العودة إلى الرئيسية" : "Back to home"}</span>
              <LuArrowLeft className="text-base transition-transform duration-200 group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" />
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
