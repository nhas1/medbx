"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";
import { LazyMotion, domAnimation, m, AnimatePresence } from "framer-motion";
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
    { label: t.nav.program, href: "#sectors" },
    {
      label: t.nav.participate,
      href: "#participation",
      hasDropdown: true,
      dropdownItems: [
        { label: t.nav.visitors, href: "/value#value-visitors" },
        { label: t.nav.exhibitors, href: "/value#value-exhibitors" },
        { label: t.nav.sponsors, href: "/value#value-companies" },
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
          "fixed top-0 left-0 right-0 z-50 bg-white shadow-clinical border-b border-[var(--color-outline-variant)]/30",
        ].join(" ")}
      >
        <div className="max-w-[1440px] mx-auto px-8 md:px-10 h-20 flex items-center justify-between">
          {/* Brand */}
          <Link
            href="/"
            onClick={(e) => handleNavClick(e, "/")}
            className="flex items-center gap-2 font-bold text-xl tracking-tight group"
            aria-label={t.nav.logoAlt}
          >
            <Image
              src="/logo.webp"
              priority
              alt="Logo"
              width={120}
              height={47}
              className="object-contain w-[144px] h-auto"
              sizes="144px"
            />
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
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
                        "relative pb-0.5 text-[var(--color-primary)] transition-colors duration-200 hover:text-[var(--color-secondary)] flex items-center gap-1.5 cursor-pointer",
                        "after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:bg-current",
                        "after:transition-all after:duration-300 hover:after:w-full",
                      ].join(" ")}
                    >
                      <span>{link.label}</span>
                      <HiChevronDown
                        className={`text-xs transition-transform duration-200 ${activeDropdown === link.href
                          ? "rotate-180 text-[var(--color-secondary)]"
                          : "opacity-80"
                          }`}
                      />
                    </a>

                    <AnimatePresence>
                      {activeDropdown === link.href && (
                        <m.div
                          initial={{ opacity: 0, y: 12, scale: 0.96 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 8, scale: 0.96 }}
                          transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
                          className="absolute top-full left-1/2 -translate-x-1/2 mt-2 min-w-[210px] rounded-2xl bg-white border border-[var(--color-outline-variant)]/50 shadow-clinical-lg p-1.5 z-50 overflow-hidden text-center"
                        >
                          {link.dropdownItems?.map((item) => (
                            <a
                              key={item.href}
                              href={item.href}
                              onClick={(e) => handleNavClick(e, item.href)}
                              className="block px-4 py-2.5 text-xs md:text-sm font-medium text-[var(--color-primary)] hover:text-[var(--color-secondary)] hover:bg-[var(--color-secondary)]/5 rounded-xl transition-all duration-200 whitespace-nowrap"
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
                    "relative pb-0.5 text-[var(--color-primary)] transition-colors duration-200 hover:text-[var(--color-secondary)]",
                    "after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:bg-current",
                    "after:transition-all after:duration-300 hover:after:w-full",
                  ].join(" ")}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-3">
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
                "md:hidden p-2 rounded-md transition-colors",
                "text-[var(--color-primary)]",
              ].join(" ")}
              onClick={() => setMenuOpen((o) => !o)}
              aria-label={t.nav.toggleMenu}
            >
              {menuOpen ? (
                <HiXMark className="text-2xl" />
              ) : (
                <HiBars3 className="text-2xl" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown */}
        <AnimatePresence>
          {menuOpen && (
            <m.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
              className="md:hidden bg-[var(--color-surface)]/98 backdrop-blur-md border-t border-[var(--color-outline-variant)]/20 px-6 py-4 flex flex-col gap-3 overflow-hidden"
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
    </LazyMotion>
  );
}
