"use client";

import { useEffect, useId, useRef, useState } from "react";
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

const REQUIREMENT_CHIPS = [
  "Cartridge refill",
  "New toner",
  "Printer rental",
  "Refurbished hardware",
  "Bulk order",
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
  const [productName, setProductName] = useState(defaultProduct);
  const [printerModels, setPrinterModels] = useState(defaultModel);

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
    data.set(
      "preferredCallbackTime",
      validDay
        ? `${validDay}${
            validSlot
              ? ` ${callbackSlots.find((s) => s.value === validSlot)?.label}`
              : " — time flexible"
          } (IST)`
        : "No preference"
    );
    pending.current = true;
    setStatus("sending");
    setMessage("");
    try {
      await submitEnquiry(business.formEndpoint, data);
      setStatus("success");
      setMessage(
        "Your enquiry has been received. Our Vadodara team will review your requirements and get in touch shortly."
      );
      form.reset();
      setDay("");
      setSlot("");
      setRequirement("");
      setSelectedService(defaultService);
      setRentalTenure("");
      setProductName(defaultProduct);
      setPrinterModels(defaultModel);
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
      action={business.formEndpoint}
      method="POST"
      onSubmit={handleSubmit}
      className="enquiry-form space-y-5"
    >
      <input type="hidden" name="source" value={source} />
      <input
        type="hidden"
        name="_subject"
        value={
          productName
            ? `Website enquiry: ${source} — ${productName}`
            : `Website enquiry: ${source}`
        }
      />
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
              ? "border-red-200 bg-red-50 text-red-800"
              : "border-green-200 bg-green-50 text-green-900"
          }`}
        >
          <p className="font-medium">{message}</p>
          {status === "success" && (
            <button
              type="button"
              className="mt-2 inline-flex text-xs font-semibold text-green-800 underline hover:text-green-900 cursor-pointer"
              onClick={() => {
                setStatus("idle");
                setMessage("");
                setSelectedService(defaultService);
                setRentalTenure("");
                setProductName(defaultProduct);
                setPrinterModels(defaultModel);
              }}
            >
              Send another enquiry
            </button>
          )}
        </div>
      )}

      <fieldset
        disabled={status === "sending" || status === "success"}
        className="space-y-5 disabled:opacity-70"
      >
        {/* Selected Product Highlight */}
        {(isProductForm || productName) && (
          <div className="rounded-xl border border-green-200 bg-green-50/70 p-4">
            <label
              htmlFor={`${id}-product`}
              className="block text-xs font-bold uppercase tracking-wider text-green-900 mb-1.5"
            >
              Selected Product
            </label>
            <input
              className={inputClass}
              id={`${id}-product`}
              name="productName"
              value={productName}
              onChange={(e) => setProductName(e.target.value)}
              maxLength={250}
              placeholder="Product or cartridge name"
            />
            <p className="mt-1.5 text-xs text-green-800">
              {defaultProduct
                ? "Pre-filled from your selected item — edit anytime if needed."
                : "Enter the product or cartridge you are enquiring about."}
            </p>
          </div>
        )}

        {/* Section 1: Contact Details */}
        <div className="rounded-xl border border-gray-200 bg-gray-50/60 p-4 sm:p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-gray-200 pb-2.5">
            <h3 className="text-xs font-bold uppercase tracking-wider text-gray-800">
              1. Contact Details
            </h3>
            <span className="text-[11px] text-gray-500">* Required</span>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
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
                placeholder="Your full name"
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
                placeholder="+91 98245 41183"
              />
            </div>
            <div>
              <label htmlFor={`${id}-email`} className={labelClass}>
                Email address *
              </label>
              <input
                className={inputClass}
                id={`${id}-email`}
                name="email"
                type="email"
                required
                maxLength={254}
                autoComplete="email"
                placeholder="name@company.com"
              />
            </div>
            <div>
              <label htmlFor={`${id}-company`} className={labelClass}>
                Company / Office name
              </label>
              <input
                className={inputClass}
                id={`${id}-company`}
                name="company"
                maxLength={180}
                autoComplete="organization"
                placeholder="Company or organisation"
              />
            </div>
          </div>
        </div>

        {/* Section 2: Service & Equipment */}
        <div className="rounded-xl border border-gray-200 bg-gray-50/60 p-4 sm:p-5 space-y-4">
          <div className="border-b border-gray-200 pb-2.5">
            <h3 className="text-xs font-bold uppercase tracking-wider text-gray-800">
              2. Service &amp; Equipment
            </h3>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label htmlFor={`${id}-service`} className={labelClass}>
                Service required *
              </label>
              <select
                className={inputClass}
                id={`${id}-service`}
                name="service"
                required
                value={selectedService}
                onChange={(e) => setSelectedService(e.target.value)}
              >
                <option value="">Choose a service</option>
                {SERVICE_OPTIONS.map((service) => (
                  <option key={service} value={service}>
                    {service}
                  </option>
                ))}
              </select>
            </div>

            <div>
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

            <div>
              <label htmlFor={`${id}-quantity`} className={labelClass}>
                Quantity / monthly volume
              </label>
              <input
                className={inputClass}
                id={`${id}-quantity`}
                name="quantity"
                maxLength={120}
                placeholder="e.g. 25 cartridges / month"
              />
            </div>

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
          </div>
        </div>

        {/* Section 3: Callback & Requirement (Optional) */}
        <div className="rounded-xl border border-gray-200 bg-gray-50/60 p-4 sm:p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-gray-200 pb-2.5">
            <h3 className="text-xs font-bold uppercase tracking-wider text-gray-800">
              3. Callback &amp; Notes
            </h3>
            <span className="text-[11px] text-gray-500">Optional</span>
          </div>

          <fieldset className="space-y-2.5">
            <legend className="text-xs font-semibold text-gray-700">
              Preferred callback time (IST)
            </legend>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor={`${id}-day`} className={labelClass}>
                  Day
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
            <p className="text-xs text-gray-500">
              Mon–Sat, 10 AM–6 PM IST (Sunday closed). Callback preferences are subject to confirmation.
            </p>
            {validDay && now && !callbackSlots.some((s) => callbackValid(validDay, s.value, now)) && (
              <p role="status" className="text-xs font-medium text-amber-800">
                No slots remain on this day. Choose another day or leave the time flexible.
              </p>
            )}
          </fieldset>

          <div>
            <label htmlFor={`${id}-message`} className={labelClass}>
              Requirement details
            </label>
            <div
              className="flex flex-wrap gap-1.5 mb-2.5"
              role="group"
              aria-label="Requirement suggestions"
            >
              {REQUIREMENT_CHIPS.map((chip) => (
                <button
                  type="button"
                  key={chip}
                  disabled={(requirement ? requirement.length + 2 : 0) + chip.length > 300}
                  className="rounded-full border border-gray-300 bg-white px-3 py-1 text-xs font-medium text-gray-700 hover:border-green-600 hover:bg-green-50 hover:text-green-800 transition disabled:opacity-45 cursor-pointer"
                  onClick={() =>
                    setRequirement((current) => (current ? `${current}; ${chip}` : chip))
                  }
                >
                  + {chip}
                </button>
              ))}
            </div>
            <textarea
              className={textareaClass}
              id={`${id}-message`}
              name="message"
              rows={3}
              maxLength={300}
              value={requirement}
              onChange={(e) => setRequirement(e.target.value)}
              aria-describedby={`${id}-helper ${id}-count`}
              placeholder="Share model, cartridge number, quantity, delivery area, or rental duration"
            />
            <div className="mt-1 flex flex-wrap justify-between gap-2 text-xs text-gray-500">
              <span id={`${id}-helper`}>Skip this if you&apos;d rather discuss on the call.</span>
              <span id={`${id}-count`}>{requirement.length}/300</span>
            </div>
          </div>
        </div>

        {/* Submit & Privacy Note */}
        <div className="space-y-3">
          <button
            type="submit"
            className="w-full rounded-xl bg-green-600 px-6 py-3.5 text-sm font-semibold text-white shadow-sm hover:bg-green-700 transition cursor-pointer disabled:opacity-60"
          >
            {status === "sending"
              ? "Sending enquiry…"
              : status === "success"
                ? "Enquiry received"
                : "Send Enquiry"}
          </button>
          <p className="text-xs text-gray-500 text-center">
            Sent securely via our enquiry service. Do not include passwords or payment details.
          </p>
        </div>
      </fieldset>

      {/* Quick Direct Contact Footer */}
      <div className="pt-3 border-t border-gray-200 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-xs sm:text-sm text-gray-600">
        <span>Prefer talking directly?</span>
        <a href={business.phoneHref} className="font-semibold text-green-700 hover:underline">
          Call {business.phone}
        </a>
        <span className="text-gray-300">|</span>
        <a href={`mailto:${business.email}`} className="font-semibold text-green-700 hover:underline">
          Email {business.email}
        </a>
      </div>
    </form>
  );
}
