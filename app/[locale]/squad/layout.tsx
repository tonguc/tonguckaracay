import type { Metadata } from 'next';

type Props = { children: React.ReactNode; params: { locale: string } };

// İç araç: arama sonuçlarında çıkmamalı. Kendi canonical'ı olmazsa ana sayfanınkini devralır.
export function generateMetadata({ params: { locale } }: Props): Metadata {
  return {
    title: 'AI SEO Squad',
    robots: { index: false, follow: false },
    alternates: { canonical: `https://tonguckaracay.com${locale === 'en' ? '/en' : ''}/squad` },
  };
}

export default function SquadLayout({ children }: Props) {
  return <>{children}</>;
}
