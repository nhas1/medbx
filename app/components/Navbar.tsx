"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";
import { LazyMotion, domAnimation, m, AnimatePresence, useReducedMotion } from "framer-motion";
import { HiLanguage, HiBars3, HiXMark, HiChevronDown } from "react-icons/hi2";
import { useLanguage } from "../context/LanguageContext";

export default function Navbar() {
  const { t, toggleLocale } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [mobileValueOpen, setMobileValueOpen] = useState(false);
  const dropdownTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const pathname = usePathname();
  const router = useRouter();

  const handleMouseEnter = (href: string) => {
    if (dropdownTimeoutRef.current) {
      clearTimeout(dropdownTimeoutRef.current);
    }
    setActiveDropdown(href);
  };

  const handleMouseLeave = () => {
    dropdownTimeoutRef.current = setTimeout(() => {
      setActiveDropdown(null);
    }, 180);
  };

  const navLinks = [
    {
      label: t.nav.discoverForum,
      href: "#about",
      hasDropdown: true,
      dropdownItems: [
        { label: t.nav.aboutForum, href: "#about" },
        { label: t.nav.sectors, href: "#sectors" },
        { label: t.nav.dateLocation, href: "#schedule" },
      ],
    },
    { label: t.nav.program, href: "#schedule" },
    {
      label: t.nav.participate,
      href: "#participation",
      hasDropdown: true,
      dropdownItems: [
        { label: t.nav.visitors, href: "/value#value-visitors" },
        { label: t.nav.exhibitors, href: "/value#value-exhibitors" },
        { label: t.nav.sponsors, href: "/register/sponsor" },
      ],
    },
    { label: t.nav.news, href: "/news" },
    { label: t.nav.contact, href: "#contact" },
  ];

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault();
    setMenuOpen(false);
    setActiveDropdown(null);

    if (href === "/" || href === "#") {
      if (pathname === "/") {
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        router.push("/");
      }
      return;
    }

    if (
      href === "/sponsors" ||
      href === "/news" ||
      href === "/value" ||
      href === "/register/visitor" ||
      href === "/register/sponsor"
    ) {
      if (pathname === href) {
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        router.push(href);
      }
      return;
    }

    if (href.includes("#")) {
      const [route, hash] = href.split("#");
      if (route && route !== "/") {
        if (pathname === route) {
          document.querySelector(`#${hash}`)?.scrollIntoView({ behavior: "smooth" });
        } else {
          router.push(href);
        }
      } else if (pathname === "/") {
        document.querySelector(`#${hash}`)?.scrollIntoView({ behavior: "smooth" });
      } else {
        router.push(`/#${hash}`);
      }
      return;
    }

    if (href.startsWith("#")) {
      if (pathname === "/") {
        const targetElement = document.querySelector(href);
        if (targetElement) {
          targetElement.scrollIntoView({ behavior: "smooth" });
        }
      } else {
        router.push(`/${href}`);
      }
    }
  };

  return (
    <LazyMotion features={domAnimation} strict>
      <header
        className={[
          "fixed top-4 md:top-5 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-2rem)] md:w-fit md:min-w-[720px] lg:min-w-[820px] max-w-[calc(100%-2rem)]",
        ].join(" ")}
      >
        <m.div
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 100, ease: "easeInOut", duration: .5, }}
          className="bg-white rounded-lg shadow-[0_6px_28px_rgba(0,16,38,0.14)] border border-white/60 px-4 md:px-6 h-14 md:h-[60px] flex items-center justify-between gap-6 lg:gap-10"
        >
          {/* Brand */}
          <Link
            href="/"
            onClick={(e) => handleNavClick(e, "/")}
            className="flex items-center gap-2 font-bold text-xl tracking-tight group shrink-0"
            aria-label={t.nav.logoAlt}
          >
            <Image
              src="/logo.webp"
              priority
              alt="Logo"
              width={108}
              height={42}
              className="object-contain h-8 md:h-9 w-auto"
            />
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-5 lg:gap-7 text-sm font-medium">
            {navLinks.map((link) => {
              if (link.hasDropdown) {
                return (
                  <div
                    key={link.href}
                    className="relative py-2"
                    onMouseEnter={() => handleMouseEnter(link.href)}
                    onMouseLeave={handleMouseLeave}
                  >
                    <a
                      href={link.href}
                      onClick={(e) => handleNavClick(e, link.href)}
                      className={[
                        "relative text-[var(--color-primary)]/90 transition-colors duration-200 hover:text-[var(--color-secondary)] flex items-center gap-1 cursor-pointer whitespace-nowrap",
                      ].join(" ")}
                    >
                      <span>{link.label}</span>
                      <HiChevronDown
                        className={`text-[11px] transition-transform duration-200 ${activeDropdown === link.href
                          ? "rotate-180 text-[var(--color-secondary)]"
                          : "opacity-70"
                          }`}
                      />
                    </a>

                    <AnimatePresence>
                      {activeDropdown === link.href && (
                        <m.div
                          initial={{ opacity: 0, y: 10, scale: 0.96 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 6, scale: 0.96 }}
                          transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
                          className="absolute top-full left-1/2 -translate-x-1/2 mt-2.5 min-w-[200px] rounded-xl bg-white border border-[var(--color-outline-variant)]/40 shadow-clinical-lg p-1.5 z-50 overflow-hidden text-center"
                        >
                          {link.dropdownItems?.map((item) => (
                            <a
                              key={item.href}
                              href={item.href}
                              onClick={(e) => handleNavClick(e, item.href)}
                              className="block px-4 py-2 text-xs md:text-[13px] font-medium text-[var(--color-primary)] hover:text-[var(--color-secondary)] hover:bg-[var(--color-secondary)]/5 rounded-lg transition-all duration-200 whitespace-nowrap"
                            >
                              {item.label}
                            </a>
                          ))}
                        </m.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              }

              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className={[
                    "relative text-[var(--color-primary)]/90 transition-colors duration-200 hover:text-[var(--color-secondary)] whitespace-nowrap",
                  ].join(" ")}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              onClick={toggleLocale}
              id="nav-lang-toggle"
              className={[
                "flex items-center gap-1 text-[11px] font-semibold border px-2.5 py-1.5 rounded-md transition-colors duration-200 cursor-pointer border-[var(--color-primary)]/20 text-[var(--color-primary)] hover:border-[var(--color-secondary)]/40 hover:text-[var(--color-secondary)] hover:bg-[var(--color-secondary)]/5",
              ].join(" ")}
              title="Switch Language"
            >
              <HiLanguage className="text-sm" />
              <span>{t.nav.langToggle}</span>
            </button>

            {/* Mobile menu toggle */}
            <button
              className={[
                "md:hidden h-10 w-10 flex items-center justify-center rounded-md transition-colors hover:bg-[var(--color-surface-container-low)]",
                "text-[var(--color-primary)]",
              ].join(" ")}
              onClick={() => setMenuOpen((o) => !o)}
              aria-label={t.nav.toggleMenu}
            >
              {menuOpen ? (
                <HiXMark className="text-xl" />
              ) : (
                <HiBars3 className="text-xl" />
              )}
            </button>
          </div>
        </m.div>

        {/* Mobile Dropdown */}
        <AnimatePresence>
          {menuOpen && (
            <m.div
              initial={{ opacity: 0, y: -6, height: 0 }}
              animate={{ opacity: 1, y: 0, height: "auto" }}
              exit={{ opacity: 0, y: -6, height: 0 }}
              transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
              className="md:hidden mt-2 rounded-lg bg-white/98 backdrop-blur-md shadow-[0_12px_32px_rgba(0,16,38,0.16)] border border-[var(--color-outline-variant)]/30 px-5 py-4 flex flex-col gap-3 overflow-hidden"
            >
              {navLinks.map((link) => {
                if (link.hasDropdown) {
                  return (
                    <div
                      key={link.href}
                      className="border-b border-[var(--color-outline-variant)]/20 pb-2"
                    >
                      <button
                        type="button"
                        onClick={() => setMobileValueOpen((o) => !o)}
                        className="w-full flex items-center justify-between py-2 text-[var(--color-primary)] font-semibold text-base transition-colors hover:text-[var(--color-secondary)]"
                      >
                        <span>{link.label}</span>
                        <HiChevronDown
                          className={`text-lg transition-transform duration-200 ${mobileValueOpen
                            ? "rotate-180 text-[var(--color-secondary)]"
                            : ""
                            }`}
                        />
                      </button>

                      <AnimatePresence>
                        {mobileValueOpen && (
                          <m.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.15 }}
                            className="flex flex-col gap-2 pt-1 pb-1 px-2 overflow-hidden"
                          >
                            {link.dropdownItems?.map((item) => (
                              <a
                                key={item.href}
                                href={item.href}
                                onClick={(e) => handleNavClick(e, item.href)}
                                className="block text-sm font-medium text-[var(--color-primary)] py-2.5 px-4 rounded-lg bg-[var(--color-surface-container-low)] hover:bg-[var(--color-secondary)]/10 transition-colors text-center"
                              >
                                {item.label}
                              </a>
                            ))}
                          </m.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                }

                return (
                  <a
                    key={link.href}
                    href={link.href}
                    className="text-[var(--color-primary)] font-medium py-2 border-b border-[var(--color-outline-variant)]/20 last:border-0 transition-colors hover:text-[var(--color-secondary)]"
                    onClick={(e) => handleNavClick(e, link.href)}
                  >
                    {link.label}
                  </a>
                );
              })}
            </m.div>
          )}
        </AnimatePresence>
      </header>
    </LazyMotion >
  );
}
