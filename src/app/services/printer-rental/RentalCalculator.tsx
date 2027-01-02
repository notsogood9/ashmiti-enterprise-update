"use client";

import { useState } from "react";

const fields = [
  ["Base rent per month (₹)", "1500"],
  ["Pages per month", "3000"],
  ["Pages included in rent", "1000"],
  ["Each extra page (₹)", "0.50"],
] as const;

const currency = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR" });

export default function RentalCalculator() {
  const [values, setValues] = useState(["", "", "", ""]);
  const [rent, pages, included, rate] = values.map(Number);
  const valid = values.every((value, index) =>
    (index === 1 || index === 2 ? /^\d{1,8}$/ : /^\d{1,8}(\.\d{1,2})?$/).test(value)
  );
  const extra = Math.max(0, pages - included);
  const total = rent + extra * rate;

  return (
    <section id="rental-calculator" aria-labelledby="estimate-title" className="mx-auto max-w-7xl scroll-mt-24 px-5 py-10">
      <div className="rounded-2xl border border-gray-200 p-5 sm:p-8">
        <h2 id="estimate-title" className="text-2xl font-semibold">Printer rental cost calculator</h2>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed">
          Enter the figures from your quote for one printer and one page rate. Use zero if no pages are included.
          The estimate excludes GST, paper and any separately billed toner, delivery or maintenance.
        </p>
        <div className="my-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {fields.map(([label, example], index) => (
            <label key={label} className="text-sm font-medium">
              {label}
              <input inputMode={index === 1 || index === 2 ? "numeric" : "decimal"}
                className="mt-2 block w-full rounded-[9999px] border border-gray-400 bg-white px-4 py-3 text-base text-gray-950"
                value={values[index]} placeholder={`e.g. ${example}`} maxLength={11}
                onChange={e => setValues(values.map((v, i) => i === index ? e.target.value.trim() : v))} />
            </label>
          ))}
        </div>
        <output className="block rounded-xl bg-emerald-950 p-4 text-white" aria-live="polite">
          {valid ? (
            <>
              <strong className="block text-xl">{currency.format(total)} per month before GST</strong>
              {extra} extra pages at {currency.format(rate)} each
              {pages > 0 && ` · Average cost ${currency.format(total / pages)} per printed page`}
            </>
          ) : "Enter all four amounts without commas. Use whole page counts and up to two decimal places for prices."}
        </output>
        <p className="mt-4 text-sm">For example, 3,000 pages with 1,000 included leaves 2,000 billable pages. At ₹0.50 each plus ₹1,500 rent, that totals ₹2,500 before GST. This example is illustrative.</p>
      </div>
    </section>
  );
}
