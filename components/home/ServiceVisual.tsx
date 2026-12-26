import { Check, MapPin, Search } from "lucide-react";
import BlogImage from "@/components/BlogImage";

/**
 * Hizmet kartı görselleri (2026-12): tek hikaye, örnek bir mahalle çiçekçisi.
 * Zemin gerçek fotoğraf (Unsplash), üstünde hizmetin sonucunu gösteren tek bir ekran parçası.
 * İşletme hayalidir; müşteri verisi, puan ya da gerçek metrik KOYMA. Süs olduğu için ekran okuyucudan gizli.
 */
type Props = { id: string; isTr: boolean };

const photos: Record<string, { id: string; pos?: string }> = {
  seo: { id: "1487070183336-b863922373d4" },
  geo: { id: "1782796137571-bedac6e1ddb5" },
  ai: { id: "1560453497-fdcb351a0c55", pos: "object-[50%_70%]" },
  ux: { id: "1565695951564-007d8f297e48" },
  social: { id: "1742998382824-724225002d12", pos: "object-[50%_60%]" },
  ads: { id: "1756341782414-9531891fc0b9" },
};

const src = (id: string) => `https://images.unsplash.com/photo-${id}?w=1200&auto=format&fit=crop&q=80`;
const sheet = "absolute rounded-lg bg-white text-primary-950 shadow-[0_10px_30px_rgb(0_0_0/0.35)]";
const cta = "rounded bg-accent-500 px-3 py-1.5 text-xs font-semibold text-primary-950";

function Seo({ isTr }: Props) {
  return (
    <div className={`${sheet} inset-x-4 bottom-4 p-3`}>
      <p className="flex items-center gap-2 rounded-full border border-primary-200 px-3 py-1.5 text-[13px]"><Search className="h-3.5 w-3.5 text-primary-600" />{isTr ? "yakınımdaki çiçekçi" : "florist near me"}</p>
      <div className="mt-2.5 flex items-center gap-2.5 px-1">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent-500"><MapPin className="h-4 w-4" /></span>
        <p className="text-sm font-semibold leading-tight">{isTr ? "Mahalle Çiçekçisi" : "Corner Florist"}<span className="mt-0.5 block text-xs font-normal text-primary-700">{isTr ? "Açık · 300 m uzakta" : "Open · 0.2 mi away"}</span></p>
      </div>
    </div>
  );
}

function Geo({ isTr }: Props) {
  return (
    <div className="absolute inset-x-4 bottom-4 flex flex-col gap-2 text-[13px] leading-snug">
      <p className="self-end rounded-lg rounded-br-none bg-primary-950 px-3 py-2 text-white shadow-[0_10px_30px_rgb(0_0_0/0.35)]">{isTr ? "Anneme çiçek alacağım, nereden alayım?" : "Where can I buy flowers for my mom?"}</p>
      <p className="mr-8 rounded-lg rounded-bl-none bg-white px-3 py-2 text-primary-950 shadow-[0_10px_30px_rgb(0_0_0/0.35)]">{isTr ? <><b className="font-semibold">Mahalle Çiçekçisi</b> iyi bir seçenek: aynı gün teslimat yapıyor.</> : <><b className="font-semibold">Corner Florist</b> is a good option: they deliver the same day.</>}</p>
    </div>
  );
}

function Automation({ isTr }: Props) {
  return (
    <div className={`${sheet} inset-x-4 bottom-4 p-3 text-[13px] leading-snug`}>
      <p className="mr-10 w-fit rounded-lg rounded-tl-none bg-primary-100 px-3 py-1.5">{isTr ? "Yarına buket yetişir mi?" : "Can I get a bouquet by tomorrow?"}</p>
      <p className="ml-10 mt-2 w-fit rounded-lg rounded-br-none bg-accent-100 px-3 py-1.5">{isTr ? "Evet, saat kaçta gönderelim?" : "Yes, what time should we deliver?"}</p>
      <p className="mt-2 flex items-center justify-end gap-1 text-xs text-primary-700"><Check className="h-3.5 w-3.5" />{isTr ? "Yapay zeka yanıtladı" : "Answered by AI"}</p>
    </div>
  );
}

function Ux({ isTr }: Props) {
  return (
    <div className={`${sheet} bottom-0 right-5 top-5 w-[46%] overflow-hidden rounded-b-none border-[3px] border-b-0 border-primary-950`}>
      <BlogImage src={src("1619707046314-e76ae25d5ab3")} alt="" sizes="200px" className="h-[96px] w-full object-cover" />
      <div className="p-3">
        <p className="text-sm font-semibold leading-tight">{isTr ? "Günün buketi" : "Bouquet of the day"}</p>
        <p className="mt-1 text-xs text-primary-700">{isTr ? "Bugün teslim" : "Delivered today"}</p>
        <p className={`${cta} mt-2.5 text-center`}>{isTr ? "Sipariş ver" : "Order now"}</p>
      </div>
    </div>
  );
}

function Social({ isTr }: Props) {
  const days = isTr ? ["Pzt", "Sal", "Çar", "Per", "Cum"] : ["Mon", "Tue", "Wed", "Thu", "Fri"];
  return (
    <div className={`${sheet} left-4 top-4 w-[52%] p-3`}>
      <p className="text-[13px] font-semibold">{isTr ? "Bu haftanın paylaşımları" : "This week’s posts"}</p>
      <div className="mt-2 grid grid-cols-5 gap-1 text-center text-[11px] text-primary-700">
        {days.map((d, i) => <span key={d}>{d}<span className={`mt-1 flex h-6 items-center justify-center rounded-sm ${i < 3 ? "bg-accent-500 text-primary-950" : "bg-primary-100"}`}>{i < 3 && <Check className="h-3.5 w-3.5" />}</span></span>)}
      </div>
    </div>
  );
}

function Ads({ isTr }: Props) {
  return (
    <div className={`${sheet} inset-x-4 bottom-4 flex items-center justify-between gap-3 p-3`}>
      <p className="text-sm font-semibold leading-tight"><span className="mb-0.5 block text-xs font-normal text-primary-700">{isTr ? "Sponsorlu" : "Sponsored"}</span>{isTr ? "Bugün sipariş, bugün kapıda" : "Order today, get it today"}</p>
      <span className={`${cta} shrink-0`}>{isTr ? "Sipariş ver" : "Order now"}</span>
    </div>
  );
}

const overlays: Record<string, (p: Props) => JSX.Element> = { seo: Seo, geo: Geo, ai: Automation, ux: Ux, social: Social, ads: Ads };

export default function ServiceVisual(p: Props) {
  const Overlay = overlays[p.id];
  const photo = photos[p.id];
  return (
    <div aria-hidden="true" className="relative h-[250px] overflow-hidden bg-primary-300">
      <BlogImage src={src(photo.id)} alt="" sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 400px" className={`h-full w-full object-cover img-zoom ${photo.pos ?? ""}`} />
      <Overlay {...p} />
    </div>
  );
}
