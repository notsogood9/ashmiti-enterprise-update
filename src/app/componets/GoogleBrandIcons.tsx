import React from "react";

/** Multicolor Google Maps location pin symbol */
export function GoogleMapsIcon({ className = "h-4 w-4 shrink-0" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#EA4335"
        d="M12 2C8.13 2 5 5.13 5 9c0 1.74.5 3.37 1.41 4.84l5.59-4.84L14.5 2.5C13.71 2.18 12.87 2 12 2z"
      />
      <path
        fill="#4285F4"
        d="M14.5 2.5 12 9l5.59-4.16A6.98 6.98 0 0014.5 2.5z"
      />
      <path
        fill="#FBBC05"
        d="M17.59 4.84 12 9l-5.59 4.84c.84 1.37 1.98 2.62 3.09 3.84L17.59 4.84z"
      />
      <path
        fill="#34A853"
        d="M19 9c0-1.56-.51-3.01-1.41-4.16L9.5 17.68c.98 1.07 1.88 2.18 2.5 4.32.69-2.43 1.78-3.67 3.04-5.13C17.24 14.33 19 12.01 19 9z"
      />
      <circle cx="12" cy="9" r="2.6" fill="#ffffff" />
    </svg>
  );
}

/** Multicolor Google Business Profile (storefront + Google G) symbol */
export function GoogleBusinessIcon({ className = "h-4 w-4 shrink-0" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M21.5 9.5 20 4H4L2.5 9.5c-.2.8.4 1.5 1.2 1.5h16.6c.8 0 1.4-.7 1.2-1.5z"
      />
      <path
        fill="#1A73E8"
        d="M4 11v8.5c0 .83.67 1.5 1.5 1.5h13c.83 0 1.5-.67 1.5-1.5V11H4z"
      />
      <path
        fill="#FFFFFF"
        d="M12 13.4a2.6 2.6 0 102.45 3.45H12v-1.2h3.8c.06.28.1.57.1.88A3.8 3.8 0 1112 12.2c1.02 0 1.95.38 2.66 1.01l-.92.92A2.55 2.55 0 0012 13.4z"
      />
    </svg>
  );
}
