"use client";

import { useLocale } from "next-intl";
import NotFoundContent from "@/components/NotFoundContent";

export default function LocaleNotFound() {
  return <NotFoundContent locale={useLocale() === "en" ? "en" : "tr"} />;
}
