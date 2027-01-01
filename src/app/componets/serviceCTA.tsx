"use client";

import React, { useState } from 'react';
import BecomeClientModal from '@/app/componets/becomeClientModal';
import { business } from '@/lib/business';

export default function ServiceCTA() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <section aria-label="Request a quotation" className="bg-gray-50 px-4 pb-10">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-5 rounded-2xl service-band p-6 text-white sm:p-8">
        <div>
          <h2 className="text-2xl font-semibold text-white">Need a quote?</h2>
          <p className="mt-2 text-sm text-white">Share your model, quantity and PIN code for pricing and availability.</p>
        </div>
        <div className="flex w-full flex-wrap gap-3 sm:w-auto">
          <a href="/contact#contact-details"
            onClick={event => {
              if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
              event.preventDefault();
              setModalOpen(true);
            }}
            className="inline-flex min-h-12 flex-1 items-center justify-center whitespace-nowrap rounded-lg bg-white px-5 font-semibold text-emerald-800 hover:underline">
            Request a quote
          </a>
          <a href={business.ctaPhoneHref} className="inline-flex min-h-12 flex-1 items-center justify-center whitespace-nowrap rounded-lg border border-white/70 px-5 font-semibold text-white hover:underline">
            Call now
          </a>
        </div>
      </div>
      <BecomeClientModal open={modalOpen} onClose={() => setModalOpen(false)} defaultType="Product Enquiry" title="Request a quote" />
    </section>
  );
}
