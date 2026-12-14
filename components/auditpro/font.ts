import { Public_Sans } from "next/font/google";

/** AuditPro's own typeface (the app, its reports and the Etsy images use it too). Variable weight. */
export const publicSans = Public_Sans({ subsets: ["latin", "latin-ext"], display: "swap", variable: "--font-ap" });
