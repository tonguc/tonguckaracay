import { Metadata } from "next";
import Link from "next/link";
import { setRequestLocale } from "next-intl/server";
import { ogImage } from "@/lib/og-image";
import ServicePage, { inlineLink, type ServicePageContent } from "@/components/services/ServicePage";

const url = "https://tonguckaracay.com/en/services/geo-optimization";
const title = "Generative Engine Optimization (GEO) Services";
const description =
  "GEO services that start with measurement: see how ChatGPT, Gemini, Perplexity and Google AI answer your buyers' questions, then fix what keeps you out.";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: url,
    languages: {
      tr: "https://tonguckaracay.com/hizmetler/geo-optimizasyonu",
      en: url,
      "x-default": url,
    },
  },
  openGraph: { images: [ogImage.en], title, description, type: "website", url },
};

const content: ServicePageContent = {
  id: "geo",
  locale: "en",
  url,
  home: { label: "Home", href: "/en", url: "https://tonguckaracay.com/en" },
  breadcrumb: "GEO Optimization",
  h1: "Generative Engine Optimization (GEO) Services",
  lead: "When a buyer asks ChatGPT, Gemini or Google which provider to choose, who gets named? I measure that first. Then we fix the access, content and brand information problems that keep you out of the answer.",
  cta: "Request a free pre-audit",
  processCta: "See the process",
  proof: "26+ years in digital · Remote work with international clients · One plan with SEO",
  answer: {
    title: "What do GEO services include?",
    body: (
      <>
        <p>
          Generative engine optimization (GEO) services help a brand get found, described correctly and cited in AI-generated answers. The work covers measurement, crawl access, content, brand information and the third-party pages that AI tools cite.
        </p>
        <p>
          GEO builds on SEO. To appear as a link in Google&apos;s AI features, a page must be{" "}
          <a href="https://developers.google.com/search/docs/appearance/ai-features" className={inlineLink}>indexed and eligible to be shown with a snippet</a>, and the site must not be excluded in Search Console&apos;s generative AI setting. Google asks for no special schema or AI text file.
        </p>
      </>
    ),
  },
  compare: {
    title: "SEO vs. GEO: what changes",
    intro: "Both use the same site and the same content. The goal and the way you measure it are different.",
    head: ["", "SEO", "GEO"],
    rows: [
      ["Goal", "Rank high and earn the click", "Be named and cited inside the answer"],
      ["Unit of work", "Keyword and page", "A buyer's question and the passage that answers it"],
      ["Off-site signals", "Links to your pages", "Links, plus accurate coverage on sites AI tools cite"],
      ["Metrics", "Rankings, impressions, clicks", "Mention rate, citation rate, AI referral visits"],
      ["Variability", "Rankings can shift from day to day", "The same prompt can give two different answers"],
    ],
  },
  scope: {
    title: "What I work on",
    intro: "Few projects need everything here. The baseline decides what comes first.",
    items: [
      { title: "AI visibility baseline", desc: "We agree on the unbranded questions your buyers ask. I run them in ChatGPT, Gemini, Perplexity and Google, and record who gets recommended and which pages get cited." },
      {
        title: "Crawl and index access",
        desc: (
          <>
            I check whether key pages are indexed and whether search bots can reach them. OpenAI lets you{" "}
            <a href="https://developers.openai.com/api/docs/bots" className={inlineLink}>control OAI-SearchBot and GPTBot separately</a>, so you can opt out of model training and stay eligible for ChatGPT search.
          </>
        ),
      },
      { title: "Content built around questions", desc: "Service, product and comparison pages get rewritten so the answer comes first, the conditions are clear and every figure has a source. Important questions with no page get one planned." },
      { title: "Consistent brand facts", desc: "Your name, category, locations and experts should read the same on your site, your profiles and industry directories. I list the conflicts and the order to fix them in." },
      { title: "Third-party sources", desc: "If review sites, trade press or directories are what gets cited in your category, we plan a real, accurate presence there. No paid reviews and no manufactured mentions." },
      {
        title: "Structured data, in proportion",
        desc: (
          <>
            Schema should match what the page shows. I don&apos;t sell it as a shortcut: in a{" "}
            <a href="https://arxiv.org/abs/2609.35077" className={inlineLink}>2026 study of about 2 million AI citations in B2B SaaS</a>, it showed no reliable benefit once site-level differences were controlled for.
          </>
        ),
      },
    ],
  },
  process: {
    title: "How a GEO project runs",
    intro: "Each step ends with something you can use, so you can stop or continue based on what it shows.",
    steps: [
      { title: "Pre-audit", desc: "Send your URL and your goal. I reply in writing with the biggest opportunities I see across SEO, AI visibility and conversion." },
      { title: "Question set and baseline", desc: "You approve the questions. I run each one several times per tool and log the answers with dates. You get the baseline table." },
      { title: "Priorities", desc: "Gaps are ranked by business impact and effort. You get a work list that says which page changes and why." },
      { title: "Implementation", desc: "Access and indexing problems come first, then content, then off-site work. You approve copy before it goes live." },
      { title: "Re-measurement", desc: "I rerun the same questions with the same method and report what moved and what didn't." },
    ],
  },
  measure: {
    title: "How results are measured",
    intro: "One ChatGPT screenshot proves nothing, because answers vary from run to run. I repeat each question and report a rate, such as “named in 3 of 10 runs.”",
    items: [
      { title: "Mention rate", desc: "The share of runs in which the answer names your brand." },
      { title: "Citation rate", desc: "The share of runs in which the answer links to your site. It is tracked separately, because you can have one without the other." },
      { title: "Accuracy", desc: "Whether what the answer says about your services, locations and prices is true." },
      { title: "Visits and leads", desc: "Referral visits from AI tools, Search Console data, and the inquiries that follow." },
    ],
    note: (
      <>
        Nobody can guarantee a place in an AI answer. OpenAI itself says{" "}
        <a href="https://help.openai.com/en/articles/9237897-chatgpt-search" className={inlineLink}>placement in ChatGPT search is not guaranteed</a>. What I commit to is an open method and a clear record of the work.
      </>
    ),
  },
  fit: {
    title: "Is GEO right for you now?",
    yesTitle: "A good fit",
    yes: [
      "B2B, SaaS and professional services firms whose buyers build a shortlist before they call",
      "E-commerce brands in categories people compare in detail",
      "Companies that rank on Google but see only competitors in AI answers",
      "Teams with an SEO lead or agency who need measurement and priorities",
    ],
    noTitle: "Start somewhere else first",
    no: [
      "Key pages aren't indexed or the site has serious technical problems: fix SEO first",
      "Your site doesn't make clear what you sell and to whom: fix the offer pages first",
      "You need leads within weeks: paid search may be the better first step",
    ],
  },
  cost: {
    title: "What affects the cost?",
    intro: "I quote per project, based on scope. These change the price most:",
    factors: [
      "How many questions, AI tools and markets we measure",
      "How many pages need rewriting or creating",
      "The site's technical condition, and who implements the changes",
      "Whether you want a one-time audit or ongoing tracking",
    ],
    note: "If SEO work is already under way, one shared plan avoids paying twice for work on the same page.",
  },
  about: {
    title: "Who you work with",
    body: (
      <>
        <p>I&apos;m Tonguç Karaçay. I have worked in digital product, UX and growth for more than 26 years. You deal with me directly, not an account manager.</p>
        <p>
          I treat GEO as part of <Link href="/en/services/seo-consulting" className={inlineLink}>SEO consulting</Link> and user experience. A citation is worth little if the page behind it doesn&apos;t help the visitor decide.
        </p>
        <p>
          See <Link href="/en/about" className={inlineLink}>my background and the brands I&apos;ve worked with</Link>, or browse the <Link href="/en/case-studies" className={inlineLink}>case studies</Link>.
        </p>
      </>
    ),
  },
  faqTitle: "Frequently asked questions",
  faqs: [
    { question: "Does GEO replace SEO?", answer: "No. AI tools also draw on web pages, and a page that can't be found or indexed has little chance of being cited. GEO adds question-level measurement, clearer answers and third-party sources to the SEO work." },
    { question: "How long do GEO services take to show results?", answer: "There is no reliable fixed timeline. Access problems can be fixed fairly quickly. Content changes depend on when pages are crawled again, and off-site work depends on other publishers. That is why the project starts with a baseline and repeats the same measurement." },
    { question: "Can you guarantee that ChatGPT will recommend us?", answer: "No, and be careful with anyone who does. AI answers change between runs, and no outside consultant controls which sources a tool selects. The work can remove obstacles and strengthen the evidence about your brand." },
    { question: "Do we need an llms.txt file?", answer: "Not for Google. Google says no special AI text file is needed to appear in its AI features. It won't hurt your Google visibility, but it won't fix access, content or brand information problems." },
    { question: "Can you work with our in-house team or SEO agency?", answer: "Yes. I can handle the measurement and the priorities while your team or agency implements. We agree in writing at the start who changes what." },
  ],
  reading: {
    title: "Prefer to start on your own?",
    links: [
      { href: "/en/what-is-geo-generative-engine-optimization", label: "What GEO is and how to do it" },
      { href: "/en/how-to-get-cited-in-chatgpt", label: "How to get cited by ChatGPT" },
      { href: "/en/ai-seo-strategy-implementation-guide", label: "AI SEO strategy implementation guide" },
    ],
  },
  final: {
    title: "Find out where you stand in AI answers",
    body: "Send me your URL and your goal. Within a few business days you get the biggest opportunities in writing, and you decide what happens next.",
    email: "Send an email",
  },
  reviewed: { label: "Last updated: December 26, 2026", iso: "2026-12-26" },
  service: {
    name: "Generative Engine Optimization (GEO) Services",
    description: "Consulting that measures and improves how brands appear in answers from ChatGPT, Gemini, Perplexity and Google's AI features.",
    areaServed: "Worldwide",
    type: "Generative Engine Optimization",
  },
};

type Props = { params: { locale: string } };

export default function GeoOptimizationPage({ params: { locale } }: Props) {
  setRequestLocale(locale);
  return <ServicePage content={content} />;
}
