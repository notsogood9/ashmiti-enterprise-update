"use client";

import Image from "next/image";
import { useState } from "react";

export default function ProductImage({
  src,
  alt,
  availability,
  compact = false,
}: {
  src?: string;
  alt: string;
  availability?: string;
  compact?: boolean;
}) {
  const [failedSrc, setFailedSrc] = useState<string>();
  const placeholder = !src || failedSrc === src || availability === "out-of-stock";

  return (
    <div
      className={`product-stage relative w-full overflow-hidden rounded-lg sm:rounded-xl ${
        compact ? "h-20 sm:h-36" : "h-28 sm:h-36"
      }`}
    >
      <Image
        src={placeholder ? "/toner-placeholder.svg" : src!}
        alt={placeholder ? `${alt} — representative toner image` : alt}
        fill
        className="object-contain p-1.5 sm:p-2 mix-blend-multiply"
        sizes="(min-width: 1280px) 300px, (min-width: 768px) 40vw, 33vw"
        onError={() => {
          if (!placeholder) setFailedSrc(src);
        }}
      />
    </div>
  );
}
