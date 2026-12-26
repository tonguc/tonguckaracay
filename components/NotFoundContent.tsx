const css = `
.nf{box-sizing:border-box;display:flex;flex-direction:column;justify-content:center;max-width:80rem;min-height:80vh;margin:0 auto;padding:8rem 1rem;font-family:Poppins,system-ui,sans-serif;color:#0c0c0c}
@media(min-width:640px){.nf{padding-inline:1.5rem}}
@media(min-width:1024px){.nf{padding-inline:2rem}}
.nf-code{margin:0;font-size:clamp(6rem,14vw,8rem);line-height:1;font-weight:600;letter-spacing:-.035em;color:#6b6862}
.nf h1{margin:1.5rem 0 0;font-size:clamp(2.25rem,6vw,3.75rem);line-height:1.08;font-weight:600;letter-spacing:-.03em}
.nf-body{margin:1.25rem 0 0;max-width:36rem;font-size:1.125rem;line-height:1.6;color:#45433f}
.nf-links{display:flex;flex-wrap:wrap;align-items:center;gap:1rem 1.75rem;margin-top:2.25rem}
.nf-primary{display:inline-flex;align-items:center;min-height:48px;padding:0 1.5rem;border-radius:4px;background:#ff7a00;color:#0c0c0c;font-weight:600;text-decoration:none;transition:background-color .2s}
.nf-primary:hover{background:#ff9433}
.nf-secondary{display:inline-flex;align-items:center;min-height:44px;color:#0c0c0c;font-weight:500;text-decoration:underline;text-decoration-color:#a8a59d;text-underline-offset:6px;transition:text-decoration-color .2s}
.nf-secondary:hover{text-decoration-color:#ff9433}
.nf a:focus-visible{outline:2px solid #0c0c0c;outline-offset:4px}
`;

const copy = {
  tr: {
    title: "Sayfa bulunamadı",
    body: "Aradığınız sayfa taşınmış, silinmiş ya da hiç var olmamış olabilir.",
    home: "Ana sayfaya dön",
    homeHref: "/",
    work: "Projelere göz at",
    workHref: "/projeler",
  },
  en: {
    title: "Page not found",
    body: "The page you’re looking for may have moved, been deleted, or never existed.",
    home: "Back to home",
    homeHref: "/en",
    work: "See the work",
    workHref: "/en/case-studies",
  },
};

/**
 * 404 içeriği: kök `app/not-found.tsx` ve `app/[locale]/not-found.tsx` ortak kullanır.
 * Bilerek <Link> değil <a>: kök 404'ün kendi <html>'i var, istemci tarafı geçiş iki
 * <html>'i karıştırıp React'i çökertir. Tam sayfa yükleme güvenli.
 */
export default function NotFoundContent({ locale }: { locale: "tr" | "en" }) {
  const c = copy[locale];
  return (
    <section className="nf">
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <p className="nf-code">404</p>
      <h1>{c.title}</h1>
      <p className="nf-body">{c.body}</p>
      <div className="nf-links">
        <a href={c.homeHref} className="nf-primary">{c.home}</a>
        <a href={c.workHref} className="nf-secondary">{c.work}</a>
      </div>
    </section>
  );
}
