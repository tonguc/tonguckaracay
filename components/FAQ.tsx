'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { splitLinks } from '@/lib/inline-links';

interface FAQItem {
  question: string;
  answer: string;
}

interface FAQProps {
  items: FAQItem[];
  title?: string;
}

export default function FAQ({ items, title }: FAQProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleItem = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  if (!items || items.length === 0) return null;

  return (
    <div className="mt-8 pt-6 border-t md:mt-16 md:pt-8 border-line">
      <h2 className="font-display text-2xl font-bold text-ink mb-4 md:mb-8">
        {title || 'Sıkça Sorulan Sorular'}
      </h2>
      
      <div className="space-y-2.5 md:space-y-4">
        {items.map((item, index) => (
          <div
            key={index}
            className="bg-panel border border-line rounded-md overflow-hidden"
          >
            <h3>
              <button
                onClick={() => toggleItem(index)}
                className="w-full flex items-center justify-between p-3.5 text-left md:p-5 hover:bg-panel/80 transition-colors"
                aria-expanded={openIndex === index}
              >
                <span className="font-semibold text-ink pr-4">{item.question}</span>
                <ChevronDown
                  className={`w-5 h-5 text-accent-ink flex-shrink-0 transition-transform duration-300 ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                />
              </button>
            </h3>
            
            <div
              className={`overflow-hidden transition-all duration-300 ${
                openIndex === index ? 'max-h-96' : 'max-h-0'
              }`}
            >
              <div className="p-3.5 pt-0 md:p-5 md:pt-0 text-ink-body leading-relaxed">
                {splitLinks(item.answer).map((part, i) =>
                  part.href ? <a key={i} href={part.href} className="link-rest">{part.text}</a> : part.text
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
