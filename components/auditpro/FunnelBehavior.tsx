"use client";

import { useEffect } from "react";

type Props = {
  mode: "funnel" | "thanks";
  value: number;
  currency: string;
  checkoutUrl: string | null;
  pixelId: string | null;
  product?: string; // content name in the ad and analytics events
  leadName?: string;
  videoTitle?: string;
};

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
    _fbq?: unknown;
    gtag?: (...args: unknown[]) => void;
  }
}

// Standard Meta Pixel bootstrap, loaded only on the product sales pages.
function loadMetaPixel(id: string) {
  if (window.fbq) return;
  const n: any = function (...args: unknown[]) {
    n.callMethod ? n.callMethod(...args) : n.queue.push(args);
  };
  window.fbq = n;
  if (!window._fbq) window._fbq = n;
  n.push = n;
  n.loaded = true;
  n.version = "2.0";
  n.queue = [];
  const s = document.createElement("script");
  s.async = true;
  s.src = "https://connect.facebook.net/en_US/fbevents.js";
  document.head.appendChild(s);
  n("init", id);
  n("track", "PageView");
}

function track(meta: string, google: string, params: Record<string, unknown> = {}) {
  try { window.fbq?.("track", meta, params); } catch {}
  try { window.gtag?.("event", google, params); } catch {}
}

// Carry the ad's UTM / click-id parameters over to the checkout link so the
// sale can be attributed to the ad that brought the visitor.
function withAdParams(url: string): string {
  try {
    const u = new URL(url, window.location.href);
    new URLSearchParams(window.location.search).forEach((v, k) => {
      if (/^(utm_|fbclid|gclid)/.test(k) && !u.searchParams.has(k)) u.searchParams.set(k, v);
    });
    return u.toString();
  } catch {
    return url;
  }
}

export default function FunnelBehavior({ mode, value, currency, checkoutUrl, pixelId, product = "AuditPro", leadName = "auditpro_sample_report", videoTitle = "auditpro_demo" }: Props) {
  useEffect(() => {
    const root = document.querySelector<HTMLElement>(".ap");
    if (!root) return;
    const cleanups: Array<() => void> = [];
    const on = (el: EventTarget, ev: string, fn: EventListener, opts?: AddEventListenerOptions) => {
      el.addEventListener(ev, fn, opts);
      cleanups.push(() => el.removeEventListener(ev, fn, opts));
    };
    const money = { value, currency };

    if (pixelId) loadMetaPixel(pixelId);

    // Language links remember the choice, as the site header does, so the
    // geo redirect in middleware.ts does not send the visitor back.
    root.querySelectorAll<HTMLAnchorElement>("[data-lang]").forEach((a) =>
      on(a, "click", () => {
        document.cookie = `NEXT_LOCALE=${a.dataset.lang};path=/;max-age=${60 * 60 * 24 * 365}`;
      })
    );

    if (mode === "thanks") {
      // Fire Purchase once per browser session; a refresh will not double-count.
      try {
        if (!sessionStorage.getItem("ap_purchase")) {
          sessionStorage.setItem("ap_purchase", "1");
          track("Purchase", "purchase", money);
        }
      } catch {}
      return () => cleanups.forEach((c) => c());
    }

    root.classList.add("js");
    track("ViewContent", "view_item", { ...money, content_name: product });

    // Buy buttons
    const buyHref = checkoutUrl ? withAdParams(checkoutUrl) : null;
    root.querySelectorAll<HTMLAnchorElement>("[data-buy]").forEach((a) => {
      if (buyHref) {
        a.href = buyHref;
        a.rel = "noopener";
      }
      on(a, "click", () => track("InitiateCheckout", "begin_checkout", money));
    });
    root.querySelectorAll<HTMLAnchorElement>("[data-lead]").forEach((a) =>
      on(a, "click", () => track("Lead", "generate_lead", { content_name: leadName }))
    );

    // Carousel dots
    const rail = root.querySelector<HTMLElement>("[data-rail]");
    const dots = root.querySelectorAll<HTMLElement>("[data-dots] i");
    if (rail && dots.length) {
      on(rail, "scroll", () => {
        let best = Infinity, idx = 0;
        Array.from(rail.children).forEach((el, i) => {
          const d = Math.abs((el as HTMLElement).offsetLeft - rail.scrollLeft - 20);
          if (d < best) { best = d; idx = i; }
        });
        dots.forEach((d, i) => d.classList.toggle("on", i === idx));
      }, { passive: true });
    }

    // The rail only scrolls on narrow screens; make it a keyboard stop only then
    if (rail) {
      const syncRail = () => {
        if (rail.scrollWidth > rail.clientWidth + 1) rail.tabIndex = 0;
        else rail.removeAttribute("tabindex");
      };
      syncRail();
      on(window, "resize", syncRail, { passive: true });
    }

    // Lightbox: mouse, touch and keyboard
    const lb = root.querySelector<HTMLElement>("[data-lightbox]");
    const lbImg = lb?.querySelector("img");
    if (lb && lbImg) {
      const lbClose = lb.querySelector("button");
      let opener: HTMLElement | null = null;
      const open = (img: HTMLImageElement) => {
        opener = img;
        lbImg.src = img.currentSrc || img.src; // phones show their own crop
        lbImg.alt = img.alt;
        lb.classList.add("open");
        lbClose?.focus({ preventScroll: true });
      };
      const close = () => {
        if (!lb.classList.contains("open")) return;
        lb.classList.remove("open");
        opener?.focus({ preventScroll: true });
        opener = null;
      };
      root.querySelectorAll<HTMLImageElement>("img[data-zoom]").forEach((img) => {
        img.tabIndex = 0;
        img.setAttribute("role", "button");
        img.setAttribute("aria-haspopup", "dialog");
        on(img, "click", () => open(img));
        on(img, "keydown", (e) => {
          const key = (e as KeyboardEvent).key;
          if (key === "Enter" || key === " ") { e.preventDefault(); open(img); }
        });
      });
      on(lb, "click", close);
      on(document, "keydown", (e) => {
        if (!lb.classList.contains("open")) return;
        const key = (e as KeyboardEvent).key;
        if (key === "Escape") close();
        // The close button is the only control inside, so focus stays on it
        if (key === "Tab") { e.preventDefault(); lbClose?.focus(); }
      });
    }

    // Reveal on scroll
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { threshold: 0.1 });
    root.querySelectorAll(".reveal").forEach((el) => io.observe(el));
    cleanups.push(() => io.disconnect());

    // Demo video: load and play only while on screen (saves mobile data), track the first play
    root.querySelectorAll<HTMLVideoElement>("video[data-demo]").forEach((demo) => {
      let started = false;
      const vo = new IntersectionObserver((es) => {
        if (es[0].isIntersecting) {
          demo.play().then(() => { if (!started) { started = true; try { window.fbq?.("trackCustom", "ViewDemo"); } catch {} try { window.gtag?.("event", "video_start", { video_title: videoTitle }); } catch {} } }).catch(() => {});
        } else demo.pause();
      }, { threshold: 0.35 });
      vo.observe(demo);
      // Browsers only autoplay muted. A tap turns the narration on: restart from the top,
      // stop looping, show the controls and, on phones, go fullscreen (iOS needs webkitEnterFullscreen).
      const box = demo.parentElement;
      const withSound = () => {
        if (!demo.muted) return;
        demo.muted = false; demo.loop = false; demo.controls = true; demo.currentTime = 0;
        box?.classList.add("sound");
        demo.play().catch(() => {});
        if (demo.dataset.demo === "wide" && window.matchMedia("(max-width: 820px)").matches) {
          const v = demo as HTMLVideoElement & { webkitEnterFullscreen?: () => void };
          if (v.requestFullscreen) v.requestFullscreen().catch(() => {}); else v.webkitEnterFullscreen?.();
        }
        try { window.fbq?.("trackCustom", "ViewDemoSound"); } catch {}
        try { window.gtag?.("event", "video_sound_on", { video_title: videoTitle }); } catch {}
      };
      on(demo, "click", withSound);
      const soundBtn = box?.querySelector("[data-demo-sound]");
      if (soundBtn) on(soundBtn, "click", withSound);
      cleanups.push(() => vo.disconnect());
    });

    // Mobile sticky buy bar: visible after the hero CTA, hidden over the offer card
    const bar = root.querySelector<HTMLElement>("[data-mbar]");
    const heroCta = root.querySelector("[data-hero-cta]");
    const offer = root.querySelector("[data-offer-card]");
    if (bar && heroCta && offer) {
      let heroOut = false, offerIn = false;
      const upd = () => bar.classList.toggle("show", heroOut && !offerIn);
      const o1 = new IntersectionObserver((es) => { heroOut = !es[0].isIntersecting; upd(); });
      const o2 = new IntersectionObserver((es) => { offerIn = es[0].isIntersecting; upd(); }, { threshold: 0.2 });
      o1.observe(heroCta); o2.observe(offer);
      cleanups.push(() => { o1.disconnect(); o2.disconnect(); });
    }

    return () => cleanups.forEach((c) => c());
  }, [mode, value, currency, checkoutUrl, pixelId, product, leadName, videoTitle]);

  return null;
}
