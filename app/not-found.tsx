import type { Metadata } from "next";
import RootNotFound from "@/components/RootNotFound";

export const metadata: Metadata = {
  title: "Sayfa bulunamadı | Tonguç Karaçay",
  robots: { index: false, follow: true },
};

// Kök layout yalnızca `children` döndürür (<html>/<body> app/[locale]/layout.tsx'te).
// Bu sayfa o layout'un dışında render edildiği için kendi <html>/<body>'sini vermek
// ZORUNDA; yoksa hydration çöker ve sayfa simsiyah kalabilir.
// Next 14.2 bu sayfaya globals.css'i bağlamıyor (import edilse bile), o yüzden
// Tailwind sınıfları burada çalışmaz: stil NotFoundContent içinde satır içi gelir.
export default function NotFound() {
  return (
    <html lang="tr" suppressHydrationWarning>
      <head>
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;600&display=swap" />
      </head>
      <body style={{ margin: 0, background: "#0c0c0c" }}>
        <RootNotFound />
      </body>
    </html>
  );
}
