"use client";

import { useSyncExternalStore } from "react";

import { qrModules, qrPath, qrSide } from "@/lib/qrCode";

const never = () => () => undefined;
const here = () => `${window.location.origin}${window.location.pathname}`;

export function PhoneCode() {
  const address = useSyncExternalStore(never, here, () => "");
  if (!address) return null;
  const modules = qrModules(address);
  const side = qrSide(modules);
  return (
    <div className="hidden items-center gap-4 lg:flex" data-testid="phone-code">
      <svg
        viewBox={`0 0 ${side} ${side}`}
        role="img"
        aria-label={`QR code of ${address}`}
        className="size-32 shrink-0"
      >
        <rect width={side} height={side} fill="var(--photo-ink-1)" />
        <path d={qrPath(modules)} fill="var(--dye-lamp-black)" />
      </svg>
      <p className="m-0 font-ui text-ui text-ink-2">Open this page on a phone to put it on your table.</p>
    </div>
  );
}
