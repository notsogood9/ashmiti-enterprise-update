"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, ChevronUp } from "lucide-react";

const SOLUTION_OPTIONS = [
  {
    href: "/services/remanufactured-cartridge",
    name: "Ashmiti Remanufactured Cartridge",
    shortDesc: "In-house 2.5x laser toner rebuilding & exchange",
  },
  {
    href: "/services/printer-it-equipment",
    name: "Printers, IT Equipment & Accessories",
    shortDesc: "Commercial printers, copiers & monthly rentals",
  },
  {
    href: "/services/refurbished-products",
    name: "Refurbished Products",
    shortDesc: "Tested business laptops, desktops & printers",
  },
  {
    href: "/services/printer-amc",
    name: "AMC Services",
    shortDesc: "Preventive maintenance & on-site Vadodara repair",
  },
] as const;

type NavItem = {
  href: string;
  label: string;
  hasSolutionsMenu?: boolean;
  match: (p: string) => boolean;
  icon: React.ReactNode;
};

const navItems: NavItem[] = [
  {
    href: "/",
    label: "Home",
    match: (p: string) => p === "/",
    icon: (
      <svg className="h-[15px] w-[15px]" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.85}
          d="M3 10.5L12 3l9 7.5M5.25 9.75V20a1 1 0 001 1h4.25v-6h3v6h4.25a1 1 0 001-1V9.75"
        />
      </svg>
    ),
  },
  {
    href: "/services",
    label: "Solutions",
    hasSolutionsMenu: true,
    match: (p: string) => p === "/services" || p.startsWith("/services/"),
    icon: (
      <svg className="h-[15px] w-[15px]" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.85}
          d="M4 5a1 1 0 011-1h5a1 1 0 011 1v5a1 1 0 01-1 1H5a1 1 0 01-1-1V5zm9 0a1 1 0 011-1h5a1 1 0 011 1v5a1 1 0 01-1 1h-5a1 1 0 01-1-1V5zM4 14a1 1 0 011-1h5a1 1 0 011 1v5a1 1 0 01-1 1H5a1 1 0 01-1-1v-5zm9 0a1 1 0 011-1h5a1 1 0 011 1v5a1 1 0 01-1 1h-5a1 1 0 01-1-1v-5z"
        />
      </svg>
    ),
  },
  {
    href: "/aboutus",
    label: "About Us",
    match: (p: string) => p === "/aboutus" || p.startsWith("/aboutus/"),
    icon: (
      <svg className="h-[15px] w-[15px]" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.85}
          d="M12 11.5v5m0-8.25h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
        />
      </svg>
    ),
  },
  {
    href: "/contact",
    label: "Contact",
    match: (p: string) => p === "/contact" || p.startsWith("/contact/"),
    icon: (
      <svg className="h-[15px] w-[15px]" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.85}
          d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
        />
      </svg>
    ),
  },
  {
    href: "/blog",
    label: "Blog",
    match: (p: string) => p === "/blog" || p.startsWith("/blog/"),
    icon: (
      <svg className="h-[15px] w-[15px]" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.85}
          d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z"
        />
      </svg>
    ),
  },
  {
    href: "/careers",
    label: "Careers",
    match: (p: string) => p === "/careers" || p.startsWith("/careers/"),
    icon: (
      <svg className="h-[15px] w-[15px]" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.85}
          d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
        />
      </svg>
    ),
  },
];

export default function MobileBottomNav() {
  const pathname = usePathname() || "/";
  const [openForPath, setOpenForPath] = useState<string | null>(null);
  const solutionsTriggerRef = useRef<HTMLButtonElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const isSolutionsOpen = openForPath === pathname;

  useEffect(() => {
    if (!isSolutionsOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpenForPath(null);
        solutionsTriggerRef.current?.focus();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isSolutionsOpen]);

  const closeSolutions = () => setOpenForPath(null);

  const toggleSolutions = () => {
    setOpenForPath((prev) => (prev === pathname ? null : pathname));
  };

  return (
    <>
      {/* Tap-outside backdrop when Solutions options are open */}
      <AnimatePresence>
        {isSolutionsOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0.01 : 0.18 }}
            aria-hidden="true"
            onClick={closeSolutions}
            className="md:hidden fixed inset-0 z-[44] bg-black/15 backdrop-blur-[1px]"
          />
        )}
      </AnimatePresence>

      {/* Floating Bottom Navigation Wrapper */}
      <div className="md:hidden fixed inset-x-0 bottom-0 z-[45] pointer-events-none px-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))]">
        <div className="relative mx-auto max-w-md pointer-events-auto">
          {/* Floating Solutions Options Menu */}
          <AnimatePresence>
            {isSolutionsOpen && (
              <motion.div
                id="mobile-bottom-solutions-menu"
                role="region"
                aria-label="Solutions options"
                initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 12, scale: prefersReducedMotion ? 1 : 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: prefersReducedMotion ? 0 : 10, scale: prefersReducedMotion ? 1 : 0.97 }}
                transition={{
                  duration: prefersReducedMotion ? 0.01 : 0.22,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="mobile-bottom-solutions absolute bottom-full inset-x-0 mb-2.5 rounded-3xl border p-2 origin-bottom"
              >
                <div className="flex items-center justify-between px-2.5 pt-1 pb-2 border-b border-[var(--border-subtle)]/70">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[var(--foreground-muted)]">
                    Solutions
                  </span>
                  <Link
                    href="/services"
                    onClick={closeSolutions}
                    aria-current={pathname === "/services" ? "page" : undefined}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent-text)] hover:underline"
                  >
                    <span>All Solutions</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>

                <ul className="mt-1.5 space-y-1">
                  {SOLUTION_OPTIONS.map((option) => {
                    const isOptionActive = pathname === option.href;
                    return (
                      <li key={option.href}>
                        <Link
                          href={option.href}
                          onClick={closeSolutions}
                          aria-current={isOptionActive ? "page" : undefined}
                          className={`group flex items-start justify-between gap-3 rounded-xl px-3 py-2.5 transition-colors ${
                            isOptionActive
                              ? "bg-[var(--accent-soft)] text-[var(--accent-text)]"
                              : "mobile-bottom-item-hover text-[var(--foreground)]"
                          }`}
                        >
                          <div className="min-w-0">
                            <div className="text-[13px] font-semibold leading-snug">
                              {option.name}
                            </div>
                            <div className="text-[11px] text-[var(--foreground-muted)] mt-0.5 leading-snug">
                              {option.shortDesc}
                            </div>
                          </div>
                          <ArrowUpRight
                            className={`h-4 w-4 shrink-0 mt-0.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                              isOptionActive
                                ? "text-[var(--accent-text)]"
                                : "text-[var(--foreground-muted)]"
                            }`}
                            aria-hidden="true"
                          />
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Floating Opaque Pill Navbar */}
          <nav
            aria-label="Mobile bottom navigation"
            className="mobile-bottom-nav rounded-full border px-2 py-1.5"
          >
            <ul className="grid grid-cols-6 gap-0.5 h-[50px]">
              {navItems.map((item) => {
                const isActive = item.match(pathname);

                if (item.hasSolutionsMenu) {
                  const highlighted = isActive || isSolutionsOpen;
                  return (
                    <li key={item.href} className="min-w-0">
                      <button
                        ref={solutionsTriggerRef}
                        type="button"
                        onClick={toggleSolutions}
                        aria-expanded={isSolutionsOpen}
                        aria-controls="mobile-bottom-solutions-menu"
                        aria-haspopup="true"
                        className={`relative flex flex-col items-center justify-center w-full h-full min-h-[44px] gap-1 px-0.5 rounded-full transition-all cursor-pointer ${
                          highlighted
                            ? "bg-[var(--accent-soft)] text-[var(--accent-text)] font-semibold"
                            : "mobile-bottom-item-hover text-[var(--foreground-muted)] hover:text-[var(--foreground)] font-medium"
                        }`}
                      >
                        <span className="relative shrink-0">
                          {item.icon}
                          <ChevronUp
                            className={`absolute -top-1 -right-2 h-2.5 w-2.5 transition-transform duration-200 ${
                              isSolutionsOpen ? "rotate-180" : "rotate-0"
                            }`}
                            aria-hidden="true"
                          />
                        </span>
                        <span className="text-[9.5px] leading-none tracking-tight truncate max-w-full">
                          {item.label}
                        </span>
                      </button>
                    </li>
                  );
                }

                return (
                  <li key={item.href} className="min-w-0">
                    <Link
                      href={item.href}
                      onClick={closeSolutions}
                      aria-current={isActive ? "page" : undefined}
                      className={`relative flex flex-col items-center justify-center w-full h-full min-h-[44px] gap-1 px-0.5 rounded-full transition-all ${
                        isActive
                          ? "bg-[var(--accent-soft)] text-[var(--accent-text)] font-semibold"
                          : "mobile-bottom-item-hover text-[var(--foreground-muted)] hover:text-[var(--foreground)] font-medium"
                      }`}
                    >
                      <span className="shrink-0">{item.icon}</span>
                      <span className="text-[9.5px] leading-none tracking-tight truncate max-w-full">
                        {item.label}
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>
      </div>
    </>
  );
}
