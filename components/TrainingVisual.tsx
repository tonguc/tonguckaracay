import type { ReactNode } from "react";
import { ArrowRight, Check, Send } from "lucide-react";
import BlogImage from "@/components/BlogImage";

/** Eğitim kartı görselleri: solda bugünkü hali, sağda eğitim sonunda yapılan iş. Metinler ve ürün fotoğrafı dile göre değişir. */
const Photo = ({ id, className }: { id: string; className: string }) => (
  <BlogImage src={`https://images.unsplash.com/photo-${id}?w=800&auto=format&fit=crop&q=80`} alt="" sizes="280px" className={`object-cover ${className}`} />
);

const copy = {
  tr: {
    product: "1617806501553-d3a6a3a7b227",
    rows: [["Un, 25 kg", "4 çuval"], ["Tereyağı", "12 kg"], ["Fıstık", "8 kg"]],
    ofis: ["Kağıt fatura", "Hazır Excel tablosu"], invoice: "FATURA", sign: "kaşe / imza", file: "stok.xlsx", item: "Ürün", qty: "Miktar",
    icerik: ["Telefonla çekilmiş ürün", "Paylaşıma hazır görsel"], ad: "Bayram siparişleri başladı", adNote: "Taze ve günlük",
    otomasyon: ["Hep aynı sorular", "Asistanın yanıtı"], questions: ["Kaça kadar açıksınız?", "Kargo var mı?", "Adresiniz nerede?", "Bugün açık mı?"],
    ask: "Kargo var mı?", reply: "Evet, tüm Türkiye’ye gönderiyoruz. Adresinizi yazar mısınız?", done: "Yanıtlandı",
    web: ["Telegram’dan mesaj", "Siteniz güncellendi"], command: "Ana sayfaya “Bayramda açığız” yaz", input: "Mesaj", banner: "Bayramda açığız", site: "Sizin siteniz",
  },
  en: {
    product: "1509440159596-0249088772ff",
    rows: [["Flour, 50 lb", "4 bags"], ["Butter", "24 lb"], ["Yeast", "6 lb"]],
    ofis: ["Paper invoice", "Finished spreadsheet"], invoice: "INVOICE", sign: "received by", file: "stock.xlsx", item: "Item", qty: "Quantity",
    icerik: ["Photo from a phone", "Ready-to-post creative"], ad: "Holiday orders are open", adNote: "Baked daily",
    otomasyon: ["The same questions", "A drafted reply"], questions: ["When do you close?", "Do you ship?", "Where are you?", "Open on Sunday?"],
    ask: "Do you ship?", reply: "Yes, we ship nationwide. What’s your ZIP code?", done: "Approved",
    web: ["A chat message", "Your site, updated"], command: "Add “Closed Monday” to the homepage", input: "Message", banner: "Closed Monday", site: "Your website",
  },
};

type Copy = (typeof copy)["tr"];

const scenes = (t: Copy): Record<string, { labels: string[]; a: ReactNode; b: ReactNode }> => ({
  ofis: {
    labels: t.ofis,
    a: (
      <div className="h-full -rotate-3 bg-[#fffdf6] p-2.5 font-mono text-[10px] sm:p-3 sm:text-[11px] leading-relaxed text-primary-800">
        <p className="border-b border-dashed border-primary-400 pb-1 text-center font-bold">{t.invoice}</p>
        {t.rows.map(([n, q]) => <p key={n} className="mt-1 flex justify-between gap-1"><span className="whitespace-nowrap">{n}</span><span className="whitespace-nowrap">{q}</span></p>)}
        <p className="mt-2 border-t border-dashed border-primary-400 pt-1 italic">{t.sign}</p>
      </div>
    ),
    b: (
      <div className="h-full bg-white text-xs">
        <p className="bg-[#1d7044] px-2.5 py-1.5 font-semibold text-white">{t.file}</p>
        <div className="grid grid-cols-[1.35fr_1fr] text-[11px] sm:text-xs [&>span]:whitespace-nowrap [&>span]:border-b [&>span]:border-r [&>span]:border-primary-200 [&>span]:px-1.5 sm:[&>span]:px-2 [&>span]:py-1.5">
          <span className="bg-primary-100 font-semibold">{t.item}</span><span className="bg-primary-100 font-semibold">{t.qty}</span>
          {t.rows.map(([n, q]) => [<span key={n}>{n}</span>, <span key={n + q}>{q}</span>])}
        </div>
      </div>
    ),
  },
  icerik: {
    labels: t.icerik,
    a: <Photo id={t.product} className="h-full w-full brightness-75 contrast-75 saturate-50" />,
    b: (
      <div className="relative h-full overflow-hidden bg-accent-500 p-3">
        <p className="text-[15px] font-semibold leading-tight xl:text-lg tracking-tight">{t.ad}</p>
        <span className="absolute -bottom-6 -right-4 h-[92px] w-[124px] xl:-bottom-8 xl:-right-5 xl:h-[118px] xl:w-[150px] overflow-hidden rounded-full border-4 border-white"><Photo id={t.product} className="h-full w-full scale-110" /></span>
        <p className="absolute bottom-3 left-3 hidden w-14 text-xs font-medium xl:block leading-tight">{t.adNote}</p>
      </div>
    ),
  },
  otomasyon: {
    labels: t.otomasyon,
    a: (
      <div className="flex h-full flex-col justify-center gap-1.5 bg-[#efeae2] p-2.5 text-xs">
        {t.questions.map((q) => <p key={q} className="w-fit rounded-md bg-white px-2 py-1">{q}</p>)}
      </div>
    ),
    b: (
      <div className="flex h-full flex-col justify-center gap-2 bg-[#efeae2] p-2.5 text-xs leading-snug">
        <p className="w-fit rounded-md bg-white px-2 py-1">{t.ask}</p>
        <p className="ml-auto rounded-md bg-[#d5f5c9] px-2 py-1.5">{t.reply}</p>
        <p className="ml-auto flex w-fit items-center gap-1 font-medium"><Check className="h-3.5 w-3.5 text-accent-700" strokeWidth={3} />{t.done}</p>
      </div>
    ),
  },
  web: {
    labels: t.web,
    a: (
      <div className="flex h-full flex-col bg-[#d9e6ee] p-2.5 text-xs leading-snug">
        <p className="mt-auto rounded-md bg-white px-2.5 py-2">{t.command}</p>
        <p className="mt-2 flex items-center justify-between rounded-full bg-white px-2.5 py-1.5 text-primary-600">{t.input}<Send className="h-3.5 w-3.5" /></p>
      </div>
    ),
    b: (
      <div className="h-full bg-white">
        <p className="flex gap-1 bg-primary-200 px-2.5 py-2">{[0, 1, 2].map((i) => <span key={i} className="h-2 w-2 rounded-full bg-primary-400" />)}</p>
        <p className="bg-accent-500 px-2 py-1.5 text-center text-xs font-semibold leading-tight">{t.banner}</p>
        <Photo id="1651493829690-ccad11ee95fa" className="h-[64px] w-full" />
        <p className="px-2.5 pt-2 text-[13px] font-semibold">{t.site}</p>
      </div>
    ),
  },
});

export default function TrainingVisual({ id, locale }: { id: string; locale: "tr" | "en" }) {
  const s = scenes(copy[locale])[id];
  const tile = "h-[164px] overflow-hidden rounded-md";
  return (
    <div aria-hidden="true" className="relative grid grid-cols-2 gap-5 bg-[#ffdfc2] px-3.5 pb-4 pt-6 text-primary-950 sm:gap-12 sm:px-8">
      <div><div className={id === "ofis" ? "h-[164px]" : tile}>{s.a}</div><p className="mt-3 text-center text-[13px] font-medium leading-snug text-primary-800">{s.labels[0]}</p></div>
      <div><div className={tile}>{s.b}</div><p className="mt-3 text-center text-[13px] font-semibold leading-snug">{s.labels[1]}</p></div>
      <span className="absolute left-1/2 top-[106px] flex h-8 w-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-primary-950 text-white sm:h-10 sm:w-10"><ArrowRight className="!transform-none h-4 w-4 sm:h-5 sm:w-5" /></span>
    </div>
  );
}
