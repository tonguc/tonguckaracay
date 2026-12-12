interface Props {
  src: string;
  alt: string;
  /** Görselin ekranda kapladığı genişlik (HTML `sizes`). */
  sizes: string;
  className?: string;
  /** Yalnızca ilk ekrandaki ana görselde: hemen ve öncelikli yüklenir. */
  priority?: boolean;
}

const WIDTHS = [480, 640, 720, 828, 1080, 1200, 1600];

/**
 * Blog görselleri. Boyutlandırmayı ve AVIF/WebP'yi Unsplash'in kendi CDN'i yapar.
 * Bilerek next/image DEĞİL: yüzlerce uzak görsel Vercel Hobby görsel kotasını tüketir.
 */
export default function BlogImage({ src, alt, sizes, className, priority = false }: Props) {
  const isUnsplash = src.startsWith("https://images.unsplash.com/");
  const at = (w: number) => {
    const url = new URL(src);
    url.searchParams.set("w", String(w));
    url.searchParams.set("auto", "format");
    url.searchParams.set("q", "60");
    return url.toString();
  };
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={isUnsplash ? at(1080) : src}
      srcSet={isUnsplash ? WIDTHS.map((w) => `${at(w)} ${w}w`).join(", ") : undefined}
      sizes={isUnsplash ? sizes : undefined}
      alt={alt}
      width={1200}
      height={675}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      decoding="async"
      className={className}
    />
  );
}
