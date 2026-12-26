"use client";

import { useEffect, useId, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { HelpCircle } from "lucide-react";
import { business } from "@/lib/business";
import { submitEnquiry } from "@/lib/submit-enquiry";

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
  className = "inline-flex items-center justify-center gap-2 rounded-lg bg-[#128C7E] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#0f766a] transition-colors cursor-pointer",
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
      title="Chat on WhatsApp (+91 9898055058)"
      aria-label="Chat on WhatsApp with +91 9898055058"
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
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [message, setMessage] = useState("");
  const [updatesOptIn, setUpdatesOptIn] = useState(true);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const pending = useRef(false);
  const id = useId();

  useEffect(() => {
    const handler = (event: Event) => {
      const detail = (event as CustomEvent<{ mode?: "info" | "updates" }>).detail;
      setMode(detail?.mode === "updates" ? "updates" : "info");
      setUpdatesOptIn(true);
      setStatus("idle");
      setMessage("");
      setOpen(true);
    };
    window.addEventListener(OPEN_QUICK_INFO_EVENT, handler);
    return () => window.removeEventListener(OPEN_QUICK_INFO_EVENT, handler);
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  const handleClose = () => {
    setOpen(false);
  };

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending.current || status === "success") return;
    const form = event.currentTarget;
    const data = new FormData(form);
    if (data.get("_gotcha")) {
      setStatus("error");
      setMessage("Please contact us by phone or email.");
      return;
    }
    data.set(
      "updateEmails",
      updatesOptIn ? "Yes — occasional updates only (no daily emails)" : "No"
    );
    pending.current = true;
    setStatus("sending");
    setMessage("");
    try {
      await submitEnquiry(business.formEndpoint, data);
      setStatus("success");
      setMessage(
        mode === "updates"
          ? "You're subscribed! We'll only share occasional updates — never daily emails."
          : "Thanks! We've received your request and will share the information shortly."
      );
      form.reset();
    } catch (error) {
      setStatus("error");
      setMessage(
        error instanceof Error && error.name !== "TimeoutError" && error.name !== "TypeError"
          ? error.message
          : "Could not send right now. Please try again or call us directly."
      );
    } finally {
      pending.current = false;
    }
  }

  const inputClass =
    "w-full h-11 rounded-lg border border-gray-300 bg-white px-3.5 text-sm text-gray-900 placeholder:text-gray-400 transition focus:border-green-600 focus:ring-2 focus:ring-green-100 focus:outline-none disabled:bg-gray-100";

  return (
    <>
      {/* Floating Spherical Triggers in Vertical Orientation (Ash, Wasup on md+, Notifications) */}
      <div className="fixed bottom-5 right-3.5 md:right-5 z-40 flex flex-col items-end gap-2.5">
        <div className="group relative flex items-center">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-full mr-2.5 whitespace-nowrap rounded-full bg-gray-900/95 px-3 py-1 text-xs font-medium text-white shadow-md opacity-0 translate-x-1.5 transition-all duration-200 group-hover:opacity-100 group-hover:translate-x-0 group-focus-within:opacity-100 group-focus-within:translate-x-0"
          >
            Ash
          </span>
          <button
            type="button"
            onClick={() => setBotOpen((prev) => !prev)}
            title="Ash"
            aria-label={botOpen ? "Close Ash help assistant" : "Open Ash help assistant"}
            aria-expanded={botOpen}
            className="relative flex h-12 w-12 items-center justify-center rounded-full bg-[var(--accent)] text-white opacity-45 md:opacity-100 backdrop-blur-xs shadow-lg hover:opacity-100 focus-visible:opacity-100 hover:bg-[var(--accent-hover)] hover:scale-105 hover:shadow-xl transition-all duration-200 cursor-pointer"
          >
            <HelpCircle className="w-6 h-6 shrink-0" strokeWidth={2.2} aria-hidden="true" />
            <span
              className="absolute top-0.5 right-0.5 h-2.5 w-2.5 rounded-full bg-emerald-300 ring-2 ring-white"
              aria-hidden="true"
            />
          </button>
        </div>

        <div className="flex group relative items-center">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-full mr-2.5 whitespace-nowrap rounded-full bg-gray-900/95 px-3 py-1 text-xs font-medium text-white shadow-md opacity-0 translate-x-1.5 transition-all duration-200 group-hover:opacity-100 group-hover:translate-x-0 group-focus-within:opacity-100 group-focus-within:translate-x-0"
          >
            WhatsApp
          </span>
          <WhatsAppChatButton
            iconOnly
            className="flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-white opacity-75 md:opacity-100 shadow-lg hover:opacity-100 focus-visible:opacity-100 hover:bg-[#1ebe5d] hover:scale-105 hover:shadow-xl transition-all duration-200 cursor-pointer"
          />
        </div>

        <div className="group relative flex items-center">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-full mr-2.5 whitespace-nowrap rounded-full bg-gray-900/95 px-3 py-1 text-xs font-medium text-white shadow-md opacity-0 translate-x-1.5 transition-all duration-200 group-hover:opacity-100 group-hover:translate-x-0 group-focus-within:opacity-100 group-focus-within:translate-x-0"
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
            className="flex h-12 w-12 items-center justify-center rounded-full bg-green-600 text-white opacity-45 md:opacity-100 backdrop-blur-xs shadow-lg hover:opacity-100 focus-visible:opacity-100 hover:bg-green-700 hover:scale-105 hover:shadow-xl transition-all duration-200 cursor-pointer"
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

      {/* Popup Dialog */}
      <dialog
        ref={dialogRef}
        aria-labelledby={`${id}-title`}
        onCancel={handleClose}
        onClose={handleClose}
        className="fixed inset-0 m-auto max-h-[90dvh] w-[92vw] max-w-md overflow-y-auto rounded-2xl bg-white p-0 text-gray-900 shadow-2xl backdrop:bg-black/60 backdrop:backdrop-blur-xs"
      >
        <div className="flex items-start justify-between gap-3 border-b border-gray-200 px-5 py-4">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-green-700">
              Ashmiti Enterprise
            </p>
            <p id={`${id}-title`} className="font-heading text-lg font-normal text-gray-900">
              {mode === "updates" ? "Latest Updates & Quick Info" : "Request Quick Information"}
            </p>
          </div>
          <button
            type="button"
            autoFocus
            onClick={handleClose}
            aria-label="Close popup"
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-gray-200 bg-gray-50 text-gray-600 hover:bg-gray-100 hover:text-gray-900 transition cursor-pointer"
          >
            ✕
          </button>
        </div>

        <div className="p-5 space-y-4">
          {/* Quick Mode Switcher */}
          <div className="grid grid-cols-2 gap-1.5 rounded-xl bg-gray-100 p-1 text-xs font-semibold">
            <button
              type="button"
              onClick={() => {
                setMode("info");
                setStatus("idle");
                setMessage("");
              }}
              className={`rounded-lg py-2 transition cursor-pointer ${
                mode === "info"
                  ? "bg-white text-green-700 shadow-xs"
                  : "text-gray-600 hover:text-gray-900"
              }`}
            >
              Just Information
            </button>
            <button
              type="button"
              onClick={() => {
                setMode("updates");
                setUpdatesOptIn(true);
                setStatus("idle");
                setMessage("");
              }}
              className={`rounded-lg py-2 transition cursor-pointer ${
                mode === "updates"
                  ? "bg-white text-green-700 shadow-xs"
                  : "text-gray-600 hover:text-gray-900"
              }`}
            >
              Update Emails
            </button>
          </div>

          <p className="text-xs text-gray-600 leading-relaxed">
            {mode === "updates"
              ? "Get notified about new printer models, cartridge availability, and seasonal offers. Occasional updates only — strictly no daily emails."
              : "Have a quick question about rentals, cartridges, or pricing? Leave your contact details and we'll share the info promptly."}
          </p>

          {message && (
            <div
              role="status"
              aria-live="polite"
              className={`rounded-xl border p-3.5 text-xs sm:text-sm ${
                status === "error"
                  ? "border-red-200 bg-red-50 text-red-800"
                  : "border-green-200 bg-green-50 text-green-900"
              }`}
            >
              {message}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-3.5">
            <input
              type="hidden"
              name="source"
              value={mode === "updates" ? "Latest Updates Popup" : "Quick Info Popup"}
            />
            <input
              type="hidden"
              name="_subject"
              value={
                mode === "updates"
                  ? "Website latest updates subscription (no daily emails)"
                  : "Website quick information request"
              }
            />
            <div hidden aria-hidden="true">
              <input name="_gotcha" tabIndex={-1} autoComplete="off" />
            </div>

            <fieldset
              disabled={status === "sending" || status === "success"}
              className="space-y-3.5 disabled:opacity-70"
            >
              <div>
                <label htmlFor={`${id}-email`} className="block text-xs font-semibold text-gray-700 mb-1">
                  Email address {mode === "updates" ? "*" : "(optional)"}
                </label>
                <input
                  id={`${id}-email`}
                  name="email"
                  type="email"
                  required={mode === "updates"}
                  maxLength={254}
                  autoComplete="email"
                  placeholder="name@company.com"
                  className={inputClass}
                />
              </div>

              {mode === "info" && (
                <>
                  <div>
                    <label htmlFor={`${id}-phone`} className="block text-xs font-semibold text-gray-700 mb-1">
                      Phone number *
                    </label>
                    <input
                      id={`${id}-phone`}
                      name="phone"
                      type="tel"
                      required
                      minLength={7}
                      maxLength={30}
                      autoComplete="tel"
                      placeholder="+91 98980 55058"
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label htmlFor={`${id}-info`} className="block text-xs font-semibold text-gray-700 mb-1">
                      What info do you need? <span className="font-normal text-gray-400">(optional)</span>
                    </label>
                    <input
                      id={`${id}-info`}
                      name="message"
                      maxLength={200}
                      placeholder="e.g. Printer rental rates, HP 12A cartridge price"
                      className={inputClass}
                    />
                  </div>
                </>
              )}

              <label className="flex items-start gap-2.5 text-xs text-gray-600 cursor-pointer">
                <input
                  type="checkbox"
                  checked={updatesOptIn}
                  onChange={(e) => setUpdatesOptIn(e.target.checked)}
                  className="mt-0.5 h-4 w-4 shrink-0 rounded border-gray-300 text-green-600 accent-green-600"
                />
                <span>
                  Send occasional latest updates by email <strong className="font-medium text-gray-700">(no daily emails)</strong>.
                </span>
              </label>

              <button
                type="submit"
                className="w-full rounded-xl bg-green-600 px-5 py-3 text-sm font-semibold text-white shadow-sm hover:bg-green-700 transition cursor-pointer disabled:opacity-60"
              >
                {status === "sending"
                  ? "Submitting…"
                  : status === "success"
                    ? "Done"
                    : mode === "updates"
                      ? "Subscribe to Occasional Updates"
                      : "Request Information"}
              </button>
            </fieldset>
          </form>

          <div className="pt-2 border-t border-gray-100 text-center text-xs text-gray-500">
            Need immediate help?{" "}
            <a href={business.ctaPhoneHref} className="font-semibold text-green-700 hover:underline">
              Call {business.ctaPhone}
            </a>
          </div>
        </div>
      </dialog>
    </>
  );
}
