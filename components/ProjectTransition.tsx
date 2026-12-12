"use client";

import { useEffect, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";

const NAME = "proje-kapak";
/** Yeni sayfa bu sürede gelmezse animasyondan vazgeçilir; gezinme normal tamamlanır. */
const MAX_WAIT = 700;

type VTDocument = Document & {
  startViewTransition?: (cb: () => Promise<void>) => { finished: Promise<void>; ready: Promise<void> };
};

const wait = (ms: number) => new Promise<false>((r) => setTimeout(() => r(false), ms));

const inView = (el: HTMLElement) => {
  if (el.closest("[inert]")) return false;
  const r = el.getBoundingClientRect();
  return r.width > 0 && r.bottom > 80 && r.top < innerHeight && r.right > 0 && r.left < innerWidth;
};

/**
 * Proje kartındaki görsel detay sayfasının kapağına dönüşür, "Projelere Dön"de geri küçülür (D-16).
 * İşaretler: kartta `data-vt-group`, görsel kutusunda `data-vt="<slug>"`; detayda kapak
 * `data-vt="<slug>" data-vt-cover`, dönüş linki `data-vt-back`.
 * Desteklemeyen tarayıcıda ve prefers-reduced-motion'da link normal çalışır.
 */
export default function ProjectTransition() {
  const router = useRouter();
  const pathname = usePathname();
  const arrived = useRef<(() => void) | null>(null);

  useEffect(() => {
    arrived.current?.();
    arrived.current = null;
  }, [pathname]);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const doc = document as VTDocument;
      if (!doc.startViewTransition || e.defaultPrevented || e.button !== 0) return;
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      const a = (e.target as Element).closest?.<HTMLAnchorElement>("a[href]");
      if (!a || a.target || a.origin !== location.origin || a.pathname === location.pathname) return;

      const source = a.hasAttribute("data-vt-back")
        ? document.querySelector<HTMLElement>("[data-vt-cover]")
        : a.closest("[data-vt-group]")?.querySelector<HTMLElement>("[data-vt]");
      const key = source?.dataset.vt;
      if (!source || !key || !inView(source)) return;

      e.preventDefault();
      const href = a.pathname + a.search + a.hash;
      let target: HTMLElement | undefined;
      source.style.viewTransitionName = NAME;

      const vt = doc.startViewTransition(async () => {
        const nav = new Promise<true>((r) => {
          arrived.current = () => r(true);
        });
        router.push(href);
        const ok = await Promise.race([nav, wait(MAX_WAIT)]);
        source.style.viewTransitionName = "";
        if (!ok) return;
        target = Array.from(document.querySelectorAll<HTMLElement>(`[data-vt="${CSS.escape(key)}"]`)).find(inView);
        if (!target) return;
        target.style.viewTransitionName = NAME;
        const img = target.querySelector("img");
        if (img) await Promise.race([img.decode().catch(() => {}), wait(250)]);
      });
      vt.ready.catch(() => {});
      vt.finished
        .catch(() => {})
        .finally(() => {
          source.style.viewTransitionName = "";
          if (target) target.style.viewTransitionName = "";
        });
    };
    // Yakalama aşaması: next/link tıklamayı işlemeden önce; preventDefault görünce Link kendisi gezinmez.
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [router]);

  return null;
}
