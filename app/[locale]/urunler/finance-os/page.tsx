import type { Metadata } from "next";
import { permanentRedirect } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import FinanceOSFunnel from "@/components/finance-os/FinanceOSFunnel";
import { FINANCE_OS_COPY, FINANCE_OS_IMG } from "@/lib/products/finance-os";

const c = FINANCE_OS_COPY.tr;

export const metadata: Metadata = {
  title: c.meta.title,
  description: c.meta.description,
  alternates: {
    canonical: "https://tonguckaracay.com/urunler/finance-os",
    languages: {
      tr: "https://tonguckaracay.com/urunler/finance-os",
      en: "https://tonguckaracay.com/en/products/finance-os",
      "x-default": "https://tonguckaracay.com/en/products/finance-os",
    },
  },
  openGraph: { title: c.meta.title, description: c.meta.description, type: "website", locale: "tr_TR", images: [{ url: `${FINANCE_OS_IMG}/og-tr.jpg`, width: 1200, height: 630, alt: c.meta.ogAlt }] },
};

type Props = { params: { locale: string } };

export default function FinanceOSTrPage({ params: { locale } }: Props) {
  // TR copy only lives on the prefix-less URL; /en/urunler/finance-os goes to the EN page.
  if (locale !== "tr") permanentRedirect("/en/products/finance-os");
  setRequestLocale(locale);
  return <FinanceOSFunnel locale="tr" />;
}
