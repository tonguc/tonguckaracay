import type { Metadata } from "next";
import { permanentRedirect } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { AuditProThanks } from "@/components/auditpro/AuditProFunnel";
import { AUDITPRO_COPY } from "@/lib/products/auditpro";

// Post-purchase page: set it as the checkout's "redirect after payment" URL.
export const metadata: Metadata = {
  title: AUDITPRO_COPY.tr.thanks.metaTitle,
  robots: { index: false, follow: false },
  alternates: { canonical: "https://tonguckaracay.com/urunler/auditpro/tesekkurler" },
};

type Props = { params: { locale: string } };

export default function AuditProTrThanksPage({ params: { locale } }: Props) {
  if (locale !== "tr") permanentRedirect("/en/products/auditpro/thank-you");
  setRequestLocale(locale);
  return <AuditProThanks locale="tr" />;
}
