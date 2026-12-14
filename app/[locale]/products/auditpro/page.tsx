import type { Metadata } from "next";
import { permanentRedirect } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import AuditProFunnel from "@/components/auditpro/AuditProFunnel";
import { AUDITPRO_COPY, AUDITPRO_IMG } from "@/lib/products/auditpro";

const c = AUDITPRO_COPY.en;

export const metadata: Metadata = {
  title: c.meta.title,
  description: c.meta.description,
  alternates: {
    canonical: "https://tonguckaracay.com/en/products/auditpro",
    languages: {
      tr: "https://tonguckaracay.com/urunler/auditpro",
      en: "https://tonguckaracay.com/en/products/auditpro",
      "x-default": "https://tonguckaracay.com/en/products/auditpro",
    },
  },
  openGraph: { title: c.meta.title, description: c.meta.description, type: "website", locale: "en_US", images: [{ url: `${AUDITPRO_IMG}/og-en.jpg`, width: 1200, height: 630, alt: c.meta.ogAlt }] },
};

type Props = { params: { locale: string } };

export default function AuditProEnPage({ params: { locale } }: Props) {
  // EN copy only lives under /en; /products/auditpro (TR locale) goes to the TR page.
  if (locale !== "en") permanentRedirect("/urunler/auditpro");
  setRequestLocale(locale);
  return <AuditProFunnel locale="en" />;
}
