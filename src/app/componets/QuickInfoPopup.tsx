"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { HelpCircle } from "lucide-react";
import { business } from "@/lib/business";

const QuickInfoDialog = dynamic(() => import("./QuickInfoDialog"), { ssr: false });

const SupportBot = dynamic(() => import("./SupportBot"), { ssr: false });

export const OPEN_QUICK_INFO_EVENT = "ashmiti:open-quick-info";

export function openQuickInfoPopup(mode: "info" | "updates" = "info") {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent(OPEN_QUICK_INFO_EVENT, { detail: { mode } }));
  }
}

export function LatestUpdatesButton({
  mode = "updates",
  label = "Latest Updates & Info",
  className = "inline-flex items-center justify-center gap-2 rounded-lg border border-green-500/50 bg-green-950/50 px-4 py-2.5 text-sm font-semibold text-green-300 hover:bg-green-900/60 hover:text-white transition-colors cursor-pointer",
}: {
  mode?: "info" | "updates";
  label?: string;
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={() => openQuickInfoPopup(mode)}
      className={className}
    >
      <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
        />
      </svg>
      <span>{label}</span>
    </button>
  );
}

export function WhatsAppChatButton({
  label = "WhatsApp",
  iconOnly = false,
  className = "inline-flex items-center justify-center gap-2 rounded-lg bg-(--accent) px-4 py-2.5 text-sm font-semibold text-white hover:bg-(--accent-hover) transition-colors cursor-pointer",
}: {
  label?: string;
  iconOnly?: boolean;
  className?: string;
}) {
  return (
    <a
      href={business.ctaWhatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      title={`Chat on WhatsApp (${business.ctaPhone})`}
      aria-label={`Chat on WhatsApp with ${business.ctaPhone}`}
      className={className}
    >
      <svg className={iconOnly ? "w-6 h-6 shrink-0" : "w-4 h-4 shrink-0"} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M20.52 3.48A11.86 11.86 0 0012.06 0C5.5 0 .16 5.34.16 11.9c0 2.1.55 4.15 1.59 5.95L0 24l6.33-1.66a11.84 11.84 0 005.73 1.46h.01c6.56 0 11.9-5.34 11.9-11.9 0-3.18-1.24-6.17-3.45-8.42zM12.07 21.8h-.01a9.87 9.87 0 01-5.03-1.38l-.36-.21-3.76.99 1-3.66-.24-.38a9.85 9.85 0 01-1.51-5.26c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.13 1.03 7 2.9a9.82 9.82 0 012.89 7c0 5.45-4.44 9.89-9.88 9.89zm5.42-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.25-.46-2.39-1.47-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.22 3.08.15.2 2.1 3.21 5.09 4.5.71.31 1.27.49 1.7.63.72.23 1.37.2 1.88.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35z" />
      </svg>
      {!iconOnly && <span>{label}</span>}
    </a>
  );
}

export default function QuickInfoPopup() {
  const [open, setOpen] = useState(false);
  const [botOpen, setBotOpen] = useState(false);
  const [mode, setMode] = useState<"info" | "updates">("info");
  useEffect(() => {
    const handler = (event: Event) => {
      const detail = (event as CustomEvent<{ mode?: "info" | "updates" }>).detail;
      setMode(detail?.mode === "updates" ? "updates" : "info");
      setOpen(true);
    };
    window.addEventListener(OPEN_QUICK_INFO_EVENT, handler);
    return () => window.removeEventListener(OPEN_QUICK_INFO_EVENT, handler);
  }, []);

  return (
    <>
      {/* Keep support actions in the reading flow on narrow screens. */}
      <div role="group" aria-label="Support and updates" className="flex justify-evenly py-5 md:fixed md:bottom-5 md:right-5 md:z-40 md:flex-col md:items-end md:gap-2.5 md:py-0">
        <div className="group relative flex flex-col-reverse items-center">
          <span
            aria-hidden="true"
            className="pointer-events-none mt-2 text-xs font-medium md:absolute md:right-full md:mr-2.5 md:mt-0 md:whitespace-nowrap md:rounded-full md:bg-gray-900 md:px-3 md:py-1 md:text-white md:opacity-0 md:group-hover:opacity-100 md:group-focus-within:opacity-100"
          >
            Ask Ash
          </span>
          <button
            type="button"
            onClick={() => setBotOpen((prev) => !prev)}
            title="Ash"
            aria-label={botOpen ? "Close Ash help assistant" : "Open Ash help assistant"}
            aria-expanded={botOpen}
            className="relative flex h-12 w-12 items-center justify-center rounded-full bg-[var(--accent)] text-white backdrop-blur-xs shadow-lg hover:opacity-100 focus-visible:opacity-100 hover:bg-[var(--accent-hover)] hover:scale-105 hover:shadow-xl transition-all duration-200 cursor-pointer"
          >
            <HelpCircle className="w-6 h-6 shrink-0" strokeWidth={2.2} aria-hidden="true" />
            <span
              className="absolute top-0.5 right-0.5 h-2.5 w-2.5 rounded-full bg-emerald-300 ring-2 ring-white"
              aria-hidden="true"
            />
          </button>
        </div>

        <div className="flex group relative flex-col-reverse items-center">
          <span
            aria-hidden="true"
            className="pointer-events-none mt-2 text-xs font-medium md:absolute md:right-full md:mr-2.5 md:mt-0 md:whitespace-nowrap md:rounded-full md:bg-gray-900 md:px-3 md:py-1 md:text-white md:opacity-0 md:group-hover:opacity-100 md:group-focus-within:opacity-100"
          >
            WhatsApp
          </span>
          <WhatsAppChatButton
            iconOnly
            className="flex h-12 w-12 items-center justify-center rounded-full bg-(--accent) text-white shadow-lg hover:opacity-100 focus-visible:opacity-100 hover:bg-(--accent-hover) hover:scale-105 hover:shadow-xl transition-all duration-200 cursor-pointer"
          />
        </div>

        <div className="group relative flex flex-col-reverse items-center">
          <span
            aria-hidden="true"
            className="pointer-events-none mt-2 text-xs font-medium md:absolute md:right-full md:mr-2.5 md:mt-0 md:whitespace-nowrap md:rounded-full md:bg-gray-900 md:px-3 md:py-1 md:text-white md:opacity-0 md:group-hover:opacity-100 md:group-focus-within:opacity-100"
          >
            Notifications
          </span>
          <button
            type="button"
            onClick={() => {
              setBotOpen(false);
              openQuickInfoPopup("updates");
            }}
            title="Notifications"
            aria-label="Notifications and Latest Updates"
            className="flex h-12 w-12 items-center justify-center rounded-full bg-green-800 text-white backdrop-blur-xs shadow-lg hover:opacity-100 focus-visible:opacity-100 hover:bg-green-700 hover:scale-105 hover:shadow-xl transition-all duration-200 cursor-pointer"
          >
            <svg className="w-6 h-6 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
              />
            </svg>
          </button>
        </div>
      </div>

      {botOpen && <SupportBot open={botOpen} onClose={() => setBotOpen(false)} />}

      {open && <QuickInfoDialog mode={mode} setMode={setMode} handleClose={() => setOpen(false)} />}
    </>
  );
}
