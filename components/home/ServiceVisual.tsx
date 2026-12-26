import Image from "next/image";

// Hizmet kartlarının görselleri: her hizmetin ne ürettiğini gösteren küçük çizimler (süs, ekran okuyucudan gizli).
type Props = { id: string; isTr: boolean };

const Bar = ({ w, c = "bg-primary-200", h = "h-1.5" }: { w: string; c?: string; h?: string }) => <span className={`block rounded-full ${h} ${c}`} style={{ width: w }} />;
const box = "absolute rounded border border-primary-200 bg-white text-primary-900 shadow-[0_6px_20px_rgb(0_0_0/0.07)]";

function Seo({ isTr }: Props) {
  return (
    <div className={`${box} inset-x-[9%] top-[13%] p-3.5 text-[11px]`}>
      <p className="mb-3 rounded-full border border-primary-200 px-3 py-1.5 text-primary-700">{isTr ? "yakınımdaki diş kliniği" : "dental clinic near me"}</p>
      <div className="rounded-sm border-l-[3px] border-accent-500 bg-primary-50 py-2 pl-3 pr-2">
        <p className="text-xs font-semibold">{isTr ? "Sizin siteniz" : "Your website"}</p>
        <div className="mt-2 space-y-1.5"><Bar w="92%" /><Bar w="64%" /></div>
      </div>
      <div className="mt-3 space-y-1.5 pl-3"><Bar w="38%" c="bg-primary-300" /><Bar w="80%" /></div>
    </div>
  );
}

function Geo({ isTr }: Props) {
  return (
    <div className="absolute inset-x-[9%] inset-y-[12%] flex flex-col justify-center gap-3 text-xs leading-snug text-primary-900">
      <p className="max-w-[82%] self-end rounded-md rounded-br-none bg-primary-950 px-3 py-2 text-white">{isTr ? "Hangi firmayı önerirsin?" : "Which company would you pick?"}</p>
      <div className="rounded-md rounded-bl-none border border-primary-200 bg-white px-3 py-2.5 shadow-[0_6px_20px_rgb(0_0_0/0.07)]">
        <div className="space-y-1.5"><Bar w="96%" /><Bar w="72%" /></div>
        <p className="mt-2.5 inline-flex items-center gap-1.5 rounded-full border border-primary-300 px-2 py-0.5 text-[11px] font-medium">
          <span className="h-1.5 w-1.5 rounded-full bg-accent-500" />{isTr ? "Kaynak: siteniz" : "Source: your site"}
        </p>
      </div>
    </div>
  );
}

function Automation({ isTr }: Props) {
  const steps = isTr ? ["Müşteri yazdı", "Yanıt taslağı hazır", "Siz onayladınız"] : ["Customer writes", "Draft reply ready", "You approve"];
  return (
    <ol className="absolute inset-x-[14%] inset-y-[11%] flex flex-col justify-between text-xs font-medium text-primary-900">
      {steps.map((s, i) => (
        <li key={s} className="relative flex items-center gap-2.5 rounded border border-primary-200 bg-white px-3 py-2.5 shadow-[0_6px_20px_rgb(0_0_0/0.07)]">
          <span className={`h-2.5 w-2.5 rounded-full ${i === 2 ? "bg-accent-500" : "bg-primary-950"}`} />{s}
          {i < 2 && <span className="absolute left-[16px] top-full h-8 w-0.5 bg-primary-300" />}
        </li>
      ))}
    </ol>
  );
}

function Ux() {
  return (
    <>
      <div className={`${box} left-[9%] top-[14%] w-[56%] p-3`}>
        <Bar w="60%" c="bg-primary-900" h="h-2" />
        <div className="mt-2.5 space-y-1.5"><Bar w="92%" /><Bar w="78%" /></div>
        <div className="mt-3 grid grid-cols-3 gap-1.5">{[0, 1, 2].map((i) => <span key={i} className="h-11 rounded-sm bg-primary-200" />)}</div>
        <div className="mt-3"><Bar w="45%" /></div>
      </div>
      <div className={`${box} bottom-[7%] right-[11%] top-[20%] w-[27%] rounded-md border-2 border-primary-950 p-2`}>
        <Image src="/portfolio/83025685.webp" alt="" width={120} height={94} className="h-14 w-full rounded-sm object-cover" />
        <div className="mt-2.5 space-y-1.5"><Bar w="90%" c="bg-primary-900" /><Bar w="65%" /></div>
        <span className="absolute inset-x-2 bottom-2 h-5 rounded-sm bg-accent-500" />
      </div>
    </>
  );
}

function Social() {
  const tiles = ["bg-primary-300", "bg-primary-950", "bg-primary-200", "bg-accent-500", "bg-primary-200", "bg-primary-400"];
  return (
    <div className={`${box} inset-x-[18%] inset-y-[9%] p-3`}>
      <div className="mb-3 flex items-center gap-2.5">
        <span className="h-7 w-7 rounded-full border-2 border-accent-500 bg-primary-100" />
        <div className="flex-1 space-y-1.5"><Bar w="55%" c="bg-primary-900" /><Bar w="35%" /></div>
      </div>
      <div className="grid grid-cols-3 gap-1.5">
        {tiles.map((c, i) => (
          <span key={i} className={`flex h-[50px] items-end rounded-sm p-1.5 ${c}`}>
            {(i === 1 || i === 3) && <span className="border-y-[5px] border-l-[8px] border-y-transparent border-l-white" />}
          </span>
        ))}
      </div>
    </div>
  );
}

function Ads({ isTr }: Props) {
  return (
    <>
      <div className={`${box} left-[9%] top-[12%] w-[50%] p-3 text-[11px]`}>
        <p className="text-primary-600">{isTr ? "Sponsorlu" : "Sponsored"}</p>
        <span className="mt-2 block h-[70px] rounded-sm bg-primary-950 p-2.5"><Bar w="70%" c="bg-white" /><span className="mt-1.5 block"><Bar w="45%" c="bg-primary-400" /></span></span>
        <div className="mt-2.5 flex items-center justify-between"><Bar w="45%" /><span className="h-4 w-12 rounded-sm bg-accent-500" /></div>
      </div>
      <div className={`${box} bottom-[10%] right-[8%] w-[38%] p-3 text-[11px]`}>
        <p className="font-semibold">{isTr ? "Dönüşüm" : "Conversions"}</p>
        <div className="mt-2 flex h-14 items-end gap-1.5">{[34, 48, 42, 66, 90].map((h, i) => <span key={i} className={`flex-1 rounded-sm ${i === 4 ? "bg-accent-500" : "bg-primary-300"}`} style={{ height: `${h}%` }} />)}</div>
      </div>
    </>
  );
}

const visuals: Record<string, (p: Props) => JSX.Element> = { seo: Seo, geo: Geo, ai: Automation, ux: Ux, social: Social, ads: Ads };

export default function ServiceVisual(p: Props) {
  const V = visuals[p.id];
  return <div aria-hidden="true" className="relative h-[216px] overflow-hidden bg-primary-100"><V {...p} /></div>;
}
