import type { ReactNode } from "react";
import { Search } from "lucide-react";

/**
 * Hizmet kartı görselleri (2026-12): her hizmet için işi anlatan tek bir sahne (`public/hizmet/<id>.webp`, 5:4, AI ile üretildi).
 * Kurallar (kullanıcı isteği): telefon ekranı YOK, kartlar birbirine benzemez, insanlar ve yerler Türkiye'den,
 * müşteri verisi / uydurma puan ve rakam YOK. Görselde yazı yok; yazılar HTML, iki dilli.
 * Katman, görselle aynı 5:4 kutuda durur; yüzdeler kırpmadan etkilenmez.
 */
const bubble = "w-fit rounded-xl px-3 py-2 text-[13px] leading-snug";

const layers: Record<string, (isTr: boolean) => ReactNode> = {
  seo: (isTr) => (
    <p className="absolute inset-x-[18%] bottom-[5%] flex items-center gap-2.5 rounded-full bg-white px-4 py-2.5 text-[15px] font-medium shadow-lg">
      <Search className="h-4 w-4 shrink-0" />{isTr ? "kadıköy kahvaltı" : "breakfast near me"}
    </p>
  ),
  geo: (isTr) => (
    <div className="absolute left-[19%] top-[11%] flex h-[37%] w-[60%] flex-col items-center justify-center text-center">
      <p className="text-sm text-primary-700">{isTr ? "En taze baklava kimde?" : "Who makes the best baklava?"}</p>
      <p className="mt-1 text-xl font-semibold leading-tight tracking-tight">{isTr ? "Sizin dükkanınızda." : "Your shop does."}</p>
    </div>
  ),
  ai: (isTr) => (
    <div className="absolute left-[9%] top-[7%] w-[44%] space-y-2">
      <p className={`${bubble} bg-white`}>{isTr ? "Yarın 4 kişilik yer var mı?" : "Table for 4 tomorrow?"}</p>
      <p className={`${bubble} ml-auto bg-accent-500 font-medium`}>{isTr ? "Var, masanızı ayırdım." : "Yes, it’s booked for you."}</p>
      <p className="text-xs text-white">{isTr ? "Yapay zeka yanıtladı" : "Answered by AI"}</p>
    </div>
  ),
  ads: (isTr) => (
    <p className="absolute left-1/2 top-[71%] w-max -translate-x-1/2 rounded-md bg-primary-950 px-3 py-2 text-[13px] font-medium text-white">
      {isTr ? "Reklamı görenler: yeni ev kuranlar" : "Shown to: new homeowners"}
    </p>
  ),
};

export default function ServiceVisual({ id, isTr }: { id: string; isTr: boolean }) {
  return (
    <div aria-hidden="true" className="relative aspect-[8/7] overflow-hidden rounded-lg bg-primary-200 text-primary-950">
      <div className="absolute left-1/2 top-0 aspect-[5/4] h-full -translate-x-1/2">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`/hizmet/${id}.webp`} alt="" width={960} height={768} loading="lazy" decoding="async" className="img-zoom h-full w-full max-w-none object-cover" />
        {layers[id]?.(isTr)}
      </div>
    </div>
  );
}
