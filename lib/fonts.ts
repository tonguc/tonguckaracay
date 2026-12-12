import { Poppins } from "next/font/google";

/**
 * Poppins build sırasında indirilir ve kendi alan adımızdan sunulur. Yedek font aynı
 * ölçülere ayarlandığı için yazı geç gelse de satırlar kaymaz (eski mobil CLS: 0,29).
 * latin-ext: ğ, ş, İ.
 */
export const poppins = Poppins({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
  variable: "--font-poppins",
});
