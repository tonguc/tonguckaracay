import { Metadata } from "next";
import Link from "next/link";
import { setRequestLocale } from "next-intl/server";
import { ogImage } from "@/lib/og-image";
import ServicePage, { inlineLink, type ServicePageContent } from "@/components/services/ServicePage";

const title = "SEO Consulting Services | Freelance SEO Consultant";
const description =
  "SEO consulting services from a senior freelance consultant: a clear diagnosis, a ranked work list and honest reporting. Start with a free written pre-audit.";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "https://tonguckaracay.com/en/services/seo-consulting",
    languages: {
      tr: "https://tonguckaracay.com/hizmetler/seo-danismanligi",
      en: "https://tonguckaracay.com/en/services/seo-consulting",
      "x-default": "https://tonguckaracay.com/en/services/seo-consulting",
    },
  },
  openGraph: {
    images: [ogImage.en],
    title,
    description,
    type: "website",
    url: "https://tonguckaracay.com/en/services/seo-consulting",
  },
};

const content: ServicePageContent = {
  id: "seo",
  locale: "en",
  url: "https://tonguckaracay.com/en/services/seo-consulting",
  home: { label: "Home", href: "/en", url: "https://tonguckaracay.com/en" },
  breadcrumb: "SEO Consulting",
  h1: "SEO Consulting Services",
  lead: "I find out what is holding your site back in search, rank the fixes by business impact and check that they worked. You deal with one senior consultant, whether your own team implements or I do.",
  cta: "Request a free pre-audit",
  processCta: "See the process",
  proof: "26+ years in digital · Product, UX and SEO background · Remote work with international clients",
  answer: {
    title: "What does an SEO consultant do?",
    body: (
      <>
        <p>
          An SEO consultant diagnoses why a website isn&apos;t found for the searches that matter to the business, decides what to fix first and measures the result. The work usually covers technical SEO, keyword and page planning, content and reporting.
        </p>
        <p>
          The value is in the order. Most sites have far more possible fixes than time, so a useful consultant tells you what to leave alone as well as what to change.
        </p>
      </>
    ),
  },
  compare: {
    title: "SEO consultant vs. SEO agency",
    intro: "If you already have developers and writers, a consultant is often enough. If you want the whole job done outside, an agency may suit you better. In general:",
    head: ["", "Freelance consultant", "Agency"],
    rows: [
      ["Your contact", "The person doing the work", "Often an account manager"],
      ["Strength", "Diagnosis, priorities, guiding your team", "Capacity to run many tasks at once"],
      ["Implementation", "Your team, or the consultant for agreed tasks", "In-house writers, developers and outreach"],
      ["Limit", "One person's capacity", "Handoffs and staff changes"],
      ["Best when", "You have people but need direction", "You have no team and need volume"],
    ],
  },
  scope: {
    title: "What my SEO consulting covers",
    intro: "Hire me for one problem or for the full plan.",
    items: [
      { title: "Technical SEO", desc: "Crawling, indexing, redirects, duplicate URLs, JavaScript rendering, mobile and speed. Your developers get tickets they can act on, not a tool export." },
      { title: "Keyword and page mapping", desc: "Each search that matters gets one page to own it. That stops your pages from competing with each other and shows where a page is missing." },
      { title: "Content decisions", desc: "I decide with you what to improve, merge, remove or write. Copywriting can be part of the scope." },
      {
        title: "Links and reputation",
        desc: (
          <>
            I plan coverage and partnerships that make sense for your business. I don&apos;t buy links: Google lists{" "}
            <a href="https://developers.google.com/search/docs/essentials/spam-policies" className={inlineLink}>buying links for ranking purposes as link spam</a>.
          </>
        ),
      },
      {
        title: "UX and conversion",
        desc: (
          <>
            More visits don&apos;t help if visitors can&apos;t find the next step. My <Link href="/en/services/ui-ux-design" className={inlineLink}>UI/UX design</Link> background means page structure and forms are reviewed along with rankings.
          </>
        ),
      },
      {
        title: "AI search",
        desc: (
          <>
            If buyers in your category ask ChatGPT or Gemini, we can add <Link href="/en/services/geo-optimization" className={inlineLink}>generative engine optimization (GEO)</Link> to the same plan.
          </>
        ),
      },
    ],
  },
  process: {
    title: "How the work runs",
    intro: "Each step ends with something you can use, so you can stop or continue based on what it shows.",
    steps: [
      { title: "Free pre-audit", desc: "Send your URL and goal. I reply in writing with the biggest opportunities I see." },
      { title: "Full audit", desc: "I review your Search Console and Analytics data, the site itself and the competitors that outrank you. Read-only access is enough. You get findings with evidence." },
      { title: "Ranked work list", desc: "Every task states the page, the change, the reason and the owner, in order of impact and effort." },
      { title: "Implementation and QA", desc: "Your team, your agency or I make the changes, depending on scope. I check the agreed changes on the live site after release." },
      { title: "Monthly report", desc: "What was done, what moved, what didn't and what comes next, in one document." },
    ],
  },
  measure: {
    title: "Timeline and measurement",
    intro: (
      <>
        Google says a change can take{" "}
        <a href="https://developers.google.com/search/docs/fundamentals/seo-starter-guide" className={inlineLink}>from a few hours to several months</a>{" "}
        to show up in search results. Your starting point, the competition and the type of work decide where you land. I record a baseline first and compare periods of equal length.
      </>
    ),
    items: [
      { title: "Visibility", desc: "Impressions and average position for the searches we target." },
      { title: "Non-brand clicks", desc: "Visits from people who weren't already searching for your name, tracked separately." },
      { title: "Leads and sales", desc: "Forms, calls and orders that come from organic visits." },
      { title: "Index health", desc: "Whether key pages are in Google and whether new errors appear." },
    ],
    note: (
      <>
        I don&apos;t guarantee rankings. In Google&apos;s own words,{" "}
        <a href="https://developers.google.com/search/docs/fundamentals/do-i-need-seo" className={inlineLink}>“No one can guarantee a #1 ranking on Google.”</a>
      </>
    ),
  },
  extra: [
    {
      title: "Where I focus by type of site",
      intro: "The same checklist doesn't fit every site, so the audit starts in a different place.",
      items: [
        { title: "E-commerce", desc: "Category pages, filter URLs that create duplicates, and products that go out of stock. Then original product information and accurate price and availability data." },
        { title: "B2B and SaaS", desc: "Pages for use cases, comparisons and integrations that buyers search before they talk to sales, tied to qualified leads instead of raw traffic." },
        { title: "Large and corporate sites", desc: "Problems usually sit in templates and approval processes. I group fixes by template so engineering, content and marketing work from one list." },
        { title: "Multilingual sites", desc: "Search research for each language instead of direct translation, plus correct hreflang links between versions. I work in English and Turkish." },
      ],
    },
    {
      title: "Questions to ask any SEO consultant",
      intro: "Ask me these too. A vague answer is a warning sign.",
      items: [
        { title: "What would you look at first on our site?", desc: "A good answer is specific to you. A package offered before any diagnosis is not." },
        { title: "Will we see every change and the reason for it?", desc: "You should. Google suggests asking this before you hire anyone." },
        { title: "Where will links come from?", desc: "A promised number of links per month is a red flag." },
        { title: "How will you judge success?", desc: "One keyword's position isn't enough. Leads and revenue belong in the report." },
        { title: "Who owns the accounts?", desc: "Search Console, Analytics and the domain should stay in your name. Give read-only access during the audit." },
      ],
    },
  ],
  fit: {
    title: "Do you need an SEO consultant?",
    yesTitle: "It makes sense when",
    yes: [
      "You are about to redesign or migrate a site, and nothing is final yet",
      "Organic traffic fell and nobody can explain why",
      "You publish regularly but search brings few visitors",
      "Your team or agency needs a second opinion and clear priorities",
    ],
    noTitle: "Look elsewhere first when",
    no: [
      "You need sales this month: search ads work faster",
      "Nobody searches for what you sell yet: build demand first",
      "No one can change the site: the plan would sit in a drawer",
    ],
  },
  cost: {
    title: "How much does SEO consulting cost?",
    intro: "I quote after the pre-audit, based on scope. These change the price most:",
    factors: [
      "Site size, number of templates and languages",
      "How competitive the target searches are",
      "Whether writing and implementation are included",
      "A one-time audit or a monthly engagement",
    ],
    note: "Ad spend is separate. Advertising with Google has no effect on your organic rankings.",
  },
  about: {
    title: "Who you work with",
    body: (
      <>
        <p>
          I&apos;m Tonguç Karaçay, based in Istanbul. For more than 26 years I have worked on digital products, UX and growth, including high-traffic media sites, enterprise platforms and US e-commerce.
        </p>
        <p>
          That background shapes how I do SEO. If a recommendation isn&apos;t clear enough for a developer to build, it isn&apos;t finished.
        </p>
        <p>
          Read <Link href="/en/about" className={inlineLink}>more about my background</Link> or browse the <Link href="/en/case-studies" className={inlineLink}>case studies</Link>.
        </p>
      </>
    ),
  },
  faqTitle: "Frequently asked questions",
  faqs: [
    { question: "Can I hire you for a one-time SEO audit?", answer: "Yes. You can take the audit and the ranked work list as a single project and have your own team implement it." },
    { question: "Should I invest in Google Ads or SEO?", answer: "Choose Google Ads when you need results quickly and SEO when you want visibility that doesn't stop with the ad budget. SEO takes longer and needs steady work. Many businesses use both." },
    { question: "What access do you need?", answer: "Your URL is enough for the pre-audit. For the full audit I need read-only access to Search Console and Analytics. I ask for editing access only if I implement the changes." },
    { question: "Do you work with companies outside Turkey?", answer: "Yes. I work remotely in English with international clients." },
    { question: "Will AI search make SEO pointless?", answer: "No. Google says SEO best practices still apply to its AI features. A page has to be indexed and eligible to appear with a snippet, and the site must not be excluded in Search Console's generative AI setting. SEO remains the foundation for both classic and AI results." },
  ],
  reading: {
    title: "Prefer to learn first?",
    links: [
      { href: "/en/what-is-seo-how-does-it-work", label: "What SEO is and how it works" },
      { href: "/en/on-page-seo-complete-guide", label: "On-page SEO guide" },
      { href: "/en/what-is-seo-specialist-how-to-become-one", label: "What an SEO specialist does" },
    ],
  },
  final: {
    title: "Let's look at your site",
    body: "Send me your URL and your goal. Within a few business days you get the biggest opportunities in writing, and you decide what happens next.",
    email: "Send an email",
  },
  reviewed: { label: "Last updated: December 26, 2026", iso: "2026-12-26" },
  service: {
    name: "SEO Consulting Services",
    description: "Freelance SEO consulting covering technical SEO, keyword and content planning, implementation checks and measurement.",
    areaServed: "Worldwide",
    type: "SEO consulting",
  },
};

type Props = { params: { locale: string } };

export default function SEOConsultingPage({ params: { locale } }: Props) {
  setRequestLocale(locale);
  return <ServicePage content={content} />;
}
