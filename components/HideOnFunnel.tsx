"use client";

import { usePathname } from "next/navigation";

// Sales-funnel pages (paid-ad landing pages) render without the site header,
// footer and WhatsApp button so visitors are not pulled away from the offer.
// On Vercel the TR page is rendered internally as /tr/urunler/..., so the
// optional /tr prefix must match too (found live: header showed on TR only).
const FUNNEL_PATHS = [/^(\/tr)?\/urunler\/(auditpro|finance-os)(\/|$)/, /^\/en\/products\/(auditpro|finance-os)(\/|$)/];

export function isFunnelPath(pathname: string | null): boolean {
  return !!pathname && FUNNEL_PATHS.some((re) => re.test(pathname));
}

export default function HideOnFunnel({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  if (isFunnelPath(pathname)) return null;
  return <>{children}</>;
}
