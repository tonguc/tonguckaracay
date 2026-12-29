import type { Metadata } from "next";
import { permanentRedirect } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import FinanceOSFunnel from "@/components/finance-os/FinanceOSFunnel";
import { FINANCE_OS_COPY, FINANCE_OS_IMG } from "@/lib/products/finance-os";

const c = FINANCE_OS_COPY.en;

export const metadata: Metadata = {
  title: c.meta.title,
  description: c.meta.description,
  alternates: {
    canonical: "https://tonguckaracay.com/en/products/finance-os",
    languages: {
      tr: "https://tonguckaracay.com/urunler/finance-os",
      en: "https://tonguckaracay.com/en/products/finance-os",
      "x-default": "https://tonguckaracay.com/en/products/finance-os",
    },
  },
  openGraph: { title: c.meta.title, description: c.meta.description, type: "website", locale: "en_US", images: [{ url: `${FINANCE_OS_IMG}/og-en.jpg`, width: 1200, height: 630, alt: c.meta.ogAlt }] },
};

type Props = { params: { locale: string } };

export default function FinanceOSEnPage({ params: { locale } }: Props) {
  // EN copy only lives under /en; /products/finance-os (TR locale) goes to the TR page.
  if (locale !== "en") permanentRedirect("/urunler/finance-os");
  setRequestLocale(locale);
  return <FinanceOSFunnel locale="en" />;
}
