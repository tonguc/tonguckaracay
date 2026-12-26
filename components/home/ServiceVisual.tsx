import type { ReactNode } from "react";
import { Check, Search } from "lucide-react";
import BlogImage from "@/components/BlogImage";

/**
 * Hizmet kartı görselleri (2026-12): günlük hayattan insan fotoğrafı (Unsplash) + anı anlatan TEK küçük yazı.
 * Her kart farklı bir işten; hepsini tek sektöre bağlama (kullanıcı isteği). Örnekler hayalidir, müşteri verisi koyma.
 */
type Visual = { photo: string; pos?: string; note: (isTr: boolean) => ReactNode };

const chip = "flex w-fit items-center gap-2 rounded-full bg-white px-4 py-2.5 text-primary-950";
const dot = "flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent-500";

const visuals: Record<string, Visual> = {
  seo: {
    photo: "1758273237963-002302368569",
    note: (tr) => <p className={chip}><Search className="h-4 w-4 shrink-0" />{tr ? "yakınımdaki diş kliniği" : "dental clinic near me"}</p>,
  },
  geo: {
    photo: "1612299273045-362a39972259",
    note: (tr) => <p className="w-fit rounded-2xl rounded-bl-sm bg-primary-950 px-4 py-2.5 text-white">{tr ? "İyi bir mimar önerir misin?" : "Can you suggest a good architect?"}</p>,
  },
  ai: {
    photo: "1753351052617-62818ffc9173",
    note: (tr) => <p className={chip}><span className={dot}><Check className="h-3.5 w-3.5" /></span>{tr ? "Rezervasyon sorusu yanıtlandı" : "Booking question answered"}</p>,
  },
  ux: {
    photo: "1758612215034-02c23a576afc",
    note: (tr) => <p className={chip}><span className={dot}><Check className="h-3.5 w-3.5" /></span>{tr ? "Siparişiniz alındı" : "Your order is in"}</p>,
  },
  social: {
    photo: "1764162051504-7d74009a5bf7",
    note: (tr) => <p className={chip}><span className={dot}><Check className="h-3.5 w-3.5" /></span>{tr ? "Bu haftanın videosu hazır" : "This week’s video is ready"}</p>,
  },
  ads: {
    photo: "1758876200754-17a09a6c2728",
    note: (tr) => <p className={chip}><span className="text-primary-600">{tr ? "Sponsorlu" : "Sponsored"}</span>{tr ? "Hafta sonu tatil fırsatı" : "Weekend getaway deal"}</p>,
  },
};

export default function ServiceVisual({ id, isTr }: { id: string; isTr: boolean }) {
  const v = visuals[id];
  return (
    <div aria-hidden="true" className="relative aspect-[4/3] overflow-hidden rounded-lg bg-primary-200">
      <BlogImage src={`https://images.unsplash.com/photo-${v.photo}?w=1200&auto=format&fit=crop&q=80`} alt="" sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 400px" className={`h-full w-full object-cover img-zoom ${v.pos ?? ""}`} />
      <div className="absolute inset-x-4 bottom-4 text-sm font-medium">{v.note(isTr)}</div>
    </div>
  );
}
