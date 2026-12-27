"use client";

import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from 'react';

interface MarkdownRendererProps {
  content: string;
  locale?: 'tr' | 'en';
}

/** Metni H2 başlıklarından böler; kod bloklarının içindeki "##" satırlarına dokunmaz. */
function splitSections(md: string): { intro: string; sections: { heading: string; body: string }[] } {
  const intro: string[] = [];
  const sections: { heading: string; body: string[] }[] = [];
  let fence = '';
  for (const line of md.split(/\r?\n/)) {
    const mark = line.match(/^\s{0,3}(`{3,}|~{3,})/)?.[1];
    if (mark) {
      if (!fence) fence = mark;
      else if (mark[0] === fence[0] && mark.length >= fence.length) fence = '';
    }
    if (!fence && /^##\s+\S/.test(line)) sections.push({ heading: line, body: [] });
    else (sections.length ? sections[sections.length - 1].body : intro).push(line);
  }
  return { intro: intro.join('\n'), sections: sections.map((s) => ({ heading: s.heading, body: s.body.join('\n') })) };
}

const isDesktop = () => window.matchMedia('(min-width: 768px)').matches;

function toId(children: ReactNode): string {
  const text = typeof children === 'string'
    ? children
    : Array.isArray(children)
      ? children.map(c => (typeof c === 'string' ? c : '')).join('')
      : '';
  return text.toLowerCase().replace(/[^a-z0-9\s]/gi, '').trim().replace(/\s+/g, '-');
}

function Markdown({ content, foldable = false }: { content: string; foldable?: boolean }) {
  return (
    <ReactMarkdown
      remarkPlugins={[remarkGfm]}
      components={{
        h2: ({ children }) => (
          <h2 id={toId(children)} className={`font-display font-bold text-ink scroll-mt-28 md:mb-6 md:mt-12 md:text-2xl ${foldable ? "text-lg leading-snug" : "mb-3 mt-8 text-[22px] leading-snug md:leading-8"}`}>
            {children}
          </h2>
        ),
        h3: ({ children }) => (
          <h3 id={toId(children)} className="text-lg font-display md:text-xl font-semibold text-ink mt-6 mb-2.5 scroll-mt-28 md:mt-8 md:mb-4">
            {children}
          </h3>
        ),
        h4: ({ children }) => <h4 className="text-lg font-display font-semibold text-ink mt-5 mb-2 md:mt-6 md:mb-3">{children}</h4>,
        p: ({ children }) => <p className="text-ink-body leading-relaxed mb-4 md:mb-6">{children}</p>,
        a: ({ href, children }) => <a href={href} className="text-accent-ink hover:text-accent-ink underline decoration-accent-500/50 underline-offset-4 hover:decoration-current transition-colors">{children}</a>,
        strong: ({ children }) => <strong className="text-ink font-semibold">{children}</strong>,
        em: ({ children }) => <em className="text-ink-soft italic">{children}</em>,
        ul: ({ children }) => <ul className="list-disc list-inside space-y-1.5 mb-4 md:space-y-2 md:mb-6 text-ink-body">{children}</ul>,
        ol: ({ children, start }) => <ol start={start} className="list-decimal list-inside space-y-1.5 mb-4 md:space-y-2 md:mb-6 text-ink-body">{children}</ol>,
        li: ({ children }) => <li className="text-ink-body pl-2">{children}</li>,
        blockquote: ({ children }) => (
          <blockquote className="border-l-4 border-accent-500 bg-panel/50 text-ink-soft py-3 px-4 rounded-r-xl my-4 md:py-4 md:px-6 md:my-6 italic">
            {children}
          </blockquote>
        ),
        code: ({ className, children }) => {
          const isInline = !className;
          if (isInline) return <code className="bg-panel text-accent-ink px-1.5 py-0.5 rounded text-sm break-words">{children}</code>;
          return <code className={className}>{children}</code>;
        },
        pre: ({ children }) => <pre tabIndex={0} className="bg-band [&_code]:bg-transparent [&_code]:p-0 [&_code]:text-ink border border-line rounded-md p-4 overflow-x-auto mb-4 md:mb-6">{children}</pre>,
        table: ({ children }) => <div className="overflow-x-auto mb-4 md:mb-6"><table className="w-full border-collapse text-[15px] leading-snug md:text-base md:leading-normal">{children}</table></div>,
        thead: ({ children }) => <thead className="bg-panel">{children}</thead>,
        th: ({ children }) => <th className="text-ink border-line font-semibold p-2 text-left md:p-3 border">{children}</th>,
        td: ({ children }) => <td className="p-2 border border-line md:p-3 text-ink-body">{children}</td>,
        tr: ({ children }) => <tr className="hover:bg-panel/50 transition-colors">{children}</tr>,
        img: ({ src, alt }) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={typeof src === 'string' ? src : undefined} alt={alt || ''} width={1200} height={900} loading="lazy" decoding="async" className="h-auto w-full rounded-md border border-line" />
        ),
        hr: () => <hr className="border-line my-6 md:my-8" />,
      }}
    >
      {content}
    </ReactMarkdown>
  );
}

/**
 * Telefonda (md altı) uzun yazının ara bölümleri başlığa dokununca açılır; giriş, ilk ve son bölüm hep açıktır.
 * Masaüstünde her şey açık (globals.css `.article-fold`). <details> kullanılır: sayfada arama ve
 * Google'ın metne giden bağlantıları kapalı bölümü kendiliğinden açar.
 */
export default function MarkdownRenderer({ content, locale = 'tr' }: MarkdownRendererProps) {
  const root = useRef<HTMLDivElement>(null);
  const [allOpen, setAllOpen] = useState(false);
  const { intro, sections } = splitSections(content);
  const folds = () => Array.from(root.current?.querySelectorAll<HTMLDetailsElement>('details.article-fold') ?? []);

  useEffect(() => {
    // Masaüstünde başlıklar düğme değildir; ::details-content bilmeyen tarayıcılar için de bölümler açılır.
    const sync = () => {
      const desktop = isDesktop();
      folds().forEach((d) => {
        if (desktop) d.open = true;
        d.querySelector('summary')?.setAttribute('tabindex', desktop ? '-1' : '0');
      });
    };
    const openTarget = () => {
      const id = decodeURIComponent(window.location.hash.slice(1));
      const fold = id && document.getElementById(id)?.closest<HTMLDetailsElement>('details.article-fold');
      if (fold) fold.open = true;
    };
    sync();
    openTarget();
    const mq = window.matchMedia('(min-width: 768px)');
    mq.addEventListener('change', sync);
    window.addEventListener('hashchange', openTarget);
    return () => {
      mq.removeEventListener('change', sync);
      window.removeEventListener('hashchange', openTarget);
    };
  }, [content]);

  if (sections.length < 4) return <Markdown content={content} />;

  // Son bölüm kısaysa açık kalır. Uzunsa (ör. metin içi soru listesi) o da katlanır, sonundaki iletişim paragrafı açıkta kalır.
  const last = sections[sections.length - 1];
  const longEnd = last.body.length > 1800;
  const middle = sections.slice(1, -1);
  let closing = '';
  if (longEnd) {
    const body = last.body.trimEnd();
    const cut = body.lastIndexOf('\n\n');
    const tail = cut > 0 ? body.slice(cut).trim() : '';
    const hasCta = /\]\((?:https:\/\/tonguckaracay\.com)?\/(?:iletisim|en\/contact)/.test(tail) && !/^(#|[-*|>]|\d+\.)/.test(tail);
    middle.push(hasCta ? { heading: last.heading, body: body.slice(0, cut) } : last);
    closing = hasCta ? tail : '';
  } else {
    closing = `${last.heading}\n${last.body}`;
  }
  return (
    <div ref={root}>
      {intro.trim() && <Markdown content={intro} />}
      <Markdown content={`${sections[0].heading}\n${sections[0].body}`} />
      {!allOpen && (
        <button
          type="button"
          onClick={() => { folds().forEach((d) => { d.open = true; }); setAllOpen(true); }}
          className="mb-3 mt-6 flex min-h-[48px] w-full items-center justify-center rounded border border-line bg-white px-5 font-semibold text-ink md:hidden"
        >
          {locale === 'tr' ? 'Tüm bölümleri açın' : 'Open all sections'}
        </button>
      )}
      {middle.map((s) => (
        <details key={s.heading} className="article-fold group border-t border-line md:border-0">
          <summary
            onClick={(e: MouseEvent) => { if (isDesktop()) e.preventDefault(); }}
            className="flex cursor-pointer list-none items-start justify-between gap-4 py-3.5 md:block md:cursor-auto md:py-0 [&::-webkit-details-marker]:hidden"
          >
            <Markdown content={s.heading} foldable />
            <span aria-hidden="true" className="text-2xl leading-none text-ink-muted transition-transform group-open:rotate-45 md:hidden">+</span>
          </summary>
          <Markdown content={s.body} />
        </details>
      ))}
      <div className={`border-t border-line md:border-0 ${longEnd && closing ? 'pt-4 md:pt-0' : ''}`}>
        {closing && <Markdown content={closing} />}
      </div>
    </div>
  );
}
