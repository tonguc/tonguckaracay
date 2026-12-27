import type { ReactNode } from "react";
import type { ServiceId } from "@/lib/service-art";

/**
 * Ölçüm bölümünün turuncu dergi grafiği: her hizmette o sayfanın anlattığı ölçümü tek bakışta gösterir.
 * Rakamlar sayfadaki örneklerdir ve "örnek" diye yazılır; müşteri verisi değildir.
 */
const big = "font-display font-semibold tracking-[-0.03em] leading-none";

function Dots({ on, label }: { on: boolean; label: string }) {
  return (
    <div>
      <div aria-hidden="true" className="grid grid-cols-[repeat(14,minmax(0,1fr))] gap-[5px] md:gap-2">
        {Array.from({ length: 28 }, (_, i) => (
          <span key={i} className={`aspect-square rounded-full ${on ? "bg-primary-950" : "border-2 border-primary-950/50"}`} />
        ))}
      </div>
      <p className="mt-3 text-base font-medium">{label}</p>
    </div>
  );
}

function Bar({ parts, label }: { parts: { w: number; name: string; dark?: boolean }[]; label: string }) {
  return (
    <div>
      <p className="mb-2 text-base font-medium">{label}</p>
      <div className="flex gap-1">
        {parts.map((p) => (
          <span key={p.name} style={{ width: `${p.w}%` }} className={`flex min-h-[64px] items-end overflow-hidden p-2 text-[13px] font-medium leading-tight md:min-h-[84px] md:p-3 md:text-sm ${p.dark ? "bg-primary-950 text-white" : "border-2 border-primary-950"}`}>
            {p.name}
          </span>
        ))}
      </div>
    </div>
  );
}

const figures: Record<ServiceId, (tr: boolean) => { title: string; body: ReactNode; note: string }> = {
  seo: (tr) => ({
    title: tr ? "Aynı uzunlukta iki dönem" : "Two periods of equal length",
    body: (
      <div className="space-y-8">
        <Dots on={false} label={tr ? "Değişiklikten önce, 28 gün" : "Before the change, 28 days"} />
        <Dots on label={tr ? "Değişiklikten sonra, 28 gün" : "After the change, 28 days"} />
      </div>
    ),
    note: tr ? "Örnek süre. Dönemler eşit değilse karşılaştırma yanıltır." : "Example length. Unequal periods make the comparison misleading.",
  }),
  geo: (tr) => ({
    title: tr ? "Anılmak ile kaynak gösterilmek ayrı şeylerdir" : "A mention is not a citation",
    body: (
      <div className="bg-white p-5 text-lg leading-relaxed md:p-8 md:text-2xl md:leading-relaxed">
        <p>
          {tr ? "Bu iş için öne çıkan seçeneklerden biri " : "One of the stronger options for this is "}
          <mark className="bg-accent-500 px-1.5 text-primary-950">{tr ? "Markanız" : "Your Brand"}</mark>.
        </p>
        <p className="mt-1 text-sm font-medium md:text-base">↑ {tr ? "Anılma: adınız geçiyor" : "Mention: your name appears"}</p>
        <p className="mt-6 text-base md:text-lg">
          {tr ? "Kaynak: " : "Source: "}<span className="underline decoration-accent-500 decoration-4 underline-offset-4">{tr ? "siteniz.com" : "yoursite.com"}</span>
        </p>
        <p className="mt-2 text-sm font-medium md:text-base">↑ {tr ? "Kaynak: sitenize bağlantı var" : "Citation: your site is linked"}</p>
      </div>
    ),
    note: tr ? "Temsili bir yanıt. İkisi de ayrı ayrı sayılır." : "An illustrative answer. The two are counted separately.",
  }),
  ai: (tr) => ({
    title: tr ? "Kazanılan süre, kontrol düşüldükten sonra kalandır" : "Time saved is what's left after checking",
    body: (
      <div className="space-y-7">
        <Bar label={tr ? "Elle yapınca" : "By hand"} parts={[{ w: 100, name: tr ? "İşin kendisi" : "Doing the task", dark: true }]} />
        <Bar label={tr ? "Otomasyonla" : "With automation"} parts={[
          { w: 26, name: tr ? "Kontrol" : "Checking", dark: true },
          { w: 24, name: tr ? "Düzeltme" : "Fixing", dark: true },
          { w: 50, name: tr ? "Gerçek kazanç" : "Real saving" },
        ]} />
      </div>
    ),
    note: tr ? "Oranlar temsilidir. Sizinkini pilot gösterir." : "Proportions are illustrative. Your pilot shows the real ones.",
  }),
  ux: (tr) => ({
    title: tr ? "İnsanlar en çok hangi adımda ayrılıyor?" : "At which step do most people leave?",
    body: (
      <ol className="space-y-1.5">
        {[[100, tr ? "Sepet" : "Cart"], [84, tr ? "Adres" : "Address"], [38, tr ? "Ödeme" : "Payment"], [33, tr ? "Sipariş" : "Order"]].map(([w, n], i) => (
          <li key={n} className="flex items-center gap-3">
            <span style={{ width: `${w}%` }} className="flex h-14 shrink-0 items-center bg-primary-950 px-3 text-base font-medium text-white md:h-[72px] md:px-5 md:text-xl">{n}</span>
            {i === 2 && <span className="text-sm font-semibold leading-tight md:text-base">{tr ? "← Önce burası düzeltilir" : "← Fix this one first"}</span>}
          </li>
        ))}
      </ol>
    ),
    note: tr ? "Örnek akış, gerçek müşteri verisi değildir." : "An example flow, not client data.",
  }),
  social: (tr) => ({
    title: tr ? "Her ay aynı döngü" : "The same loop every month",
    body: (
      <ol className={`${big} space-y-2 text-[2.6rem] md:text-6xl lg:text-7xl`}>
        {(tr ? ["Planla", "Üret", "Onayla", "Yayınla", "Öğren"] : ["Plan", "Create", "Approve", "Publish", "Learn"]).map((w, i) => (
          <li key={w} style={{ marginLeft: `${i * 7}%` }} className={i === 2 ? "w-fit bg-primary-950 px-3 py-2 text-white" : ""}>{w}</li>
        ))}
      </ol>
    ),
    note: tr ? "Siyah adım sizin: onay olmadan sonrakine geçilmez." : "The black step is yours: nothing moves on without approval.",
  }),
  ads: (tr) => ({
    title: tr ? "Yüksek getiri bile zarar ettirebilir" : "A high return can still lose money",
    body: (
      <dl>
        {(tr
          ? [["Reklama giden", "1 TL"], ["Gelen ciro", "4 TL"], ["%20 marjla kâr", "0,80 TL"], ["Elde kalan", "−0,20 TL"]]
          : [["Ad spend", "$1"], ["Revenue", "$4"], ["Profit at a 20% margin", "$0.80"], ["What you keep", "−$0.20"]]
        ).map(([k, v], i) => (
          <div key={k} className={`flex items-baseline justify-between gap-4 border-t-2 border-primary-950 py-3 md:py-4 ${i === 3 ? "-mx-3 bg-primary-950 px-3 text-white md:-mx-5 md:px-5" : ""}`}>
            <dt className="text-base font-medium md:text-lg">{k}</dt>
            <dd className={`${big} whitespace-nowrap text-4xl md:text-6xl`}>{v}</dd>
          </div>
        ))}
      </dl>
    ),
    note: tr ? "Örnek hesap. Kararı ciro değil, kâr verir." : "Example figures. Profit makes the decision, not revenue.",
  }),
};

export default function ServiceFigure({ id, isTr }: { id: ServiceId; isTr: boolean }) {
  const f = figures[id](isTr);
  return (
    <figure className="flex h-full flex-col justify-between gap-8 bg-accent-500 px-4 py-8 text-primary-950 sm:px-6 md:p-10 lg:p-12">
      <h3 className="max-w-md text-xl font-semibold leading-snug md:text-2xl">{f.title}</h3>
      {f.body}
      <figcaption className="text-sm md:text-base">{f.note}</figcaption>
    </figure>
  );
}

/** Reklam bütçesi örneği: sayfadaki dört adımın sonuçları büyük rakamlarla. */
export function BudgetFigure({ isTr }: { isTr: boolean }) {
  const rows = isTr
    ? [["5", "yeni müşteri"], ["20", "talep"], ["1.000", "tıklama"], ["20.000 TL", "aylık bütçe"]]
    : [["5", "new customers"], ["20", "leads"], ["500", "clicks"], ["$3,000", "monthly budget"]];
  return (
    <figure className="on-dark bg-page p-6 text-ink md:p-10">
      <ol>
        {rows.map(([n, l], i) => (
          <li key={l} className="border-t border-line py-4 first:border-0 first:pt-0 md:py-5">
            <span className={`${big} block text-5xl md:text-7xl ${i === 3 ? "text-accent-500" : ""}`}>{n}</span>
            <span className="mt-2 block text-base text-ink-body md:text-lg">{l}</span>
          </li>
        ))}
      </ol>
      <figcaption className="border-t border-line pt-4 text-sm text-ink-muted">{isTr ? "Örnek hesap, piyasa ortalaması değildir." : "An illustration, not a benchmark."}</figcaption>
    </figure>
  );
}
