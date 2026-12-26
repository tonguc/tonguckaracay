import type { ReactNode } from "react";
import { ArrowRight, Check, Send } from "lucide-react";
import BlogImage from "@/components/BlogImage";

/** Eğitim kartı görselleri: solda bugünkü hali, sağda eğitim sonunda yapılan iş. Yalnızca TR sayfalarda kullanılır. */
const Photo = ({ id, className }: { id: string; className: string }) => (
  <BlogImage src={`https://images.unsplash.com/photo-${id}?w=800&auto=format&fit=crop&q=80`} alt="" sizes="280px" className={`object-cover ${className}`} />
);

const baklava = "1617806501553-d3a6a3a7b227";
const invoice: [string, string][] = [["Un, 25 kg", "4 çuval"], ["Tereyağı", "12 kg"], ["Fıstık", "8 kg"]];

const scenes: Record<string, { from: string; to: string; a: ReactNode; b: ReactNode }> = {
  ofis: {
    from: "Kağıt fatura",
    to: "Hazır Excel tablosu",
    a: (
      <div className="h-full -rotate-3 bg-[#fffdf6] p-3 font-mono text-[11px] leading-relaxed text-primary-800">
        <p className="border-b border-dashed border-primary-400 pb-1 text-center font-bold">FATURA</p>
        {invoice.map(([n, q]) => <p key={n} className="mt-1 flex justify-between gap-1"><span>{n}</span><span className="whitespace-nowrap">{q}</span></p>)}
        <p className="mt-2 border-t border-dashed border-primary-400 pt-1 italic">kaşe / imza</p>
      </div>
    ),
    b: (
      <div className="h-full bg-white text-xs">
        <p className="bg-[#1d7044] px-2.5 py-1.5 font-semibold text-white">stok.xlsx</p>
        <div className="grid grid-cols-[1.35fr_1fr] text-[11px] sm:text-xs [&>span]:whitespace-nowrap [&>span]:border-b [&>span]:border-r [&>span]:border-primary-200 [&>span]:px-1.5 sm:[&>span]:px-2 [&>span]:py-1.5">
          <span className="bg-primary-100 font-semibold">Ürün</span><span className="bg-primary-100 font-semibold">Miktar</span>
          {invoice.map(([n, q]) => [<span key={n}>{n}</span>, <span key={n + q}>{q}</span>])}
        </div>
      </div>
    ),
  },
  icerik: {
    from: "Telefonla çekilmiş ürün",
    to: "Paylaşıma hazır görsel",
    a: <Photo id={baklava} className="h-full w-full brightness-75 contrast-75 saturate-50" />,
    b: (
      <div className="relative h-full overflow-hidden bg-accent-500 p-3">
        <p className="text-[15px] font-semibold leading-tight xl:text-lg tracking-tight">Bayram siparişleri başladı</p>
        <span className="absolute -bottom-6 -right-4 h-[92px] w-[124px] xl:-bottom-8 xl:-right-5 xl:h-[118px] xl:w-[150px] overflow-hidden rounded-full border-4 border-white"><Photo id={baklava} className="h-full w-full scale-110" /></span>
        <p className="absolute bottom-3 left-3 hidden w-14 text-xs font-medium xl:block leading-tight">Taze ve günlük</p>
      </div>
    ),
  },
  otomasyon: {
    from: "Hep aynı sorular",
    to: "Asistanın yanıtı",
    a: (
      <div className="flex h-full flex-col justify-center gap-1.5 bg-[#efeae2] p-2.5 text-xs">
        {["Kaça kadar açıksınız?", "Kargo var mı?", "Adresiniz nerede?", "Bugün açık mı?"].map((q) => <p key={q} className="w-fit rounded-md bg-white px-2 py-1">{q}</p>)}
      </div>
    ),
    b: (
      <div className="flex h-full flex-col justify-center gap-2 bg-[#efeae2] p-2.5 text-xs leading-snug">
        <p className="w-fit rounded-md bg-white px-2 py-1">Kargo var mı?</p>
        <p className="ml-auto rounded-md bg-[#d5f5c9] px-2 py-1.5">Evet, tüm Türkiye’ye gönderiyoruz. Adresinizi yazar mısınız?</p>
        <p className="ml-auto flex w-fit items-center gap-1 font-medium"><Check className="h-3.5 w-3.5 text-accent-700" strokeWidth={3} />Yanıtlandı</p>
      </div>
    ),
  },
  web: {
    from: "Telegram’dan mesaj",
    to: "Siteniz güncellendi",
    a: (
      <div className="flex h-full flex-col bg-[#d9e6ee] p-2.5 text-xs leading-snug">
        <p className="mt-auto rounded-md bg-white px-2.5 py-2">Ana sayfaya “Bayramda açığız” yaz</p>
        <p className="mt-2 flex items-center justify-between rounded-full bg-white px-2.5 py-1.5 text-primary-600">Mesaj<Send className="h-3.5 w-3.5" /></p>
      </div>
    ),
    b: (
      <div className="h-full bg-white">
        <p className="flex gap-1 bg-primary-200 px-2.5 py-2">{[0, 1, 2].map((i) => <span key={i} className="h-2 w-2 rounded-full bg-primary-400" />)}</p>
        <p className="bg-accent-500 px-2 py-1.5 text-center text-xs font-semibold leading-tight">Bayramda açığız</p>
        <Photo id="1651493829690-ccad11ee95fa" className="h-[64px] w-full" />
        <p className="px-2.5 pt-2 text-[13px] font-semibold">Sizin siteniz</p>
      </div>
    ),
  },
};

export default function TrainingVisual({ id }: { id: string }) {
  const s = scenes[id];
  const tile = "h-[164px] overflow-hidden rounded-md";
  return (
    <div aria-hidden="true" className="relative grid grid-cols-2 gap-8 bg-[#ffdfc2] px-5 pb-4 pt-6 text-primary-950 sm:gap-12 sm:px-8">
      <div><div className={id === "ofis" ? "h-[164px]" : tile}>{s.a}</div><p className="mt-3 text-center text-[13px] font-medium leading-snug text-primary-800">{s.from}</p></div>
      <div><div className={tile}>{s.b}</div><p className="mt-3 text-center text-[13px] font-semibold leading-snug">{s.to}</p></div>
      <span className="absolute left-1/2 top-[106px] flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-primary-950 text-white"><ArrowRight className="!transform-none h-5 w-5" /></span>
    </div>
  );
}
