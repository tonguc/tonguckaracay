import type { ReactNode } from "react";
import { Check, Heart, MapPin, Search } from "lucide-react";
import BlogImage from "@/components/BlogImage";

/**
 * Hizmet kartı görselleri (2026-12): müşterinin telefonunda göreceği ekran. Görsel, başlığı tek başına anlatmalı.
 * Kurallar (kullanıcı isteği): stok insan fotoğrafı YOK, Türkiye'den tanıdık örnekler, her kart farklı bir iş,
 * müşteri verisi / uydurma puan ve rakam YOK. Kart içi yazılar `isTr` ile iki dilli.
 */
type T = { isTr: boolean };

const Photo = ({ id, className = "" }: { id: string; className?: string }) => (
  <BlogImage src={`https://images.unsplash.com/photo-${id}?w=800&auto=format&fit=crop&q=80`} alt="" sizes="240px" className={`object-cover ${className}`} />
);

const Phone = ({ children, className = "" }: { children: ReactNode; className?: string }) => (
  <div className={`absolute left-1/2 top-7 h-full w-[256px] -translate-x-1/2 overflow-hidden rounded-t-[28px] border-[7px] border-b-0 border-primary-950 bg-white text-primary-950 ${className}`}>{children}</div>
);

const Ok = () => (
  <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-accent-500"><Check className="h-3 w-3" strokeWidth={3} /></span>
);

function Seo({ isTr }: T) {
  return (
    <Phone>
      <div className="px-3 pt-4">
        <p className="flex items-center gap-2 rounded-full border border-primary-200 px-3 py-2 text-[13px] font-medium"><Search className="h-3.5 w-3.5 shrink-0" />{isTr ? "kadıköy kahvaltı" : "breakfast near me"}</p>
        <div className="mt-3 overflow-hidden rounded-lg ring-2 ring-accent-500">
          <Photo id="1661685452870-e89b6e8c14fa" className="h-[92px] w-full" />
          <div className="px-3 py-2.5">
            <p className="text-[15px] font-semibold leading-tight">{isTr ? "Sizin kahvaltı salonunuz" : "Your breakfast place"}</p>
            <p className="mt-1 flex items-center gap-1 text-xs text-primary-700"><MapPin className="h-3 w-3" />{isTr ? "Açık · 350 m uzakta" : "Open · 350 m away"}</p>
          </div>
        </div>
        <p className="mt-3 border-b border-primary-200 pb-3 text-[13px] text-primary-600">{isTr ? "Rakibiniz" : "Your competitor"}</p>
        <p className="pt-3 text-[13px] text-primary-600">{isTr ? "Diğer rakibiniz" : "Another competitor"}</p>
      </div>
    </Phone>
  );
}

function Geo({ isTr }: T) {
  return (
    <Phone>
      <p className="border-b border-primary-200 py-2.5 text-center text-[13px] font-semibold">ChatGPT</p>
      <div className="px-3 pt-3 text-[13px] leading-snug">
        <p className="ml-auto w-[88%] rounded-2xl bg-primary-100 px-3 py-2">{isTr ? "Kargoyla taze baklava gönderen bir yer önerir misin?" : "Who ships fresh baklava to my door?"}</p>
        <p className="mt-3">{isTr ? <><strong className="font-semibold">Sizin baklavacınız</strong> iyi bir seçenek. Siparişleri aynı gün kargoya veriyor.</> : <><strong className="font-semibold">Your baklava shop</strong> is a good choice. Orders go out the same day.</>}</p>
        <p className="mt-2 w-fit rounded-full bg-accent-500 px-2.5 py-1 text-xs font-medium">{isTr ? "Kaynak: sizin siteniz" : "Source: your website"}</p>
        <Photo id="1617806501553-d3a6a3a7b227" className="mt-2.5 h-[84px] w-full rounded-lg" />
      </div>
    </Phone>
  );
}

function Automation({ isTr }: T) {
  const lines: [boolean, string][] = isTr
    ? [[false, "Merhaba, yarın akşam 4 kişilik yer var mı?"], [true, "Merhaba, var. Saat kaç için ayıralım?"], [false, "20.00 olsun"], [true, "Masanız ayrıldı."]]
    : [[false, "Hi, do you have a table for 4 tomorrow?"], [true, "Hello, we do. What time suits you?"], [false, "8 pm please"], [true, "Your table is booked."]];
  return (
    <Phone className="!bg-[#efeae2]">
      <p className="flex items-center gap-2 bg-[#0b5c50] px-3 py-2.5 text-[13px] font-semibold text-white">{isTr ? "Sizin restoranınız" : "Your restaurant"}<span className="ml-auto text-xs font-normal">{isTr ? "23.42" : "11:42 pm"}</span></p>
      <div className="space-y-2 px-2.5 pt-3 text-[13px] leading-snug">
        {lines.map(([mine, text]) => (
          <p key={text} className={`w-fit max-w-[84%] rounded-lg px-2.5 py-1.5 ${mine ? "ml-auto bg-[#d5f5c9]" : "bg-white"}`}>{text}</p>
        ))}
        <p className="ml-auto flex w-fit items-center gap-1.5 rounded-full bg-white px-2.5 py-1 text-xs font-medium"><Ok />{isTr ? "Yapay zeka yanıtladı" : "Answered by AI"}</p>
      </div>
    </Phone>
  );
}

function Ux({ isTr }: T) {
  const shoe = "1625357165350-bdbcb6d7d524";
  return (
    <div className="absolute inset-0 grid grid-cols-2 gap-4 px-5 pt-6 text-primary-950">
      <div>
        <p className="text-center text-[13px] font-medium text-primary-700">{isTr ? "Önce" : "Before"}</p>
        <div className="mt-2 h-full rounded-t-2xl border-[5px] border-b-0 border-primary-400 bg-white p-2 text-[8px] leading-[1.35] text-primary-600">
          <div className="grid grid-cols-4 gap-0.5">{Array.from({ length: 8 }, (_, i) => <span key={i} className="h-2.5 bg-primary-200" />)}</div>
          <p className="mt-1.5 bg-[#ffe98a] p-1 text-center font-bold text-[#a11]">{isTr ? "KAMPANYA!!! TIKLAYIN" : "SALE!!! CLICK HERE"}</p>
          <div className="mt-1.5 flex gap-1.5"><Photo id={shoe} className="h-10 w-10 shrink-0 grayscale" /><p>{isTr ? "Ürün kodu 4471-B erkek ayakkabı kahverengi deri taban kauçuk stok sorunuz fiyat için arayınız" : "Item 4471-B men shoe brown leather rubber sole ask for stock call for price"}</p></div>
          <p className="mt-1.5">{isTr ? "Üye olmadan sipariş verilemez. Lütfen formu doldurunuz. Bilgi için sayfanın altına bakınız." : "You must register to order. Please fill in the form. See the bottom of the page for details."}</p>
          <div className="mt-1.5 grid grid-cols-3 gap-1">{Array.from({ length: 6 }, (_, i) => <span key={i} className="h-6 bg-primary-200" />)}</div>
        </div>
      </div>
      <div>
        <p className="text-center text-[13px] font-semibold">{isTr ? "Sonra" : "After"}</p>
        <div className="mt-2 h-full overflow-hidden rounded-t-2xl border-[5px] border-b-0 border-primary-950 bg-white">
          <Photo id={shoe} className="h-[104px] w-full" />
          <div className="p-2.5">
            <p className="text-[13px] font-semibold leading-tight">{isTr ? "Deri ayakkabı" : "Leather shoes"}</p>
            <p className="mt-1 text-xs text-primary-700">{isTr ? "Yarın kargoda" : "Ships tomorrow"}</p>
            <p className="mt-2.5 rounded bg-accent-500 py-2 text-center text-[13px] font-semibold">{isTr ? "Sepete ekle" : "Add to cart"}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Social({ isTr }: T) {
  const posts = ["1566346289644-4e9c3dce657d", "1598110750624-207050c4f28c", "1715017245474-5533582014a3", "1658661521690-9487aa20c303", "1506778020041-0ea35027d019", "1651493829690-ccad11ee95fa", "1635432877848-9c86755eb2f9", "1620292760785-94e105bdaa8f", "1690063860120-3521cead6c1c"];
  return (
    <Phone>
      <div className="flex items-center gap-2.5 px-3 py-3">
        <span className="h-9 w-9 overflow-hidden rounded-full ring-2 ring-accent-500 ring-offset-2"><Photo id="1623241237041-67ece20b63de" className="h-full w-full" /></span>
        <div>
          <p className="text-[13px] font-semibold leading-tight">{isTr ? "Sizin kafeniz" : "Your café"}</p>
          <p className="text-xs text-primary-700">{isTr ? "Yeni gönderi: bugün" : "New post: today"}</p>
        </div>
      </div>
      <div className="grid grid-cols-3 gap-0.5">
        {posts.map((id) => <Photo key={id} id={id} className="aspect-square h-auto w-full" />)}
      </div>
    </Phone>
  );
}

function Ads({ isTr }: T) {
  return (
    <Phone>
      <div className="flex items-center gap-2.5 px-3 py-2.5">
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary-950 text-[13px] font-semibold text-white">{isTr ? "S" : "Y"}</span>
        <div>
          <p className="text-[13px] font-semibold leading-tight">{isTr ? "Sizin mobilya mağazanız" : "Your furniture store"}</p>
          <p className="text-xs text-primary-700">{isTr ? "Sponsorlu" : "Sponsored"}</p>
        </div>
      </div>
      <Photo id="1655992108235-b9bbf5bb18cc" className="h-[132px] w-full" />
      <p className="flex items-center justify-between bg-accent-500 px-3 py-2.5 text-[13px] font-semibold">{isTr ? "Mağazayı ziyaret edin" : "Visit the store"}<span>›</span></p>
      <p className="flex items-center gap-1.5 px-3 pt-2.5 text-xs leading-snug text-primary-800"><Heart className="h-3.5 w-3.5 shrink-0" />{isTr ? "İzmir’de yeni ev kuranlara gösteriliyor" : "Shown to new homeowners in your city"}</p>
    </Phone>
  );
}

const visuals: Record<string, { bg: string; View: (p: T) => JSX.Element }> = {
  seo: { bg: "bg-[#ffdfc2]", View: Seo },
  geo: { bg: "bg-[#dcd9d2]", View: Geo },
  ai: { bg: "bg-[#ffdfc2]", View: Automation },
  ux: { bg: "bg-[#dcd9d2]", View: Ux },
  social: { bg: "bg-[#ffdfc2]", View: Social },
  ads: { bg: "bg-[#dcd9d2]", View: Ads },
};

export default function ServiceVisual({ id, isTr }: { id: string; isTr: boolean }) {
  const { bg, View } = visuals[id];
  return (
    <div aria-hidden="true" className={`relative h-[310px] overflow-hidden rounded-lg ${bg}`}>
      <View isTr={isTr} />
    </div>
  );
}
