"use client";

import Link from "next/link";
import { LazyMotion, domAnimation, m } from "framer-motion";
import { LuCalendarDays } from "react-icons/lu";
import { useLanguage } from "../context/LanguageContext";
import CountUp from '../../components/CountUp'
const customEase = [0.23, 1, 0.32, 1] as const;

export default function HeroSection() {
  const { t } = useLanguage();

  return (
    <LazyMotion features={domAnimation} strict>
      <section
        className="relative min-h-screen flex items-end pb-36 md:pb-42 pt-28 overflow-hidden bg-[var(--color-primary)]"
        aria-label="Hero"
      >
        {/* Background video */}
        <div className="absolute inset-0 z-0 opacity-50">
          <video
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            aria-hidden="true"
            className="w-full h-full object-cover mix-blend-overlay"
          >
            <source src="/bg_vid.mp4" type="video/mp4" />
          </video>
          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-primary)] via-[var(--color-primary)]/50 to-transparent" />
        </div>

        {/* Decorative wave shape at bottom */}
        <div className="absolute bottom-0 left-0 right-0 z-0 opacity-10 pointer-events-none">
          <svg
            viewBox="0 0 1440 120"
            className="w-full"
            preserveAspectRatio="none"
          >
            <path
              d="M0,64L48,74.7C96,85,192,107,288,106.7C384,107,480,85,576,74.7C672,64,768,64,864,74.7C960,85,1056,107,1152,112C1248,117,1344,107,1392,101.3L1440,96L1440,120L0,120Z"
              fill="#006971"
            />
          </svg>
        </div>

        {/* Content */}
        <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10 w-full">
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-8 lg:gap-10">
            {/* Main copy — visible in HTML immediately for fast FCP/LCP */}
            <div className="flex flex-col gap-3 lg:gap-4 max-w-2xl">
              <h1 className="text-[clamp(1.75rem,3.6vw,2.5rem)] lg:text-[clamp(2.25rem,4.5vw,3.4rem)] leading-[1.15] lg:leading-[1.1] text-white font-bold tracking-tight">
                {t.hero.headlineStart}{" "}
                <div className="text-gradient-teal pb-1.5 lg:pb-4">
                  {t.hero.headlineHighlight}
                </div>
              </h1>

              <p className="text-white/80 text-sm sm:text-base lg:text-lg leading-relaxed max-w-xl">
                {t.hero.description}
              </p>

              {/* CTAs */}
              <div className="flex flex-wrap gap-3 lg:gap-4 mt-1 lg:mt-2">
                <Link href="/register/visitor">
                  <m.button
                    id="hero-register-visitor"
                    whileHover={{
                      y: -2,
                      boxShadow: "0px 8px 30px rgba(11, 37, 69, 0.2)",
                    }}
                    whileTap={{ scale: 0.98 }}
                    transition={{ duration: 0.2, ease: customEase }}
                    className="bg-white text-[var(--color-primary)] text-sm lg:text-base px-5 py-2.5 sm:px-6 sm:py-3 lg:px-8 lg:py-3.5 rounded-md font-semibold hover:bg-white/90 cursor-pointer"
                  >
                    {t.hero.registerVisitor}
                  </m.button>
                </Link>

                <Link href="/register/sponsor">
                  <m.button
                    id="hero-sponsor"
                    whileHover={{
                      y: -2,
                      backgroundColor: "rgba(255, 255, 255, 0.1)",
                    }}
                    whileTap={{ scale: 0.98 }}
                    transition={{ duration: 0.2, ease: customEase }}
                    className="bg-transparent border border-white/40 text-white text-sm lg:text-base px-5 py-2.5 sm:px-6 sm:py-3 lg:px-8 lg:py-3.5 rounded-md font-semibold cursor-pointer"
                  >
                    {t.hero.participateSponsor}
                  </m.button>
                </Link>
              </div>
            </div>

            {/* Stats & Location panel */}
            <div className="flex flex-col gap-5 lg:gap-6 w-full lg:w-auto lg:min-w-[320px]">
              <div className="grid grid-cols-2 gap-4 lg:gap-6 w-full">
                {t.hero.stats.map((stat) => (
                  <div key={stat.label} className="border-b border-white/20 pb-3 lg:pb-4 group">
                    <p className="text-white/60 text-[11px] lg:text-xs font-semibold uppercase tracking-wider mb-1">
                      {stat.label}
                    </p>
                    <CountUp
                      from={0}
                      to={stat.value}
                      separator=","
                      direction="up"
                      duration={.1}
                      className="text-white text-2xl sm:text-3xl lg:text-4xl font-light"
                      delay={0}
                    />
                    <span className="text-white text-2xl sm:text-3xl lg:text-4xl font-light">{stat.suffix}</span>
                  </div>
                ))}
              </div>

              {/* Location badge */}
              <div className="flex items-center gap-2.5 lg:gap-3 text-white/95 text-xs sm:text-sm lg:text-lg font-semibold bg-white/5 border border-white/15 backdrop-blur-sm rounded-xl px-3.5 py-2.5 lg:px-4 lg:py-3">
                <LuCalendarDays className="text-lg lg:text-2xl text-[var(--color-secondary-fixed)] shrink-0" />
                <span>{t.hero.locationBadge}</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </LazyMotion >
  );
}
