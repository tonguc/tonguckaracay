"use client";

import { useId, useState, type ElementType, type ReactNode } from "react";

/**
 * Telefonda (md altı) başlığa dokununca açılan ayrıntı; masaüstünde her zaman açık ve düğmesiz.
 * Metin kapalıyken de HTML'de durur. İki kardeş öğe döner: başlık satırı + içerik (grid hücresi olarak kullanılabilir).
 */
export default function MobileFold({ title, as: Tag = "h3", titleClass, className = "", children }: {
  title: string; as?: ElementType; titleClass: string; className?: string; children: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const id = useId();
  return (
    <>
      <div className="relative flex min-h-[28px] items-start justify-between gap-4">
        <Tag id={`${id}-t`} className={titleClass}>{title}</Tag>
        <span aria-hidden="true" className={`text-2xl leading-none text-ink-muted transition-transform md:hidden [.bg-accent-500_&]:text-primary-950 ${open ? "rotate-45" : ""}`}>+</span>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={`${id}-b`}
          aria-labelledby={`${id}-t`}
          onClick={() => setOpen(!open)}
          className="absolute -inset-y-3 inset-x-0 md:hidden"
        />
      </div>
      <div id={`${id}-b`} className={`${open ? "" : "hidden md:block"} ${className}`}>{children}</div>
    </>
  );
}
