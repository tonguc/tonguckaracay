"use client";

import { usePathname } from "next/navigation";

// Sales-funnel pages (paid-ad landing pages) render without the site header,
// footer and WhatsApp button so visitors are not pulled away from the offer.
const FUNNEL_PATHS = [/^\/urunler\/auditpro(\/|$)/, /^\/en\/products\/auditpro(\/|$)/];

export function isFunnelPath(pathname: string | null): boolean {
  return !!pathname && FUNNEL_PATHS.some((re) => re.test(pathname));
}

export default function HideOnFunnel({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  if (isFunnelPath(pathname)) return null;
  return <>{children}</>;
}
