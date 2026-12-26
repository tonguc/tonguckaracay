import Image from "next/image";

// /ai-egitimi paket kartlarının görselleri: her paketin ne ürettiğini gösteren küçük çizimler (süs, ekran okuyucudan gizli).
const line = (w: string, tone = "bg-primary-200") => <span className={`block h-1.5 rounded-full ${tone}`} style={{ width: w }} />;

function Office() {
  const rows = [["Ocak", "42"], ["Şubat", "57"], ["Mart", "71"]];
  return (
    <>
      <div className="absolute left-[7%] top-[9%] w-[54%] rounded bg-white p-3 text-[11px] text-primary-800 shadow-lg">
        <p className="mb-2 font-semibold">Satış raporu</p>
        {rows.map(([m, v]) => (
          <div key={m} className="flex justify-between border-t border-primary-200 py-1"><span>{m}</span><span className="tabular-nums">{v}</span></div>
        ))}
        <div className="mt-2 flex h-9 items-end gap-1.5">
          {[42, 57, 71, 64, 88].map((h, i) => <span key={i} className={`flex-1 rounded-sm ${i === 4 ? "bg-accent-500" : "bg-primary-300"}`} style={{ height: `${h}%` }} />)}
        </div>
      </div>
      <div className="absolute bottom-[7%] right-[4%] w-[34%] rounded bg-surface-paper p-3 text-[11px] text-primary-900 shadow-xl">
        <p className="mb-2.5 font-semibold">Teklif</p>
        <div className="space-y-1.5">{line("100%", "bg-primary-300")}{line("82%", "bg-primary-300")}{line("94%", "bg-primary-300")}{line("55%", "bg-primary-300")}</div>
      </div>
    </>
  );
}

function Studio() {
  return (
    <>
      <div className="absolute left-[8%] top-[16%] w-[52%] max-w-[185px] rounded bg-white p-3 text-[11px] text-primary-800 shadow-lg">
        <p className="mb-2 font-semibold">İçerik takvimi</p>
        <div className="grid grid-cols-5 gap-1">
          {Array.from({ length: 20 }, (_, i) => <span key={i} className={`aspect-square rounded-sm ${[1, 8, 14].includes(i) ? "bg-primary-800" : i === 11 ? "bg-accent-500" : "bg-primary-200"}`} />)}
        </div>
      </div>
      <div className="absolute bottom-[7%] right-[9%] top-[9%] aspect-[9/16] overflow-hidden rounded-md border-[3px] border-white bg-primary-800 shadow-xl">
        {/* Örnek ürün videosu: çizilmiş kahve fincanı */}
        <svg viewBox="0 0 90 160" className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid slice">
          <rect width="90" height="160" fill="#d9cbb8" />
          <rect y="104" width="90" height="56" fill="#8a6a4d" />
          <ellipse cx="43" cy="118" rx="33" ry="6" fill="#6d5139" />
          <path d="M20 76h46v18a21 21 0 0 1-21 21h-4a21 21 0 0 1-21-21z" fill="#fff" />
          <path d="M66 82h5a8 8 0 0 1 0 16h-6" fill="none" stroke="#fff" strokeWidth="4.5" />
          <ellipse cx="43" cy="76" rx="23" ry="5" fill="#4a3020" />
          <path d="M35 64c-5-7 5-10 0-18M49 64c-5-7 5-10 0-18" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
        <span className="absolute inset-x-1.5 top-2 rounded-sm bg-white px-1 py-1 text-center text-[11px] font-semibold leading-tight text-primary-900">Yeni kahvemiz</span>
        <span className="absolute left-1/2 top-[58%] flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white">
          <span className="ml-0.5 border-y-[6px] border-l-[10px] border-y-transparent border-l-primary-900" />
        </span>
        <span className="absolute inset-x-2 bottom-2.5 h-1 rounded-full bg-white/50"><span className="block h-full w-2/5 rounded-full bg-white" /></span>
      </div>
    </>
  );
}

function Assistant() {
  return (
    <div className="absolute inset-x-[8%] inset-y-[11%] flex flex-col justify-between text-xs leading-snug">
      <p className="max-w-[78%] self-start rounded-md rounded-bl-none bg-white px-3 py-2 text-primary-900 shadow-lg">Cumartesi açık mısınız?</p>
      <div className="max-w-[88%] self-end rounded-md rounded-br-none bg-surface-paper px-3 py-2 text-primary-900 shadow-lg">
        <p className="mb-1 text-[11px] text-primary-600">Asistanın taslağı</p>
        <p>Merhaba, cumartesi 10.00 ile 16.00 arası açığız.</p>
      </div>
      <div className="flex gap-2 self-end text-[11px] font-semibold">
        <span className="rounded border border-primary-500 px-2.5 py-1.5 text-primary-200">Düzenle</span>
        <span className="rounded bg-accent-500 px-2.5 py-1.5 text-primary-950">Onayla</span>
      </div>
    </div>
  );
}

function Web() {
  return (
    <>
      <div className="absolute inset-x-[8%] top-[12%] overflow-hidden rounded bg-white shadow-lg">
        <div className="flex items-center gap-1 border-b border-primary-200 px-2.5 py-2">
          {[0, 1, 2].map((i) => <span key={i} className="h-1.5 w-1.5 rounded-full bg-primary-300" />)}
          <span className="ml-2 h-2 flex-1 rounded-full bg-primary-100" />
        </div>
        <div className="grid grid-cols-[1.2fr_1fr] gap-3 p-3">
          <div className="space-y-2 pt-1">{line("95%", "bg-primary-800")}{line("70%", "bg-primary-800")}{line("88%")}<span className="block h-4 w-14 rounded-sm bg-accent-500" /></div>
          <span className="relative block h-20 overflow-hidden rounded-sm bg-primary-200"><Image src="/portfolio/83025685.webp" alt="" fill sizes="140px" className="object-cover" /></span>
        </div>
      </div>
      <p className="absolute bottom-[9%] right-[6%] max-w-[72%] rounded-md rounded-br-none bg-surface-paper px-3 py-2 text-xs leading-snug text-primary-900 shadow-xl">
        <span className="mb-0.5 block text-[11px] text-primary-600">Telegram</span>
        Çalışma saatlerini güncelle
      </p>
    </>
  );
}

const visuals: Record<string, () => JSX.Element> = { ofis: Office, icerik: Studio, otomasyon: Assistant, web: Web };

export default function PackageVisual({ id }: { id: string }) {
  const V = visuals[id];
  return <div aria-hidden="true" className="relative h-[216px] overflow-hidden bg-surface-card"><V /></div>;
}
