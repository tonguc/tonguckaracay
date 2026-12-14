import type { Metadata } from "next";
import { permanentRedirect } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import AuditProFunnel from "@/components/auditpro/AuditProFunnel";
import { AUDITPRO_COPY, AUDITPRO_IMG } from "@/lib/products/auditpro";

const c = AUDITPRO_COPY.tr;

export const metadata: Metadata = {
  title: c.meta.title,
  description: c.meta.description,
  alternates: {
    canonical: "https://tonguckaracay.com/urunler/auditpro",
    languages: {
      tr: "https://tonguckaracay.com/urunler/auditpro",
      en: "https://tonguckaracay.com/en/products/auditpro",
      "x-default": "https://tonguckaracay.com/en/products/auditpro",
    },
  },
  openGraph: { title: c.meta.title, description: c.meta.description, type: "website", locale: "tr_TR", images: [{ url: `${AUDITPRO_IMG}/og-tr.jpg`, width: 1200, height: 630, alt: c.meta.ogAlt }] },
};

type Props = { params: { locale: string } };

export default function AuditProTrPage({ params: { locale } }: Props) {
  // TR copy only lives on the prefix-less URL; /en/urunler/auditpro goes to the EN page.
  if (locale !== "tr") permanentRedirect("/en/products/auditpro");
  setRequestLocale(locale);
  return <AuditProFunnel locale="tr" />;
}
