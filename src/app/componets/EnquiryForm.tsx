"use client";

import { useEffect, useId, useRef, useState } from "react";
import { LocationFields, SupplyFields } from "./EnquiryFields";
import { business } from "@/lib/business";
import { submitEnquiry } from "@/lib/submit-enquiry";
import { callbackDays, callbackSlots, callbackValid } from "@/lib/callback";

export type EnquiryFormProps = {
  source?: string;
  defaultService?: string;
  defaultPhone?: string;
  defaultProduct?: string;
  defaultModel?: string;
  isProductForm?: boolean;
};

const SERVICE_OPTIONS = [
  "Consultation",
  "Service",
  "Product Enquiry",
  "Cartridge Refilling / Exchange",
  "Bulk Cartridge Supply",
  "Printer Rental",
  "Printer AMC / Repair",
  "Refurbished Products",
  "IT Equipment",
  "Other",
];

export default function EnquiryForm({
  source = "Contact",
  defaultService = "",
  defaultPhone = "",
  defaultProduct = "",
  defaultModel = "",
  isProductForm = false,
}: EnquiryFormProps) {
  const id = useId();
  const pending = useRef(false);
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [message, setMessage] = useState("");
  const [now, setNow] = useState<Date | null>(null);
  const [day, setDay] = useState("");
  const [slot, setSlot] = useState("");
  const [requirement, setRequirement] = useState("");
  const [selectedService, setSelectedService] = useState(defaultService);
  const [rentalTenure, setRentalTenure] = useState("");
  const [printerModels, setPrinterModels] = useState(defaultModel);
  const [updatesOptIn, setUpdatesOptIn] = useState(false);

  const showSupply = ["Product Enquiry", "Bulk Cartridge Supply", "Refurbished Products", "IT Equipment"].includes(selectedService);
  const hasPreselectedProduct = Boolean(defaultProduct);
  const hasPreselectedService = Boolean(defaultService && isProductForm);

  useEffect(() => {
    const refresh = () => setNow(new Date());
    refresh();
    const timer = setInterval(refresh, 30000);
    return () => clearInterval(timer);
  }, []);

  const days = now ? callbackDays(now) : [];
  const validDay = days.some((d) => d.value === day) ? day : "";
  const validSlot = now && callbackValid(validDay, slot, now) ? slot : "";

  const inputClass =
    "w-full h-11 rounded-lg border border-gray-300 bg-white px-3.5 text-sm text-gray-900 placeholder:text-gray-400 transition focus:border-green-600 focus:ring-2 focus:ring-green-100 focus:outline-none disabled:bg-gray-100 disabled:text-gray-500";
  const textareaClass =
    "w-full rounded-lg border border-gray-300 bg-white px-3.5 py-2.5 text-sm text-gray-900 placeholder:text-gray-400 transition focus:border-green-600 focus:ring-2 focus:ring-green-100 focus:outline-none disabled:bg-gray-100";
  const labelClass = "block text-xs font-semibold text-gray-700 mb-1.5";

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
    if (slot && !callbackValid(day, slot)) {
      setStatus("error");
      setMessage(
        "That callback slot has passed. Please select another slot or clear the callback preference."
      );
      setSlot("");
      setNow(new Date());
      return;
    }
    if (validDay) {
      data.set(
        "preferredCallbackTime",
        `${validDay}${
          validSlot
            ? ` ${callbackSlots.find((s) => s.value === validSlot)?.label}`
            : " — time flexible"
        } (IST)`
      );
    }
    if (updatesOptIn) {
      data.set("updateEmails", "Yes — occasional updates only (no daily emails)");
    }
    pending.current = true;
    setStatus("sending");
    setMessage("");
    try {
      await submitEnquiry(data);
      setStatus("success");
      setMessage(
        "Thank you! Your enquiry has been received. Our Vadodara team will get in touch shortly."
      );
      form.reset();
      setDay("");
      setSlot("");
      setRequirement("");
      setSelectedService(defaultService);
      setRentalTenure("");
      setPrinterModels(defaultModel);
      setUpdatesOptIn(false);
      window.dispatchEvent(new CustomEvent("ashmiti:enquiry-success", { detail: { source } }));
    } catch (error) {
      setStatus("error");
      setMessage(
        error instanceof Error && error.name !== "TimeoutError" && error.name !== "TypeError"
          ? error.message
          : "We could not confirm delivery. Your details are still here. Please call or email us before submitting again."
      );
    } finally {
      pending.current = false;
    }
  }

  return (
    <form
      action="/api/enquiry"
      method="POST"
      onSubmit={handleSubmit}
      className="enquiry-form space-y-4"
    >
      <input type="hidden" name="source" value={source} />
      {(hasPreselectedProduct || defaultModel) && (
        <div className="rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-green-950">
          <p className="text-xs font-semibold uppercase tracking-wide text-green-700">Selected item</p>
          <p className="break-words font-semibold">{defaultProduct || selectedService}</p>
          {defaultModel && <p className="mt-1 break-words text-xs">{defaultModel}</p>}
        </div>
      )}
      {hasPreselectedProduct && (
        <input type="hidden" name="productName" value={defaultProduct} />
      )}
      {hasPreselectedService && (
        <input type="hidden" name="service" value={selectedService} />
      )}
      {defaultModel && (
        <input type="hidden" name="preselectedModel" value={defaultModel} />
      )}
      <div hidden aria-hidden="true">
        <label>
          Leave empty
          <input name="_gotcha" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      {/* Status Alert Banner */}
      {message && (
        <div
          role="status"
          aria-live="polite"
          className={`rounded-xl border p-4 text-sm ${
            status === "error"
              ? "border-blue-200 bg-blue-50 text-blue-800"
              : "border-green-200 bg-green-50 text-green-900"
          }`}
        >
          <p className="font-medium">{status === "error" && <strong>Error — </strong>}{message}</p>
          {status === "success" && (
            <button
              type="button"
              className="mt-2 inline-flex text-xs font-semibold text-green-800 underline hover:text-green-900 cursor-pointer"
              onClick={() => {
                setStatus("idle");
                setMessage("");
                setSelectedService(defaultService);
                setRentalTenure("");
                setPrinterModels(defaultModel);
              }}
            >
              Send another enquiry
            </button>
          )}
        </div>
      )}

      <fieldset
        key={status === "success" ? "sent" : "entry"}
        disabled={status === "sending" || status === "success"}
        className="space-y-4 disabled:opacity-70"
      >
        {/* Fast Essential Fields */}
        <div className="grid gap-3.5 sm:grid-cols-2">
          <div>
            <label htmlFor={`${id}-name`} className={labelClass}>
              Full name *
            </label>
            <input
              className={inputClass}
              id={`${id}-name`}
              name="name"
              required
              maxLength={120}
              autoComplete="name"
              placeholder="Your name"
            />
          </div>
          <div>
            <label htmlFor={`${id}-phone`} className={labelClass}>
              Phone number *
            </label>
            <input
              className={inputClass}
              id={`${id}-phone`}
              name="phone"
              type="tel"
              required
              minLength={7}
              maxLength={30}
              autoComplete="tel"
              defaultValue={defaultPhone}
              placeholder="+91 98980 55058"
            />
          </div>
          <label className={labelClass}>Company / Office name (optional)
            <input className={inputClass} name="company" maxLength={180} autoComplete="organization" placeholder="Company or organisation" />
          </label>
          <div>
            <label htmlFor={`${id}-email`} className={labelClass}>
              Email <span className="font-normal text-gray-600">(optional)</span>
            </label>
            <input
              className={inputClass}
              id={`${id}-email`}
              name="email"
              required={updatesOptIn}
              type="email"
              maxLength={254}
              autoComplete="email"
              placeholder="name@company.com"
            />
          </div>

          {!hasPreselectedService && (
            <div>
              <label htmlFor={`${id}-service`} className={labelClass}>
                Service needed
              </label>
              <select
                className={inputClass}
                id={`${id}-service`}
                name="service"
                value={selectedService}
                onChange={(e) => setSelectedService(e.target.value)}
              >
                <option value="">Choose a service (optional)</option>
                {SERVICE_OPTIONS.map((service) => (
                  <option key={service} value={service}>
                    {service}
                  </option>
                ))}
              </select>
            </div>
          )}
        </div>

        {showSupply && <SupplyFields inputClass={inputClass} labelClass={labelClass} />}
        <LocationFields inputClass={inputClass} labelClass={labelClass} />
        {/* Quick Requirement Note */}
        <div>
          <label htmlFor={`${id}-message`} className={labelClass}>
            Quick note <span className="font-normal text-gray-600">(optional)</span>
          </label>
          <textarea
            className={textareaClass}
            id={`${id}-message`}
            name="message"
            rows={2}
            maxLength={300}
            value={requirement}
            onChange={(e) => setRequirement(e.target.value)}
            placeholder="Quantity, printer model, or delivery area — or skip and discuss on call"
          />
        </div>

        {/* Collapsible Extra Details (for users who want to share more) */}
        <details className="rounded-xl border border-gray-200 bg-gray-50/70 px-4 py-3 text-sm">
          <summary className="cursor-pointer select-none text-xs font-semibold text-gray-700 hover:text-green-700">
            + Equipment, rental and callback details
          </summary>
          <div className="mt-3.5 grid gap-3.5 sm:grid-cols-2">
            {!showSupply && (
              <label className={labelClass}>Quantity (optional)
                <input name="quantity" type="number" min={1} max={2147483647} step={1} inputMode="numeric" className={inputClass} />
              </label>
            )}
            {!defaultModel && (
              <div className="sm:col-span-2">
                <label htmlFor={`${id}-models`} className={labelClass}>
                  Printer / equipment model
                </label>
                <input
                  className={inputClass}
                  id={`${id}-models`}
                  name="printerModels"
                  maxLength={250}
                  value={printerModels}
                  onChange={(e) => setPrinterModels(e.target.value)}
                  placeholder="e.g. HP 1020 / 12A cartridge"
                />
              </div>
            )}
            {selectedService === "Printer Rental" && (
              <div className="sm:col-span-2">
                <label htmlFor={`${id}-tenure`} className={labelClass}>
                  Preferred rental tenure
                </label>
                <select
                  className={inputClass}
                  id={`${id}-tenure`}
                  name="rentalTenure"
                  value={rentalTenure}
                  onChange={(e) => setRentalTenure(e.target.value)}
                >
                  <option value="">Select preferred rental tenure</option>
                  <option value="1-3 months">1–3 months</option>
                  <option value="3-6 months">3–6 months</option>
                  <option value="6-12 months">6–12 months</option>
                  <option value="1 year">1 year</option>
                  <option value="2 years">2 years</option>
                  <option value="3+ years">3+ years</option>
                  <option value="Flexible / Need advice">Flexible / Need advice</option>
                </select>
              </div>
            )}
            <div>
              <label htmlFor={`${id}-day`} className={labelClass}>
                Callback day (IST)
              </label>
              <select
                id={`${id}-day`}
                name="callbackDay"
                className={inputClass}
                value={validDay}
                onChange={(e) => {
                  setDay(e.target.value);
                  setSlot("");
                  setNow(new Date());
                }}
              >
                <option value="">No preference</option>
                {days.map((d) => (
                  <option key={d.value} value={d.value}>
                    {d.label}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor={`${id}-slot`} className={labelClass}>
                Time slot
              </label>
              <select
                id={`${id}-slot`}
                name="callbackSlot"
                className={inputClass}
                value={validSlot}
                disabled={!validDay}
                onChange={(e) => setSlot(e.target.value)}
              >
                <option value="">Any available time</option>
                {callbackSlots.map((s) => (
                  <option
                    key={s.value}
                    value={s.value}
                    disabled={!now || !callbackValid(validDay, s.value, now)}
                  >
                    {s.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </details>

        {/* Occasional Updates Opt-in */}
        <label className="flex items-start gap-2.5 text-xs text-gray-600 cursor-pointer min-w-0">
          <input
            type="checkbox"
            checked={updatesOptIn}
            onChange={(e) => setUpdatesOptIn(e.target.checked)}
            className="mt-0.5 h-4 w-4 shrink-0 rounded border-gray-300 text-green-600 accent-green-600"
          />
          <span className="min-w-0 flex-1 leading-relaxed">
            Send me occasional product &amp; offer updates by email <strong className="font-medium text-gray-700">(no daily emails)</strong>.
          </span>
        </label>

        {/* Submit */}
        <div className="space-y-2">
          <button
            type="submit"
            className="w-full rounded-xl bg-green-600 px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-green-700 transition cursor-pointer disabled:opacity-60"
          >
            {status === "sending"
              ? "Sending…"
              : status === "success"
                ? "Enquiry received"
                : "Get Quick Response"}
          </button>
          <p className="text-[11px] text-gray-500 text-center">
            Takes under 20 seconds · No spam, no daily emails.
          </p>
        </div>
      </fieldset>

      {/* Quick Direct Contact Footer */}
      <div className="pt-3 border-t border-gray-200 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-xs sm:text-sm text-gray-600">
        <span>Prefer talking directly?</span>
        <a href={business.ctaPhoneHref} className="font-semibold text-green-700 hover:underline">
          Call {business.ctaPhone}
        </a>
        <span className="text-gray-300">|</span>
        <a href={`mailto:${business.email}`} className="font-semibold text-green-700 hover:underline">
          Email {business.email}
        </a>
      </div>
    </form>
  );
}
