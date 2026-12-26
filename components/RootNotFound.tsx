"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import NotFoundContent from "@/components/NotFoundContent";

/**
 * Kök 404 tek bir statik HTML olarak üretilir, yani sunucuda dil bilinmez.
 * TR ile başlar; adres /en altındaysa tarayıcıda İngilizceye geçer.
 */
export default function RootNotFound() {
  const [locale, setLocale] = useState<"tr" | "en">("tr");

  useEffect(() => {
    if (/^\/en(\/|$)/.test(window.location.pathname)) {
      setLocale("en");
      document.documentElement.lang = "en";
      document.title = "Page not found | Tonguç Karaçay";
    }
  }, []);

  return (
    <>
      <header style={{ borderBottom: "1px solid #dcdcd9", padding: "20px 0" }}>
        <div style={{ maxWidth: "80rem", margin: "0 auto", padding: "0 1rem" }}>
          <a href={locale === "en" ? "/en" : "/"} style={{ display: "inline-block" }}>
            <Image src="/logo.png" alt="Tonguç Karaçay" width={50} height={50} priority style={{ filter: "invert(1)" }} />
          </a>
        </div>
      </header>
      <main>
        <NotFoundContent locale={locale} />
      </main>
    </>
  );
}
