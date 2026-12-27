/**
 * Eğitim kartı görselleri (2026-12): paketi bitirenin işini yaparkenki hali (`public/egitim/<id>.webp`, 16:9, AI ile üretildi).
 * Görselde yazı yok; yalnızca Dijital Asistan'da iki dilli bir soru-yanıt katmanı var.
 */
const chat = {
  tr: ["Bugün teslimat var mı?", "Var. Adresiniz nedir?", "Asistanınız yanıtladı"],
  en: ["Do you deliver today?", "We do. What’s the address?", "Answered by your assistant"],
};

export default function TrainingVisual({ id, locale }: { id: string; locale: "tr" | "en" }) {
  const [ask, reply, note] = chat[locale];
  return (
    <div aria-hidden="true" className="relative aspect-[16/9] overflow-hidden bg-primary-200 text-primary-950 lg:aspect-[2/1]">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`/egitim/${id}.webp`} alt="" width={1200} height={675} loading="lazy" decoding="async" className="img-zoom h-full w-full object-cover" />
      {id === "otomasyon" && (
        <div className="absolute left-[5%] top-[8%] w-[45%] space-y-1.5 text-[13px] leading-snug sm:space-y-2 sm:text-[15px]">
          <p className="w-fit rounded-xl border border-primary-200 bg-white px-3 py-1.5 sm:py-2">{ask}</p>
          <p className="ml-auto w-fit rounded-xl bg-accent-500 px-3 py-1.5 font-medium sm:py-2">{reply}</p>
          <p className="text-right text-xs text-primary-800">{note}</p>
        </div>
      )}
    </div>
  );
}
