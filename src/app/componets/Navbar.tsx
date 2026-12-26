"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect, useRef, useCallback, useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";
import { Phone, ArrowUpRight, ChevronDown, Moon, Sun, Zap } from "lucide-react";
import { business } from "@/lib/business";
import { WhatsAppChatButton } from "./QuickInfoPopup";
import {
  getLowSpecSnapshot,
  getServerLowSpecSnapshot,
  subscribeLowSpec,
  toggleLowSpecMode,
} from "@/lib/device";

const THEME_EVENT = "ashmiti:theme-change";

function subscribeTheme(callback: () => void) {
  window.addEventListener(THEME_EVENT, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(THEME_EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}

function getThemeSnapshot(): boolean {
  return document.documentElement.classList.contains("dark");
}

function getServerThemeSnapshot(): boolean {
  return false;
}

const SERVICES = [
  {
    id: "remanufactured-cartridge",
    name: "Ashmiti Remanufactured Cartridge",
    shortDesc: "In-house 2.5x laser toner rebuilding & exchange",
  },
  {
    id: "printer-it-equipment",
    name: "Printers, IT Equipment & Accessories",
    shortDesc: "Commercial printers, copiers & monthly rentals",
  },
  {
    id: "refurbished-products",
    name: "Refurbished Products",
    shortDesc: "Tested business laptops, desktops & printers",
  },
  {
    id: "printer-amc",
    name: "AMC Services",
    shortDesc: "Preventive maintenance & on-site Vadodara repair",
  },
] as const;

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Solutions", desktopLabel: "Solutions", hasDropdown: true },
  { href: "/aboutus", label: "About Us" },
  { href: "/blog", label: "Blogs" },
  { href: "/careers", label: "Careers" },
  { href: "/contact", label: "Contact" },
] as const;

export default function Navbar() {
  const pathname = usePathname();
  const [openForPath, setOpenForPath] = useState<string | null>(null);
  const [isPastHero, setIsPastHero] = useState(false);
  const [desktopServicesOpenForPath, setDesktopServicesOpenForPath] = useState<string | null>(null);
  const [isMobileSolutionsOpen, setIsMobileSolutionsOpen] = useState(false);
  const closeTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const firstMenuLinkRef = useRef<HTMLAnchorElement>(null);
  const wasOpenRef = useRef(false);

  const isHomePage = pathname === "/";

  const isDark = useSyncExternalStore(
    subscribeTheme,
    getThemeSnapshot,
    getServerThemeSnapshot
  );

  const isLowSpec = useSyncExternalStore(
    subscribeLowSpec,
    getLowSpecSnapshot,
    getServerLowSpecSnapshot
  );

  const handleToggleLowSpec = useCallback(() => {
    toggleLowSpecMode();
  }, []);

  const toggleNightMode = useCallback(() => {
    const nextDark = !document.documentElement.classList.contains("dark");
    document.documentElement.classList.toggle("dark", nextDark);
    const favicon = document.getElementById("ashmiti-favicon");
    if (favicon) {
      favicon.setAttribute("href", nextDark ? "/icon-dark.svg" : "/icon-light.svg");
    }
    window.dispatchEvent(new Event(THEME_EVENT));
  }, []);

  // Follow system light/dark mode automatically on OS preference changes
  useEffect(() => {
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const applySystemTheme = (dark: boolean) => {
      document.documentElement.classList.toggle("dark", dark);
      const favicon = document.getElementById("ashmiti-favicon");
      if (favicon) {
        favicon.setAttribute("href", dark ? "/icon-dark.svg" : "/icon-light.svg");
      }
      window.dispatchEvent(new Event(THEME_EVENT));
    };
    const onChange = (e: MediaQueryListEvent) => applySystemTheme(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const isOpen = openForPath === pathname;
  const isDesktopServicesOpen = desktopServicesOpenForPath === pathname;

  const closeMenu = useCallback(() => {
    setOpenForPath(null);
    setIsMobileSolutionsOpen(false);
  }, []);

  // Track hero visibility with zero-CPU IntersectionObserver (no per-scroll layout reads)
  useEffect(() => {
    if (pathname !== "/") {
      const id = requestAnimationFrame(() => setIsPastHero(true));
      return () => cancelAnimationFrame(id);
    }
    const heroEl = document.querySelector("[data-hero-section]");
    if (!heroEl) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        setIsPastHero(!entry.isIntersecting);
      },
      { rootMargin: "-80px 0px 0px 0px", threshold: 0 }
    );
    observer.observe(heroEl);
    return () => observer.disconnect();
  }, [pathname]);

  // Cleanup desktop dropdown timeout
  useEffect(() => {
    return () => {
      if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current);
    };
  }, []);

  // Scroll lock, Escape key, and focus management for mobile menu
  useEffect(() => {
    if (isOpen) {
      wasOpenRef.current = true;
      const prevHtmlOverflow = document.documentElement.style.overflow;
      const prevBodyOverflow = document.body.style.overflow;
      document.documentElement.style.overflow = "hidden";
      document.body.style.overflow = "hidden";

      const handleKeyDown = (event: KeyboardEvent) => {
        if (event.key === "Escape") {
          setOpenForPath(null);
        }
      };
      window.addEventListener("keydown", handleKeyDown);

      const focusTimer = setTimeout(() => {
        firstMenuLinkRef.current?.focus();
      }, 60);

      return () => {
        clearTimeout(focusTimer);
        window.removeEventListener("keydown", handleKeyDown);
        document.documentElement.style.overflow = prevHtmlOverflow;
        document.body.style.overflow = prevBodyOverflow;
      };
    } else if (wasOpenRef.current) {
      wasOpenRef.current = false;
      menuButtonRef.current?.focus();
    }
  }, [isOpen]);

  const openDesktopServices = () => {
    if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current);
    setDesktopServicesOpenForPath(pathname);
  };

  const delayedCloseDesktopServices = () => {
    closeTimeoutRef.current = setTimeout(() => {
      setDesktopServicesOpenForPath(null);
    }, 200);
  };

  const isRouteActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname?.startsWith(`${href}/`);
  };

  const isOverHero = isHomePage && !isPastHero && !isOpen;
  const logoSrc = isDark
    ? "/hero-dark-blue.png"
    : isOverHero
      ? "/hero-green-white.png"
      : "/hero.png";

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-[60] transition-all duration-[600ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isOpen
            ? "bg-white shadow-[0_4px_18px_-6px_rgba(15,23,42,0.12)]"
            : isOverHero
              ? "bg-black/30 backdrop-blur-[12px] shadow-[0_4px_22px_-6px_rgba(0,0,0,0.28)]"
              : "nav-scrolled bg-white/90 backdrop-blur-[12px] shadow-[0_4px_18px_-6px_rgba(15,23,42,0.12)]"
        }`}
      >
        <nav
          aria-label="Main Navigation"
          className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8"
        >
          <div className="flex h-16 sm:h-[72px] items-center justify-between gap-4">
            {/* Brand Logo anchored cleanly at the leftmost edge */}
            <Link
              href="/"
              onClick={closeMenu}
              className="flex items-center shrink-0 -ml-3 sm:-ml-4 focus-visible:rounded-md"
            >
              <Image
                src={logoSrc}
                alt="Ashmiti Enterprise Logo"
                width={260}
                height={78}
                className="h-[54px] sm:h-[62px] w-auto object-contain object-left scale-[1.06] origin-left saturate-[1.18] contrast-[1.05] transition-transform duration-200 hover:scale-[1.08]"
                style={{ width: "auto" }}
                priority
              />
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-1">
              {NAV_LINKS.map((link) => {
                const active = isRouteActive(link.href);

                if ("hasDropdown" in link && link.hasDropdown) {
                  return (
                    <div
                      key={link.href}
                      className="relative"
                      onMouseEnter={openDesktopServices}
                      onMouseLeave={delayedCloseDesktopServices}
                    >
                      <Link
                        href="/services"
                        aria-current={pathname === "/services" ? "page" : undefined}
                        className={`inline-flex items-center gap-1 px-3.5 py-2 text-[15px] font-medium transition-colors duration-[600ms] ${
                          isOverHero
                            ? active
                              ? "text-emerald-300"
                              : "text-white/95 hover:text-white"
                            : active
                              ? "text-emerald-700"
                              : "text-gray-700 hover:text-gray-950"
                        }`}
                      >
                        <span>{link.desktopLabel}</span>
                        <ChevronDown
                          className={`h-4 w-4 transition-all duration-300 ${
                            isDesktopServicesOpen
                              ? isOverHero
                                ? "rotate-180 text-emerald-300"
                                : "rotate-180 text-emerald-700"
                              : isOverHero
                                ? "text-white/75"
                                : "text-gray-400"
                          }`}
                          aria-hidden="true"
                        />
                      </Link>

                      {/* Desktop Services Dropdown */}
                      <div
                        onMouseEnter={openDesktopServices}
                        onMouseLeave={delayedCloseDesktopServices}
                        className={`absolute top-full left-1/2 -translate-x-1/2 pt-2 w-[360px] transition-all duration-300 ${
                          isDesktopServicesOpen
                            ? "opacity-100 visible translate-y-0 pointer-events-auto"
                            : "opacity-0 invisible -translate-y-2 pointer-events-none"
                        }`}
                      >
                        <div className="rounded-xl border border-gray-200 bg-white p-2 shadow-xl">
                          {SERVICES.map((service) => {
                            const serviceLink = `/services/${service.id}`;
                            const isServiceActive = pathname === serviceLink;
                            return (
                              <Link
                                key={service.id}
                                href={serviceLink}
                                aria-current={isServiceActive ? "page" : undefined}
                                onClick={() => setDesktopServicesOpenForPath(null)}
                                className={`group flex items-start justify-between gap-3 rounded-lg px-3.5 py-2.5 transition-colors duration-200 ${
                                  isServiceActive
                                    ? "bg-emerald-50 text-emerald-800"
                                    : "hover:bg-gray-50 text-gray-800"
                                }`}
                              >
                                <div className="min-w-0">
                                  <div className="text-sm font-medium leading-snug">
                                    {service.name}
                                  </div>
                                  <div className="text-xs text-gray-500 mt-0.5 leading-snug">
                                    {service.shortDesc}
                                  </div>
                                </div>
                                <ArrowUpRight
                                  className={`h-4 w-4 shrink-0 mt-0.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                                    isServiceActive ? "text-emerald-700" : "text-gray-400 group-hover:text-emerald-700"
                                  }`}
                                  aria-hidden="true"
                                />
                              </Link>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  );
                }

                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    aria-current={active ? "page" : undefined}
                    className={`px-3.5 py-2 text-[15px] font-medium transition-colors duration-[600ms] ${
                      isOverHero
                        ? active
                          ? "text-emerald-300"
                          : "text-white/95 hover:text-white"
                        : active
                          ? "text-emerald-700"
                          : "text-gray-700 hover:text-gray-950"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </div>

            {/* Desktop Right Actions + Low-Spec Mode + Night Mode Switch */}
            <div className="hidden lg:flex items-center gap-2.5">
              <button
                type="button"
                role="switch"
                aria-checked={isLowSpec}
                aria-label={isLowSpec ? "Disable low-spec lite mode" : "Enable low-spec lite mode"}
                title={isLowSpec ? "Low-Spec Lite Mode: ON (click for full animations)" : "Low-Spec Lite Mode: OFF (click for minimal fast HTML mode)"}
                onClick={handleToggleLowSpec}
                className={`inline-flex h-7 items-center gap-1 rounded-full border px-2.5 text-xs font-medium transition-colors cursor-pointer ${
                  isLowSpec
                    ? isDark
                      ? "bg-[#2176d2] border-[#3b82f6] text-white"
                      : "bg-[#16803c] border-[#16803c] text-white"
                    : isOverHero
                      ? "bg-black/25 border-white/35 text-white/90 hover:border-white/70"
                      : isDark
                        ? "bg-[#16294a]/70 border-[#3b82f6]/45 text-blue-100 hover:border-[#3b82f6]"
                        : "bg-gray-100 border-gray-300 text-gray-700 hover:border-emerald-600"
                }`}
              >
                <Zap className="h-3 w-3 shrink-0" aria-hidden="true" />
                <span>Lite</span>
              </button>

              <button
                type="button"
                role="switch"
                aria-checked={isDark}
                aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
                title={isDark ? "Switch to light mode" : "Switch to dark mode"}
                onClick={toggleNightMode}
                className={`relative inline-flex h-7 w-[52px] shrink-0 items-center rounded-full border p-0.5 transition-colors duration-500 cursor-pointer ${
                  isDark
                    ? "bg-[#16294a] border-[#3b82f6]/60"
                    : isOverHero
                      ? "bg-[#16803c]/35 border-[#1fa947]/70"
                      : "bg-emerald-50 border-emerald-600/50"
                }`}
              >
                <span
                  className={`flex h-5 w-5 items-center justify-center rounded-full shadow-xs transition-transform duration-300 ${
                    isDark
                      ? "translate-x-6 bg-[#2176d2] text-white"
                      : "translate-x-0 bg-[#16803c] text-white"
                  }`}
                >
                  {isDark ? (
                    <Moon className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : (
                    <Sun className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                </span>
              </button>

              <Link
                href="/contact"
                className={`px-3 py-2 text-[15px] font-medium transition-colors duration-[600ms] ${
                  isOverHero
                    ? "text-white/95 hover:text-emerald-300"
                    : "text-gray-700 hover:text-emerald-700"
                }`}
              >
                Request Quote
              </Link>

              <a
                href={business.ctaPhoneHref}
                className="inline-flex items-center gap-2 rounded-lg bg-[#16803c] px-4 py-2.5 text-[15px] font-medium text-white hover:bg-[#136c33] transition-colors"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>Get Support</span>
              </a>
            </div>

            {/* Mobile Right Controls: Low-Spec Mode + Night Mode Switch + WhatsApp + Hamburger Menu */}
            <div className="lg:hidden flex items-center gap-1.5 sm:gap-2">
              <button
                type="button"
                role="switch"
                aria-checked={isLowSpec}
                aria-label={isLowSpec ? "Disable low-spec lite mode" : "Enable low-spec lite mode"}
                title={isLowSpec ? "Low-Spec Lite Mode: ON" : "Low-Spec Lite Mode: OFF"}
                onClick={handleToggleLowSpec}
                className={`inline-flex h-7 items-center gap-1 rounded-full border px-2 text-[11px] font-medium transition-colors cursor-pointer ${
                  isLowSpec
                    ? isDark
                      ? "bg-[#2176d2] border-[#3b82f6] text-white"
                      : "bg-[#16803c] border-[#16803c] text-white"
                    : isOverHero
                      ? "bg-black/25 border-white/35 text-white/90 hover:border-white/70"
                      : isDark
                        ? "bg-[#16294a]/70 border-[#3b82f6]/45 text-blue-100 hover:border-[#3b82f6]"
                        : "bg-gray-100 border-gray-300 text-gray-700 hover:border-emerald-600"
                }`}
              >
                <Zap className="h-3 w-3 shrink-0" aria-hidden="true" />
                <span>Lite</span>
              </button>

              <button
                type="button"
                role="switch"
                aria-checked={isDark}
                aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
                onClick={toggleNightMode}
                className={`relative inline-flex h-7 w-[52px] shrink-0 items-center rounded-full border p-0.5 transition-colors duration-500 cursor-pointer ${
                  isDark
                    ? "bg-[#16294a] border-[#3b82f6]/60"
                    : isOverHero
                      ? "bg-[#16803c]/35 border-[#1fa947]/70"
                      : "bg-emerald-50 border-emerald-600/50"
                }`}
              >
                <span
                  className={`flex h-5 w-5 items-center justify-center rounded-full shadow-xs transition-transform duration-300 ${
                    isDark
                      ? "translate-x-6 bg-[#2176d2] text-white"
                      : "translate-x-0 bg-[#16803c] text-white"
                  }`}
                >
                  {isDark ? (
                    <Moon className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : (
                    <Sun className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                </span>
              </button>

              <button
                ref={menuButtonRef}
                type="button"
                aria-controls="mobile-navigation-overlay"
                aria-expanded={isOpen}
                aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
                onClick={() => setOpenForPath((prev) => (prev === pathname ? null : pathname))}
                className={`relative inline-flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-lg transition-colors duration-[600ms] cursor-pointer ${
                  isOverHero
                    ? "text-white hover:bg-white/15"
                    : "text-gray-900 hover:bg-gray-100"
                }`}
              >
                <span className="sr-only">
                  {isOpen ? "Close navigation menu" : "Open navigation menu"}
                </span>
                <div className="relative h-5 w-6" aria-hidden="true">
                  <span
                    className={`absolute left-0 block h-[1.75px] w-6 bg-current rounded-full transition-all duration-300 ease-out ${
                      isOpen ? "top-[9px] rotate-45" : "top-[3px] rotate-0"
                    }`}
                  />
                  <span
                    className={`absolute left-0 top-[9px] block h-[1.75px] w-6 bg-current rounded-full transition-all duration-200 ease-out ${
                      isOpen ? "opacity-0 scale-x-0" : "opacity-100 scale-x-100"
                    }`}
                  />
                  <span
                    className={`absolute left-0 block h-[1.75px] w-6 bg-current rounded-full transition-all duration-300 ease-out ${
                      isOpen ? "top-[9px] -rotate-45" : "top-[15px] rotate-0"
                    }`}
                  />
                </div>
              </button>

              <WhatsAppChatButton
                iconOnly
                className="flex md:hidden h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xs hover:bg-[#1ebe5d] hover:scale-105 transition-all cursor-pointer [&_svg]:h-[18px] [&_svg]:w-[18px]"
              />
            </div>
          </div>
        </nav>
      </header>

      {/* Full-Screen Mobile Navigation Overlay */}
      {isOpen && (
        <div
          id="mobile-navigation-overlay"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          className="overlay-fade-in lg:hidden fixed inset-0 z-50 h-[100dvh] w-full bg-white flex flex-col pt-16"
        >
          <div className="flex-1 overflow-y-auto overscroll-contain px-5 py-7 flex flex-col justify-between">
            {/* Primary Links with 60ms stagger */}
            <nav aria-label="Mobile primary links" className="space-y-1">
              {NAV_LINKS.map((link, index) => {
                const active = isRouteActive(link.href);
                const isFirst = index === 0;

                return (
                  <div
                    key={link.href}
                    style={{ animationDelay: `${100 + index * 60}ms` }}
                    className="menu-item-reveal border-b border-gray-100 last:border-b-0"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <Link
                        ref={isFirst ? firstMenuLinkRef : undefined}
                        href={link.href}
                        onClick={closeMenu}
                        aria-current={active ? "page" : undefined}
                        className={`flex-1 flex items-center justify-between py-3.5 transition-colors ${
                          active ? "text-[#16803c]" : "text-gray-900 hover:text-[#16803c]"
                        }`}
                      >
                        <span className="font-heading text-[30px] leading-[1.15] font-normal tracking-tight flex items-center gap-2.5">
                          {active && (
                            <span
                              className="inline-block h-2 w-2 rounded-full bg-[#1fa947]"
                              aria-hidden="true"
                            />
                          )}
                          {link.label}
                        </span>
                        {!("hasDropdown" in link && link.hasDropdown) && (
                          <ArrowUpRight
                            className={`h-5 w-5 ${active ? "text-[#16803c]" : "text-gray-400"}`}
                            aria-hidden="true"
                          />
                        )}
                      </Link>

                      {"hasDropdown" in link && link.hasDropdown && (
                        <button
                          type="button"
                          aria-expanded={isMobileSolutionsOpen}
                          aria-controls="mobile-solutions-submenu"
                          aria-label={isMobileSolutionsOpen ? "Collapse Solutions categories" : "Expand Solutions categories"}
                          onClick={() => setIsMobileSolutionsOpen((prev) => !prev)}
                          className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg text-gray-500 hover:bg-gray-100 hover:text-[#16803c] transition-colors cursor-pointer"
                        >
                          <ChevronDown
                            className={`h-5 w-5 transition-transform duration-300 ${
                              isMobileSolutionsOpen ? "rotate-180 text-[#16803c]" : ""
                            }`}
                            aria-hidden="true"
                          />
                        </button>
                      )}
                    </div>

                    {/* Collapsible Service Categories nested under Solutions (closed by default) */}
                    {"hasDropdown" in link && link.hasDropdown && isMobileSolutionsOpen && (
                      <div
                        id="mobile-solutions-submenu"
                        className="overlay-fade-in overflow-hidden"
                      >
                        <div className="pb-3.5 pl-4 space-y-1">
                          {SERVICES.map((service) => {
                            const serviceHref = `/services/${service.id}`;
                            const serviceActive = pathname === serviceHref;
                            return (
                              <Link
                                key={service.id}
                                href={serviceHref}
                                onClick={closeMenu}
                                aria-current={serviceActive ? "page" : undefined}
                                className={`flex items-center justify-between rounded-lg px-3 py-2 text-[15px] transition-colors ${
                                  serviceActive
                                    ? "bg-emerald-50 text-[#16803c] font-medium"
                                    : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                                }`}
                              >
                                <span>{service.name}</span>
                                <ArrowUpRight className="h-4 w-4 shrink-0 text-gray-400" aria-hidden="true" />
                              </Link>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </nav>

            {/* Enquiry & Support Actions */}
            <div
              style={{ animationDelay: `${100 + NAV_LINKS.length * 60}ms` }}
              className="menu-item-reveal mt-8 pt-6 border-t border-gray-200 space-y-3"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <Link
                  href="/contact"
                  onClick={closeMenu}
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#16803c] px-5 py-3.5 text-[15px] font-medium text-white hover:bg-[#136c33] transition-colors"
                >
                  <span>Request a Quote</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <a
                  href={business.ctaPhoneHref}
                  onClick={closeMenu}
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-gray-300 bg-white px-5 py-3.5 text-[15px] font-medium text-gray-900 hover:border-gray-900 transition-colors"
                >
                  <Phone className="h-4 w-4 text-[#16803c]" aria-hidden="true" />
                  <span>Get Support · {business.phone}</span>
                </a>
              </div>
              <p className="text-xs text-gray-500 text-center">
                {business.locality}, {business.region} · {business.hoursNote}
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
