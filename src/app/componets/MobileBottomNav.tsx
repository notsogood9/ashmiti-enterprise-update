"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  {
    href: "/",
    label: "Home",
    match: (p: string) => p === "/",
    icon: (
      <svg className="h-[18px] w-[18px]" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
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
    match: (p: string) => p === "/services" || p.startsWith("/services/"),
    icon: (
      <svg className="h-[18px] w-[18px]" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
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
      <svg className="h-[18px] w-[18px]" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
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
      <svg className="h-[18px] w-[18px]" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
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
      <svg className="h-[18px] w-[18px]" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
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
      <svg className="h-[18px] w-[18px]" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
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

  return (
    <nav
      aria-label="Mobile bottom navigation"
      className="mobile-bottom-nav md:hidden fixed bottom-0 inset-x-0 z-40 border-t pb-[env(safe-area-inset-bottom)]"
    >
      <ul className="grid grid-cols-6 h-16 max-w-screen-sm mx-auto px-0.5">
        {navItems.map((item) => {
          const isActive = item.match(pathname);
          return (
            <li key={item.href} className="min-w-0">
              <Link
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={`relative flex flex-col items-center justify-center h-full gap-1 px-0.5 transition-colors ${
                  isActive
                    ? "text-[var(--accent-text)] font-semibold"
                    : "text-[var(--foreground-muted)] hover:text-[var(--foreground)] font-medium"
                }`}
              >
                {isActive && (
                  <span
                    className="absolute top-0 inset-x-3 h-[2.5px] rounded-b-full bg-[var(--accent)]"
                    aria-hidden="true"
                  />
                )}
                <span className="shrink-0">{item.icon}</span>
                <span className="text-[10px] leading-none tracking-tight truncate max-w-full">
                  {item.label}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
