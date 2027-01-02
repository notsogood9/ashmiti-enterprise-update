"use client";

import Link from "next/link";
import { useState } from "react";
import { whatsappHref } from "@/lib/business";

// Enquiry destinations only. Do not add unconfirmed coverage to LocalBusiness.
// https://locationpincode.com/state/gujarat/vadodara/
// 391346 appears on older Petrochemicals addresses. Confirm before dispatch.
const areas = [
  ["390001", "Mandvi / Khanderao Market", ["Laptop repair", "Computer sales"]],
  ["390002", "Fatehgunj", ["Computer repair", "Laptop repair"]],
  ["390003", "Gorwa / Chemical Industries", ["Computer repair", "Printer repair"]],
  ["390004", "Pratapnagar / Danteshwar", ["Laptop repair", "Printer repair"]],
  ["390006", "Fatepura", ["Computer sales", "Toner refilling"]],
  ["390007", "Jetalpur / Alkapuri / Race Course", ["Computer repair", "Computer sales"]],
  ["390008", "Fatehgunj NDC", ["Computer repair", "Laptop repair"]],
  ["390010", "Makarpura GIDC / Vadsar", ["Computer repair", "Printer AMC"]],
  ["390011", "Manjalpur", ["Computer sales", "Printer repair"]],
  ["390012", "Atladara / Tandalja", ["Computer sales", "Computer repair"]],
  ["390013", "Maneja", ["Computer sales", "Laptop repair"]],
  ["390014", "Makarpura / Jambua", ["Toner refilling", "Printer repair"]],
  ["390016", "Gorwa Industrial Estate", ["Toner refilling", "Printer AMC"]],
  ["390017", "Wadi / S. N. Road", ["Computer sales", "Computer repair"]],
  ["390018", "Karelibaug", ["Computer repair", "Computer sales"]],
  ["390019", "Ajwa Road / Ankhol", ["Computer sales", "Computer repair"]],
  ["390020", "Akota / Sayajigunj", ["Computer repair", "Toner refilling"]],
  ["390021", "TB Sanatorium", ["Computer repair", "Printer repair"]],
  ["390022", "Harni / Vadodara Airport", ["Computer repair", "Toner refilling"]],
  ["390023", "Subhanpura", ["Computer repair", "Laptop repair"]],
  ["390024", "Chhani Road", ["Laptop repair", "Computer repair"]],
  ["391101", "Sevasi / Gotri", ["Laptop repair", "Printer repair"]],
  ["391243", "Por / Itola", ["Toner refilling", "Computer sales"]],
  ["391310", "Bajwa / Karodia", ["Computer sales", "Computer repair"]],
  ["391340", "Nandesari Industrial Estate", ["Computer repair", "Printer AMC"]],
  ["391345", "Petrochemical Township", ["Computer repair", "Printer AMC"]],
  ["391346", "Petrochemicals (confirm current PIN)", ["Toner refilling", "Printer AMC"]],
  ["391350", "Ranoli / Dhanora", ["Toner refilling", "Computer repair"]],
  ["391410", "Bhayli / Bill", ["Printer repair", "Computer repair"]],
  ["391440", "Padra / Chansad", ["Computer sales", "Printer repair"]],
  ["391740", "Chhani / Dashrath", ["Computer repair", "Computer sales"]],
  ["391760", "Waghodia (Vaghodia)", ["Computer repair", "Computer sales"]],
  ["391770", "Savli", ["Computer repair", "Printer AMC"]],
  ["391775", "Tundav / Anjesar", ["Printer AMC", "Toner refilling"]],
  ["391776", "Manjusar GIDC", ["Computer repair", "Toner refilling"]],
] as const;

// Suggested enquiry topics only. The team confirms availability for each address.
const servicePaths = {
  "Computer repair": "/services/printer-it-equipment#computer-repair",
  "Computer sales": "/services/printer-it-equipment#computer-sales",
  "Laptop repair": "/services/printer-it-equipment#laptop-repair",
  "Printer repair": "/services/printer-repair#printer-repair",
  "Toner refilling": "/services/remanufactured-cartridge#toner-refilling",
  "Printer AMC": "/services/printer-amc#printer-amc",
} as const;

const normalize = (s: string) => s.toLowerCase().replace(/[\s.-]/g, "");

export default function AreaFinder() {
  const [query, setQuery] = useState("");
  const term = normalize(query);
  const matches = areas.filter(([pin, name]) => pin.includes(term) || normalize(name).includes(term));

  return (
    <section id="service-areas" aria-labelledby="area-title" className="mx-auto max-w-7xl scroll-mt-24 px-5 pb-8 sm:px-6 lg:px-8">
      <div className="rounded-2xl border border-gray-200 p-4 sm:p-6">
        <h2 id="area-title" className="font-heading text-gray-950">Printer and computer services by area</h2>
        <p className="mt-2 max-w-3xl text-sm text-gray-600">
          Ask about computer supply and repairs, printer rental, AMC or toner cartridge delivery.
          Our Jetalpur team will confirm availability and any travel charges for your address.
        </p>
        <label htmlFor="area-search" className="mt-4 block text-sm font-semibold">Vadodara locality or PIN code</label>
        <input id="area-search" type="search" placeholder="Try Gotri or 391101" value={query}
          onChange={event => setQuery(event.target.value)}
          className="search-pill-box mt-2 w-full max-w-md rounded-[9999px] border border-gray-300/80 bg-transparent px-5 py-3 text-base text-gray-950 shadow-[0_2px_10px_-3px_rgba(15,23,42,0.12)] transition focus:border-emerald-600/70 focus:ring-2 focus:ring-emerald-600/15 focus:outline-none" />
        <p role="status" className="my-3 text-sm">
          {matches.length ? `${matches.length} matching PIN ${matches.length === 1 ? "code" : "codes"}. Choose a service for details or use WhatsApp to check availability.` : "No match. Send your full address using the enquiry form below."}
        </p>
        {matches.length > 0 && (
          <ul aria-label="Vadodara PIN codes" className="grid max-h-96 gap-3 overflow-y-auto sm:grid-cols-2 lg:grid-cols-3">
            {matches.map(([pin, name, topics]) => (
              <li key={pin} className="flex flex-col rounded-xl border border-gray-200 px-3 py-2">
                <h3 className="text-sm font-semibold">
                  <span className="mr-2 text-emerald-800">{pin}</span>{name}
                </h3>
                <div className="flex flex-wrap gap-x-4 text-sm">
                  {topics.map(topic => (
                    <Link key={topic} href={servicePaths[topic]} prefetch={false}
                      aria-label={`${topic} enquiries for ${name}, PIN ${pin}`}
                      className="inline-flex min-h-11 items-center underline underline-offset-4">
                      {topic}
                    </Link>
                  ))}
                </div>
                <a href={whatsappHref(`Hello Ashmiti Enterprise, could you confirm service availability for ${name}, PIN ${pin}?`)}
                  target="_blank" rel="noopener noreferrer"
                  aria-label={`Check availability on WhatsApp for ${name}, PIN ${pin}`}
                  className="mt-auto inline-flex min-h-11 items-center text-sm font-semibold text-emerald-800">
                  Check availability on WhatsApp
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
