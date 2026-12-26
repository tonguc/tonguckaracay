"use client";

import { useState, type ElementType, type ReactNode } from "react";

/**
 * Telefonda (sm altı) uzun listenin yalnızca başını gösterir, gerisi düğmeyle açılır.
 * `limit`, kapalıyken eklenen sınıftır; Tailwind görsün diye tam yazılır: "max-sm:[&>*:nth-child(n+6)]:hidden".
 */
export default function MobileMore({ as: Tag = "ul", className = "", limit, label, children }: {
  as?: ElementType; className?: string; limit: string; label: string; children: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Tag className={`${className} ${open ? "" : limit}`}>{children}</Tag>
      {!open && <MoreButton label={label} onClick={() => setOpen(true)} />}
    </>
  );
}

export function MoreButton({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <button type="button" onClick={onClick} className="mt-4 flex min-h-[48px] w-full items-center justify-center rounded border border-line bg-white px-5 font-semibold text-ink sm:hidden">
      {label}
    </button>
  );
}
