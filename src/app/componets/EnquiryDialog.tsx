"use client";

import { useEffect, useId, useRef } from "react";
import EnquiryForm from "./EnquiryForm";

export default function EnquiryDialog({
  open,
  onClose,
  title,
  defaultService = "",
  defaultPhone = "",
  defaultProduct = "",
  defaultModel = "",
  isProductForm = false,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  defaultService?: string;
  defaultPhone?: string;
  defaultProduct?: string;
  defaultModel?: string;
  isProductForm?: boolean;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const id = useId();

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      aria-labelledby={id}
      onCancel={onClose}
      onClose={onClose}
      className="fixed inset-0 m-auto max-h-[90dvh] w-[94vw] max-w-xl overflow-y-auto overflow-x-hidden rounded-2xl bg-white p-0 text-gray-900 shadow-2xl backdrop:bg-black/60 backdrop:backdrop-blur-xs"
    >
      <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-gray-200 bg-white/95 backdrop-blur-sm px-5 py-3.5">
        <div className="min-w-0">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-green-700">
            Ashmiti Enterprise · Vadodara
          </p>
          <p id={id} className="font-heading text-base sm:text-lg font-normal text-gray-900 truncate">
            {title}
          </p>
        </div>
        <button
          type="button"
          autoFocus
          onClick={onClose}
          aria-label="Close enquiry"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-gray-200 bg-gray-50 text-gray-600 hover:bg-gray-100 hover:text-gray-900 transition cursor-pointer"
        >
          ✕
        </button>
      </div>

      <div className="p-4 sm:p-5">
        {open && (
          <EnquiryForm
            key={`${title}-${defaultService}-${defaultProduct}-${defaultModel}`}
            source={title}
            defaultService={defaultService}
            defaultPhone={defaultPhone}
            defaultProduct={defaultProduct}
            defaultModel={defaultModel}
            isProductForm={isProductForm}
          />
        )}
      </div>
    </dialog>
  );
}
