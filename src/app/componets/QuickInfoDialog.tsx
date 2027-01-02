"use client";

import { useEffect, useId, useRef, useState } from "react";
import { business } from "@/lib/business";
import { submitEnquiry } from "@/lib/submit-enquiry";

export default function QuickInfoDialog({ mode, setMode, handleClose }: {
  mode: "info" | "updates";
  setMode: (value: "info" | "updates") => void;
  handleClose: () => void;
}) {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [message, setMessage] = useState("");
  const [updatesOptIn, setUpdatesOptIn] = useState(mode === "updates");
  const dialogRef = useRef<HTMLDialogElement>(null);
  const pending = useRef(false);
  const id = useId();

  useEffect(() => {
    dialogRef.current?.showModal();
  }, []);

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
      await submitEnquiry(data);
      setStatus("success");
      setMessage(
        mode === "updates"
          ? "Thanks! We've saved your request for occasional updates."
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
    "w-full h-11 rounded-[9999px] border border-gray-300 bg-white px-4 text-sm text-gray-900 placeholder:text-gray-400 transition focus:border-green-600 focus:ring-2 focus:ring-green-100 focus:outline-none disabled:bg-gray-100";

  return (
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
                setUpdatesOptIn(false);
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
                  ? "border-blue-200 bg-blue-50 text-blue-800"
                  : "border-green-200 bg-green-50 text-green-900"
              }`}
            >
              {message}
            </div>
          )}

          <form action="/api/enquiry" method="post" onSubmit={handleSubmit} className="space-y-3.5">
            <input
              type="hidden"
              name="source"
              value={mode === "updates" ? "Latest Updates Popup" : "Quick Info Popup"}
            />
            <div hidden aria-hidden="true">
              <input name="_gotcha" tabIndex={-1} autoComplete="off" />
            </div>

            <fieldset
              disabled={status === "sending" || status === "success"}
              className="space-y-3.5 disabled:opacity-70"
            >
              {mode === "info" && (
                <label className="block text-xs font-semibold text-gray-700">Full name *
                  <input name="name" className={inputClass} required autoComplete="name" maxLength={120} />
                </label>
              )}
              <div>
                <label htmlFor={`${id}-email`} className="block text-xs font-semibold text-gray-700 mb-1">
                  Email address {updatesOptIn ? "*" : "(optional)"}
                </label>
                <input
                  id={`${id}-email`}
                  name="email"
                  type="email"
                  required={mode === "updates" || updatesOptIn}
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
                      placeholder={business.ctaPhone}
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
                  required={mode === "updates"}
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
                className="w-full rounded-xl bg-green-800 px-5 py-3 text-sm font-semibold text-white shadow-sm hover:bg-green-700 transition cursor-pointer disabled:opacity-60"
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
  );
}
