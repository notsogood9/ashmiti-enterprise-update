"use client";

import { useEffect, useId, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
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

type FieldErrors = {
  name?: string;
  phone?: string;
  service?: string;
  email?: string;
};

const NAME_RE = /^[\p{L}][\p{L}\s.'-]{1,119}$/u;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateName(raw: string): string | undefined {
  const value = raw.trim();
  if (!value) return "Please enter your name.";
  if (value.length < 2) return "Name must be at least 2 characters.";
  if (value.length > 120) return "Name must be under 120 characters.";
  if (!NAME_RE.test(value)) return "Enter a valid name using letters only.";
  return undefined;
}

function validatePhone(raw: string): string | undefined {
  const trimmed = raw.trim();
  if (!trimmed) return "Please enter your phone number.";
  const cleaned = trimmed.replace(/[\s().-]/g, "");
  if (!/^\+?\d{10,15}$/.test(cleaned)) {
    return "Enter a valid 10-digit mobile or contact number.";
  }
  const digits = cleaned.startsWith("+") ? cleaned.slice(1) : cleaned;
  if (/^(\d)\1+$/.test(digits)) {
    return "Enter a valid phone number.";
  }
  // Check standard Indian 10-digit or +91/91 prefixed numbers
  if (digits.length === 10 && !/^[6-9]\d{9}$/.test(digits)) {
    return "Enter a valid 10-digit mobile number starting with 6–9.";
  }
  if (digits.startsWith("91") && digits.length === 12 && !/^91[6-9]\d{9}$/.test(digits)) {
    return "Enter a valid 10-digit mobile number after +91.";
  }
  return undefined;
}

function validateService(raw: string): string | undefined {
  if (!raw.trim()) return "Please select a service.";
  return undefined;
}

function validateEmail(raw: string, required: boolean): string | undefined {
  const value = raw.trim();
  if (!value) return required ? "Email is required for update notifications." : undefined;
  if (value.length > 254 || !EMAIL_RE.test(value)) return "Enter a valid email address.";
  return undefined;
}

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
  const initialService =
    isProductForm || SERVICE_OPTIONS.includes(defaultService) ? defaultService : "";

  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [message, setMessage] = useState("");
  const [now, setNow] = useState<Date | null>(null);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState(defaultPhone);
  const [selectedService, setSelectedService] = useState(initialService);
  const [email, setEmail] = useState("");
  const [day, setDay] = useState("");
  const [slot, setSlot] = useState("");
  const [requirement, setRequirement] = useState("");
  const [rentalTenure, setRentalTenure] = useState("");
  const [printerModels, setPrinterModels] = useState(defaultModel);
  const [updatesOptIn, setUpdatesOptIn] = useState(false);
  const [showMoreFields, setShowMoreFields] = useState(false);
  const [errors, setErrors] = useState<FieldErrors>({});

  const showSupply = [
    "Product Enquiry",
    "Bulk Cartridge Supply",
    "Refurbished Products",
    "IT Equipment",
  ].includes(selectedService);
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

  const baseInputClass =
    "w-full h-11 rounded-[9999px] border bg-white px-4 text-sm text-gray-900 placeholder:text-gray-400 transition focus:ring-2 focus:outline-none disabled:bg-gray-100 disabled:text-gray-500";
  const inputClass = `${baseInputClass} border-gray-300 focus:border-green-600 focus:ring-green-100`;
  const getInputClass = (hasError?: string) =>
    `${baseInputClass} ${
      hasError
        ? "border-red-500 focus:border-red-600 focus:ring-red-100"
        : "border-gray-300 focus:border-green-600 focus:ring-green-100"
    }`;
  const textareaClass =
    "w-full rounded-3xl border border-gray-300 bg-white px-4 py-3 text-sm text-gray-900 placeholder:text-gray-400 transition focus:border-green-600 focus:ring-2 focus:ring-green-100 focus:outline-none disabled:bg-gray-100";
  const labelClass = "block text-xs font-semibold text-gray-700 mb-1.5";

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending.current || status === "success") return;

    const nextErrors: FieldErrors = {
      name: validateName(name),
      phone: validatePhone(phone),
      service: hasPreselectedService ? undefined : validateService(selectedService),
      email: validateEmail(email, updatesOptIn),
    };

    if (nextErrors.name || nextErrors.phone || nextErrors.service || nextErrors.email) {
      setErrors(nextErrors);
      if (nextErrors.email) setShowMoreFields(true);
      setStatus("idle");
      setMessage("");
      return;
    }

    setErrors({});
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
      setName("");
      setPhone(defaultPhone);
      setEmail("");
      setDay("");
      setSlot("");
      setRequirement("");
      setSelectedService(initialService);
      setRentalTenure("");
      setPrinterModels(defaultModel);
      setUpdatesOptIn(false);
      setShowMoreFields(false);
      setErrors({});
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
      noValidate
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
          <p className="font-medium">
            {status === "error" && <strong>Error — </strong>}
            {message}
          </p>
          {status === "success" && (
            <button
              type="button"
              className="mt-2 inline-flex text-xs font-semibold text-green-800 underline hover:text-green-900 cursor-pointer"
              onClick={() => {
                setStatus("idle");
                setMessage("");
                setSelectedService(initialService);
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
        {/* Three Essential Required Fields */}
        <div className="grid gap-3.5 sm:grid-cols-2">
          <div>
            <label htmlFor={`${id}-name`} className={labelClass}>
              Full name <span className="text-red-600" aria-hidden="true">*</span>
            </label>
            <input
              className={getInputClass(errors.name)}
              id={`${id}-name`}
              name="name"
              required
              minLength={2}
              maxLength={120}
              autoComplete="name"
              placeholder="Your name"
              value={name}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? `${id}-name-error` : undefined}
              onChange={(e) => {
                const next = e.target.value;
                setName(next);
                if (errors.name) setErrors((prev) => ({ ...prev, name: validateName(next) }));
              }}
              onBlur={() => setErrors((prev) => ({ ...prev, name: validateName(name) }))}
            />
            {errors.name && (
              <p id={`${id}-name-error`} role="alert" className="mt-1 text-xs text-red-600">
                {errors.name}
              </p>
            )}
          </div>

          <div>
            <label htmlFor={`${id}-phone`} className={labelClass}>
              Phone number <span className="text-red-600" aria-hidden="true">*</span>
            </label>
            <input
              className={getInputClass(errors.phone)}
              id={`${id}-phone`}
              name="phone"
              type="tel"
              required
              minLength={10}
              maxLength={30}
              autoComplete="tel"
              inputMode="tel"
              placeholder={business.ctaPhone}
              value={phone}
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={errors.phone ? `${id}-phone-error` : undefined}
              onChange={(e) => {
                const next = e.target.value;
                setPhone(next);
                if (errors.phone) setErrors((prev) => ({ ...prev, phone: validatePhone(next) }));
              }}
              onBlur={() => setErrors((prev) => ({ ...prev, phone: validatePhone(phone) }))}
            />
            {errors.phone && (
              <p id={`${id}-phone-error`} role="alert" className="mt-1 text-xs text-red-600">
                {errors.phone}
              </p>
            )}
          </div>

          {!hasPreselectedService && (
            <div className="sm:col-span-2">
              <label htmlFor={`${id}-service`} className={labelClass}>
                Service needed <span className="text-red-600" aria-hidden="true">*</span>
              </label>
              <select
                className={getInputClass(errors.service)}
                id={`${id}-service`}
                name="service"
                required
                value={selectedService}
                aria-invalid={Boolean(errors.service)}
                aria-describedby={errors.service ? `${id}-service-error` : undefined}
                onChange={(e) => {
                  const next = e.target.value;
                  setSelectedService(next);
                  if (errors.service) {
                    setErrors((prev) => ({ ...prev, service: validateService(next) }));
                  }
                }}
                onBlur={() =>
                  setErrors((prev) => ({ ...prev, service: validateService(selectedService) }))
                }
              >
                <option value="">Select a service</option>
                {SERVICE_OPTIONS.map((service) => (
                  <option key={service} value={service}>
                    {service}
                  </option>
                ))}
              </select>
              {errors.service && (
                <p id={`${id}-service-error`} role="alert" className="mt-1 text-xs text-red-600">
                  {errors.service}
                </p>
              )}
            </div>
          )}
        </div>

        {/* Click-to-show Additional Details */}
        <div className="rounded-xl border border-gray-200 bg-gray-50/70">
          <button
            type="button"
            aria-expanded={showMoreFields}
            aria-controls={`${id}-more-fields`}
            onClick={() => setShowMoreFields((prev) => !prev)}
            className="flex w-full items-center justify-between gap-2 px-4 py-3 text-left text-xs font-semibold text-gray-700 hover:text-green-700 transition-colors cursor-pointer"
          >
            <span>
              {showMoreFields
                ? "Hide additional details"
                : "Add company, equipment, location or callback details"}
            </span>
            <ChevronDown
              className={`h-4 w-4 shrink-0 text-gray-500 transition-transform duration-200 ${
                showMoreFields ? "rotate-180" : ""
              }`}
              aria-hidden="true"
            />
          </button>

          {showMoreFields && (
            <div
              id={`${id}-more-fields`}
              className="space-y-4 border-t border-gray-200 px-4 py-4"
            >
              <div className="grid gap-3.5 sm:grid-cols-2">
                <label className={labelClass}>
                  Company / Office name
                  <input
                    className={inputClass}
                    name="company"
                    maxLength={180}
                    autoComplete="organization"
                    placeholder="Company or organisation"
                  />
                </label>

                <div>
                  <label htmlFor={`${id}-email`} className={labelClass}>
                    Email
                  </label>
                  <input
                    className={getInputClass(errors.email)}
                    id={`${id}-email`}
                    name="email"
                    required={updatesOptIn}
                    type="email"
                    maxLength={254}
                    autoComplete="email"
                    placeholder="name@company.com"
                    value={email}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? `${id}-email-error` : undefined}
                    onChange={(e) => {
                      const next = e.target.value;
                      setEmail(next);
                      if (errors.email) {
                        setErrors((prev) => ({
                          ...prev,
                          email: validateEmail(next, updatesOptIn),
                        }));
                      }
                    }}
                    onBlur={() =>
                      setErrors((prev) => ({
                        ...prev,
                        email: validateEmail(email, updatesOptIn),
                      }))
                    }
                  />
                  {errors.email && (
                    <p id={`${id}-email-error`} role="alert" className="mt-1 text-xs text-red-600">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              {showSupply && <SupplyFields inputClass={inputClass} labelClass={labelClass} />}

              <div className="grid gap-3.5 sm:grid-cols-2">
                {!showSupply && (
                  <label className={labelClass}>
                    Quantity
                    <input
                      name="quantity"
                      type="number"
                      min={1}
                      max={2147483647}
                      step={1}
                      inputMode="numeric"
                      className={inputClass}
                      placeholder="Number of units"
                    />
                  </label>
                )}

                {!defaultModel && (
                  <div className={showSupply ? "sm:col-span-2" : ""}>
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

              <div>
                <label htmlFor={`${id}-message`} className={labelClass}>
                  Quick note
                </label>
                <textarea
                  className={textareaClass}
                  id={`${id}-message`}
                  name="message"
                  rows={2}
                  maxLength={300}
                  value={requirement}
                  onChange={(e) => setRequirement(e.target.value)}
                  placeholder="Quantity, printer model, or delivery area"
                />
              </div>

              <LocationFields inputClass={inputClass} labelClass={labelClass} />

              <label className="flex items-start gap-2.5 text-xs text-gray-600 cursor-pointer min-w-0">
                <input
                  type="checkbox"
                  checked={updatesOptIn}
                  onChange={(e) => {
                    const checked = e.target.checked;
                    setUpdatesOptIn(checked);
                    if (!checked && errors.email) {
                      setErrors((prev) => ({
                        ...prev,
                        email: validateEmail(email, false),
                      }));
                    }
                  }}
                  className="mt-0.5 h-4 w-4 shrink-0 rounded border-gray-300 text-green-600 accent-green-600"
                />
                <span className="min-w-0 flex-1 leading-relaxed">
                  Send me occasional product &amp; offer updates by email{" "}
                  <strong className="font-medium text-gray-700">(no daily emails)</strong>.
                </span>
              </label>
            </div>
          )}
        </div>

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
