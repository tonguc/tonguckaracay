"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { useLocale, useTranslations } from 'next-intl';
import { usePathname } from 'next/navigation';
import { Menu, X, ChevronDown } from "lucide-react";
import { slugMappingTrToEn, slugMappingEnToTr } from '@/lib/slug-mappings';

export default function Header() {
  const t = useTranslations('nav');
  const locale = useLocale();
  const pathname = usePathname();
  
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const servicesRef = useRef<HTMLDivElement>(null);

  // Header sayfalar arası mount kalır → rota değişince menüleri kapat
  useEffect(() => {
    setIsServicesOpen(false);
    setIsMobileMenuOpen(false);
  }, [pathname]);

  // Dışarı tıklama / Escape ile Hizmetler dropdown'ını kapat
  useEffect(() => {
    if (!isServicesOpen) return;
    const onPointerDown = (e: PointerEvent) => {
      if (servicesRef.current && !servicesRef.current.contains(e.target as Node)) {
        setIsServicesOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsServicesOpen(false);
    };
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [isServicesOpen]);

  const navLinks = locale === 'tr' ? {
    blog: '/blog',
    about: '/hakkimda',
    contact: '/iletisim',
    cases: '/projeler',
    training: '/ai-egitimi',
    products: '/urunler',

    home: '/'
  } : {
    blog: '/en/blog',
    about: '/en/about',
    contact: '/en/contact',
    cases: '/en/case-studies',
    training: '/en/ai-training',
    products: '/en/products',

    home: '/en'
  };

  const casesLabel = locale === 'tr' ? 'Projeler' : 'Case Studies';
  const servicesLabel = locale === 'tr' ? 'Hizmetler' : 'Services';
  const trainingLabel = locale === 'tr' ? 'AI Eğitimi' : 'AI Training';
  const serviceLinks = locale === 'tr'
    ? [
        { label: 'Yapay Zeka Çözümleri', href: '/hizmetler/yapay-zeka-cozumleri' },
        { label: 'UX / Ürün Deneyimi', href: '/hizmetler/ui-ux-tasarim' },
        { label: 'SEO Danışmanlığı', href: '/hizmetler/seo-danismanligi' },
        { label: 'GEO Optimizasyonu', href: '/hizmetler/geo-optimizasyonu' },
        { label: 'Online Reklamcılık', href: '/hizmetler/online-reklamcilik' },
        { label: 'Sosyal Medya Yönetimi', href: '/hizmetler/sosyal-medya-yonetimi' },
      ]
    : [
        { label: 'AI Solutions', href: '/en/services/ai-solutions' },
        { label: 'UX / Product Experience', href: '/en/services/ui-ux-design' },
        { label: 'SEO Consulting', href: '/en/services/seo-consulting' },
        { label: 'GEO Optimization', href: '/en/services/geo-optimization' },
        { label: 'Online Advertising', href: '/en/services/online-advertising' },
        { label: 'Social Media Management', href: '/en/services/social-media-management' },
      ];

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const switchLocale = (newLocale: 'tr' | 'en') => {
    if (newLocale === locale) return;
    
    let currentPath = pathname;
    
    // Remove trailing slash
    if (currentPath.endsWith('/') && currentPath.length > 1) {
      currentPath = currentPath.slice(0, -1);
    }
    
    if (currentPath.startsWith('/en/')) {
      currentPath = currentPath.substring(3);
    } else if (currentPath === '/en') {
      currentPath = '/';
    }
    
    const mappings: Record<string, { tr: string; en: string }> = {
      '/': { tr: '/', en: '/en' },
      '/hakkimda': { tr: '/hakkimda', en: '/en/about' },
      '/about': { tr: '/hakkimda', en: '/en/about' },
      '/iletisim': { tr: '/iletisim', en: '/en/contact' },
      '/contact': { tr: '/iletisim', en: '/en/contact' },
      '/blog': { tr: '/blog', en: '/en/blog' },
      '/hizmetler/ui-ux-tasarim': { tr: '/hizmetler/ui-ux-tasarim', en: '/en/services/ui-ux-design' },
      '/services/ui-ux-design': { tr: '/hizmetler/ui-ux-tasarim', en: '/en/services/ui-ux-design' },
      '/hizmetler/seo-danismanligi': { tr: '/hizmetler/seo-danismanligi', en: '/en/services/seo-consulting' },
      '/services/seo-consulting': { tr: '/hizmetler/seo-danismanligi', en: '/en/services/seo-consulting' },
      '/hizmetler/online-reklamcilik': { tr: '/hizmetler/online-reklamcilik', en: '/en/services/online-advertising' },
      '/services/online-advertising': { tr: '/hizmetler/online-reklamcilik', en: '/en/services/online-advertising' },
      '/hizmetler/yapay-zeka-cozumleri': { tr: '/hizmetler/yapay-zeka-cozumleri', en: '/en/services/ai-solutions' },
      '/services/ai-solutions': { tr: '/hizmetler/yapay-zeka-cozumleri', en: '/en/services/ai-solutions' },
      '/hizmetler/sosyal-medya-yonetimi': { tr: '/hizmetler/sosyal-medya-yonetimi', en: '/en/services/social-media-management' },
      '/services/social-media-management': { tr: '/hizmetler/sosyal-medya-yonetimi', en: '/en/services/social-media-management' },
      '/projeler': { tr: '/projeler', en: '/en/case-studies' },
      '/case-studies': { tr: '/projeler', en: '/en/case-studies' },
      '/hizmetler/geo-optimizasyonu': { tr: '/hizmetler/geo-optimizasyonu', en: '/en/services/geo-optimization' },
      '/services/geo-optimization': { tr: '/hizmetler/geo-optimizasyonu', en: '/en/services/geo-optimization' },
      '/ai-egitimi': { tr: '/ai-egitimi', en: '/en/ai-training' },
      '/ai-training': { tr: '/ai-egitimi', en: '/en/ai-training' },
      '/urunler': { tr: '/urunler', en: '/en/products' },
      '/products': { tr: '/urunler', en: '/en/products' },
      '/urunler/finance-os': { tr: '/urunler/finance-os', en: '/en/products/finance-os' },
      '/products/finance-os': { tr: '/urunler/finance-os', en: '/en/products/finance-os' },
      '/urunler/auditpro': { tr: '/urunler/auditpro', en: '/en/products/auditpro' },
      '/products/auditpro': { tr: '/urunler/auditpro', en: '/en/products/auditpro' },
    };
    
    let newPath: string;
    
    if (mappings[currentPath]) {
      newPath = mappings[currentPath][newLocale];
    } else {
      // Check for blog post pages (slugs at root level, no /blog/ prefix)
      const slug = currentPath.substring(1); // remove leading /
      if (slugMappingTrToEn[slug]) {
        // Currently on a TR blog post
        newPath = newLocale === 'en' ? `/en/${slugMappingTrToEn[slug]}` : `/${slug}`;
      } else if (slugMappingEnToTr[slug]) {
        // Currently on an EN blog post (after /en/ was stripped)
        newPath = newLocale === 'tr' ? `/${slugMappingEnToTr[slug]}` : `/en/${slug}`;
      } else {
        newPath = newLocale === 'en' ? '/en' : '/';
      }
    }

    document.cookie = `NEXT_LOCALE=${newLocale};path=/;max-age=${60 * 60 * 24 * 365}`;
    window.location.href = newPath;
  };

  return (
    <>
      <header className={`vt-header fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? "bg-page border-b border-line py-3"
          : "bg-page border-b border-line py-5"
      }`}>
      <div className="container-custom">
        <nav aria-label={locale === 'tr' ? 'Ana menü' : 'Main menu'} className="flex items-center justify-between">
          {/* Logo */}
          <Link href={navLinks.home} className="flex items-center hover:opacity-80 transition-opacity">
            <Image
              src="/logo.png"
              alt="Tonguç Karaçay"
              width={50}
              height={50}
              className="invert" // logo dosyası beyaz; beyaz header'da siyaha döner
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-6">
            <Link href={navLinks.cases} className="link-draw py-1 text-ink-soft hover:text-ink font-medium">
              {casesLabel}
            </Link>

            <div ref={servicesRef} className="relative">
              <button
                type="button"
                onClick={() => setIsServicesOpen((v) => !v)}
                aria-expanded={isServicesOpen}
                aria-haspopup="true"
                className="link-draw py-1 flex cursor-pointer items-center gap-1.5 font-medium text-ink-soft hover:text-ink"
              >
                {servicesLabel}<ChevronDown className={`h-4 w-4 transition-transform ${isServicesOpen ? 'rotate-180' : ''}`} />
              </button>
              {isServicesOpen && (
                <div className="absolute left-1/2 top-full z-50 mt-4 w-[min(540px,90vw)] -translate-x-1/2 rounded-md border border-line bg-panel p-3">
                  <div className="grid grid-cols-2 gap-1">
                    {serviceLinks.map((service) => (
                      <Link key={service.href} href={service.href} onClick={() => setIsServicesOpen(false)} className="rounded-md px-4 py-3 text-sm font-medium text-ink-soft transition-colors hover:bg-accent-500/10 hover:text-ink">{service.label}</Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
            <Link href={navLinks.products} className="link-draw py-1 font-medium text-ink-soft hover:text-ink">{t('products')}</Link>
            <Link href={navLinks.training} className="link-draw py-1 whitespace-nowrap font-medium text-ink-soft hover:text-ink">{trainingLabel}</Link>
            <Link href={navLinks.blog} className="link-draw py-1 text-ink-soft hover:text-ink font-medium">
              {t('blog')}
            </Link>

            <Link href={navLinks.about} className="link-draw py-1 text-ink-soft hover:text-ink font-medium">
              {t('about')}
            </Link>

            {/* Language Switcher */}
            <div className="flex items-center gap-1 bg-panel rounded-full px-1 py-1">
              <button
                onClick={() => switchLocale('tr')}
                aria-label="TR: Türkçe"
                className={`px-3 py-1.5 text-sm font-medium rounded-full transition-all ${
                  locale === 'tr'
                    ? 'bg-accent-500 text-primary-950'
                    : 'text-ink-body hover:text-ink'
                }`}
              >
                TR
              </button>
              <button
                onClick={() => switchLocale('en')}
                aria-label="EN: English"
                className={`px-3 py-1.5 text-sm font-medium rounded-full transition-all ${
                  locale === 'en'
                    ? 'bg-accent-500 text-primary-950'
                    : 'text-ink-body hover:text-ink'
                }`}
              >
                EN
              </button>
            </div>

            <Link href={navLinks.contact} className="btn-primary">
              {t('contact')}
            </Link>
          </div>

          {/* Mobile */}
          <div className="flex lg:hidden items-center gap-2">
            <Link href={navLinks.contact} className="btn-primary text-sm px-3 py-1.5">{t('contact')}</Link>
            <button
              className="text-ink p-2.5 -mr-2.5"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label={locale === 'tr' ? (isMobileMenuOpen ? 'Menüyü kapat' : 'Menüyü aç') : (isMobileMenuOpen ? 'Close menu' : 'Open menu')}
              aria-expanded={isMobileMenuOpen}
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </nav>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden mt-4 pb-4 animate-fade-in">
            <div className="bg-panel/95 border border-line rounded-md p-4">
              <div className="pt-4 border-t border-line space-y-2">
                <Link href={navLinks.cases} className="block px-2 py-2 text-ink-soft hover:text-ink" onClick={() => setIsMobileMenuOpen(false)}>{casesLabel}</Link>
                <div className="px-2 pb-1 pt-3 text-xs font-semibold uppercase tracking-widest text-ink-muted">{servicesLabel}</div>
                <div className="grid grid-cols-2 gap-1">
                  {serviceLinks.map((service) => (
                    <Link key={service.href} href={service.href} className="rounded-lg px-2 py-2 text-sm text-ink-soft hover:bg-accent-500/10 hover:text-ink" onClick={() => setIsMobileMenuOpen(false)}>{service.label}</Link>
                  ))}
                </div>
                <Link href={navLinks.products} className="block px-2 py-2 text-ink-soft hover:text-ink" onClick={() => setIsMobileMenuOpen(false)}>{t('products')}</Link>
                <Link href={navLinks.training} className="block px-2 py-2 font-semibold text-accent-ink hover:text-ink" onClick={() => setIsMobileMenuOpen(false)}>{trainingLabel}</Link>
                <Link href={navLinks.blog} className="block px-2 py-2 text-ink-soft hover:text-ink" onClick={() => setIsMobileMenuOpen(false)}>{t('blog')}</Link>
                <Link href={navLinks.about} className="block px-2 py-2 text-ink-soft hover:text-ink" onClick={() => setIsMobileMenuOpen(false)}>{t('about')}</Link>
                
                <div className="flex items-center gap-2 px-2 py-2">
                  <span className="text-ink-muted text-sm">{locale === 'tr' ? 'Dil:' : 'Lang:'}</span>
                  <div className="flex items-center gap-1 bg-line/30 rounded-full px-1 py-1">
                    <button onClick={() => { switchLocale('tr'); setIsMobileMenuOpen(false); }} aria-label="TR: Türkçe" className={`px-3 py-1.5 text-sm font-medium rounded-full ${locale === 'tr' ? 'bg-accent-500 text-primary-950' : 'text-ink-body'}`}>TR</button>
                    <button onClick={() => { switchLocale('en'); setIsMobileMenuOpen(false); }} aria-label="EN: English" className={`px-3 py-1.5 text-sm font-medium rounded-full ${locale === 'en' ? 'bg-accent-500 text-primary-950' : 'text-ink-body'}`}>EN</button>
                  </div>
                </div>
                
                <Link href={navLinks.contact} className="btn-primary w-full text-center mt-4" onClick={() => setIsMobileMenuOpen(false)}>{t('contact')}</Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
    </>
  );
}
