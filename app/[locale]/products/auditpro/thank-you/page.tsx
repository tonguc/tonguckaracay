import type { Metadata } from "next";
import { permanentRedirect } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { AuditProThanks } from "@/components/auditpro/AuditProFunnel";
import { AUDITPRO_COPY } from "@/lib/products/auditpro";

// Post-purchase page: set it as the checkout's "redirect after payment" URL.
export const metadata: Metadata = {
  title: AUDITPRO_COPY.en.thanks.metaTitle,
  robots: { index: false, follow: false },
  alternates: { canonical: "https://tonguckaracay.com/en/products/auditpro/thank-you" },
};

type Props = { params: { locale: string } };

export default function AuditProEnThanksPage({ params: { locale } }: Props) {
  if (locale !== "en") permanentRedirect("/urunler/auditpro/tesekkurler");
  setRequestLocale(locale);
  return <AuditProThanks locale="en" />;
}
