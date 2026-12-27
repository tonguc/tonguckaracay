import { Metadata } from "next";
import Link from "next/link";
import { setRequestLocale } from "next-intl/server";
import { ogImage } from "@/lib/og-image";
import ServicePage, { inlineLink, type ServicePageContent } from "@/components/services/ServicePage";

const title = "UX Consultant & UI/UX Design Services | Tonguç Karaçay";
const description =
  "Freelance UX consultant for websites, apps and online stores: UX audits, usability testing and interface design. Start with a free written pre-audit.";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "https://tonguckaracay.com/en/services/ui-ux-design",
    languages: {
      tr: "https://tonguckaracay.com/hizmetler/ui-ux-tasarim",
      en: "https://tonguckaracay.com/en/services/ui-ux-design",
      "x-default": "https://tonguckaracay.com/en/services/ui-ux-design",
    },
  },
  openGraph: {
    images: [ogImage.en],
    title,
    description,
    type: "website",
    url: "https://tonguckaracay.com/en/services/ui-ux-design",
  },
};

const content: ServicePageContent = {
  id: "ux",
  locale: "en",
  url: "https://tonguckaracay.com/en/services/ui-ux-design",
  home: { label: "Home", href: "/en", url: "https://tonguckaracay.com/en" },
  breadcrumb: "UX Consulting & UI/UX Design",
  h1: "UX Consultant for Websites, Apps and Online Stores",
  lead: "I find where people get stuck in your product, show you why, and design the screens that fix it. Hire me for an audit, a redesign, or hands-on UI/UX design through developer handoff.",
  cta: "Request a free pre-audit",
  processCta: "See the process",
  proof: "26+ years in digital · You work with the person doing the design · Remote, based in Istanbul",
  answer: {
    title: "What does a UX consultant do?",
    body: (
      <>
        <p>
          A UX consultant studies how people use a website or app, identifies what stops them from finishing a task, and recommends changes in priority order. The work can end with a written report or continue into wireframes, interface design and testing.
        </p>
        <p>
          Bring one in when the symptoms are clear but the cause isn&apos;t: carts are abandoned, trial users disappear, or support keeps answering the same &ldquo;where do I find…&rdquo; question.
        </p>
      </>
    ),
  },
  compare: {
    title: "UX consultant vs UX designer",
    intro: "Titles overlap, and many people do both. The useful difference is what you are buying: a decision or a set of screens.",
    head: ["", "UX consultant", "UX designer"],
    rows: [
      ["Starts with", "A business problem", "A defined feature or product"],
      ["Main output", "Diagnosis, priorities, direction", "Flows, wireframes, interface, prototype"],
      ["Typical engagement", "Audit or advisory project", "Design project or embedded role"],
      ["Best when", "You don't know what to fix first", "You know what must be built"],
      ["Watch out for", "Reports nobody implements", "Polished screens for the wrong problem"],
    ],
  },
  scope: {
    title: "UX consulting and design services",
    intro: "Take one piece or run them in sequence. I do both sides, so findings don't get lost between a report and the design file.",
    items: [
      { title: "UX audit", desc: "A walk through your key pages and flows, with a screenshot, the likely cause and a recommended fix for each issue. Problems that block a purchase or signup come first." },
      { title: "User research", desc: "Interviews, surveys and usage data to learn what customers are trying to get done. Where evidence is missing, I label the assumption instead of hiding it." },
      { title: "Conversion improvements", desc: "Clearer offers, shorter forms and better product and checkout pages. If you have the traffic, changes can be A/B tested; if you don't, usability tests teach you more." },
      { title: "Interface design and prototypes", desc: "Responsive screens in Figma with a clickable prototype your team can try before any code is written." },
      {
        title: "Usability testing",
        desc: (
          <>
            Watch real people attempt real tasks. Nielsen Norman Group recommends <a href="https://www.nngroup.com/articles/why-you-only-need-to-test-with-5-users/" className={inlineLink}>small rounds of no more than five users</a>, with more participants when your audiences are very different from each other.
          </>
        ),
      },
      { title: "Design systems and handoff", desc: "Reusable components, empty and error states, and notes developers can build from. I review the implemented screens against the design." },
    ],
  },
  process: {
    title: "How a UX project works",
    intro: "You get something usable at every stage, and you can stop after any of them.",
    steps: [
      { title: "Free pre-audit", desc: "Send a URL and the action you want more people to take. I reply in writing with the biggest issues I can see from outside." },
      { title: "Define success", desc: "We pick one primary metric, record today's value, and agree on which users matter most." },
      { title: "Find the friction", desc: "I review analytics, recordings if you have them, support questions and the interface itself. Output: a ranked list of problems with evidence." },
      { title: "Design and test", desc: "Fixes go from wireframe to prototype. We test the risky ones with users before they reach your developers." },
      { title: "Handoff and follow-up", desc: "Your team builds, I answer questions and check the result. Then we compare the metric with the baseline." },
    ],
  },
  measure: {
    title: "How do you measure better UX?",
    intro: "Pick the number before the redesign, not after it. Good candidates are:",
    items: [
      { title: "Completion rate", desc: "The share of people who start a signup, booking or checkout and finish it." },
      { title: "Drop-off step", desc: "The screen where most of them leave." },
      { title: "Task success", desc: "How many test participants complete a task without help." },
      { title: "Support volume", desc: "How often customers have to ask how something works." },
    ],
    note: "I don't promise a percentage uplift. Pricing, traffic quality and seasonality move conversion too, which is why the comparison period has to be chosen carefully.",
  },
  extra: [
    {
      title: "Selected work",
      intro: "These are team projects I contributed to. Screens for BMW Service, Network Hardwares and Kayseri Cüzdan are in the case studies.",
      items: [
        { title: "BMW Service app", desc: "Brought service booking, dealer selection and vehicle information into one mobile experience, with a step-by-step path from service need to appointment." },
        { title: "Network Hardwares", desc: "Shopify store architecture, categories and purchasing experience for a US electronics retailer, plus planning for AI-assisted product discovery." },
        { title: "eva.guru", desc: "Led UX/UI for an AI-powered Amazon advertising platform: bidding, campaign analytics and decision-support screens." },
        { title: "Kayseri Cüzdan", desc: "A municipal digital wallet with balance, cards and recent transactions on one screen, QR-code money transfers and a short sign-up flow." },
      ],
    },
    {
      title: "Questions to ask before hiring a freelance UX consultant",
      intro: "A portfolio shows taste. These answers show judgment.",
      items: [
        { title: "What was your part in this project?", desc: "Large products are team efforts. Look for a specific answer, not credit for everything." },
        { title: "What did research make you change?", desc: "If nothing ever changed, the research was decoration." },
        { title: "What happens after the report?", desc: "Ask who turns findings into tickets and who checks the build." },
        { title: "Which files will we own?", desc: "Editable design files, components and research notes should be yours at the end." },
      ],
    },
  ],
  fit: {
    title: "Is UX consulting the right next step?",
    yesTitle: "It makes sense when",
    yes: [
      "Traffic is healthy but signups, leads or orders are not",
      "You are planning a redesign and want evidence before spending on it",
      "You have developers but no senior designer",
      "A complex tool confuses new users",
    ],
    noTitle: "Look elsewhere first when",
    no: [
      "Almost nobody visits the site yet: solve traffic first",
      "You need a logo or brand identity only",
      "You want a full-time, on-site designer: hire one instead",
    ],
  },
  cost: {
    title: "How much does a UX consultant cost?",
    intro: "I quote a fixed scope after the pre-audit rather than publishing an hourly rate. The price depends mostly on:",
    factors: [
      "The number of distinct flows and screens, not pages",
      "Whether research and usability testing are included",
      "Web only, or web and mobile app",
      "An audit alone, or design through handoff",
    ],
    note: "Coding isn't included. I work with your developers or help you find some.",
  },
  about: {
    title: "Who you work with",
    body: (
      <>
        <p>
          I&apos;m Tonguç Karaçay, a UX consultant and product designer based in Istanbul. Over 26+ years I have worked on web and mobile products for Turkish Airlines, BMW, MINI and Land Rover, high-traffic news sites, and two US technology companies.
        </p>
        <p>
          I also do <Link href="/en/services/seo-consulting" className={inlineLink}>SEO consulting</Link>, so a redesign plan includes the URLs and content your search traffic depends on.
        </p>
        <p>
          See the <Link href="/en/case-studies" className={inlineLink}>case studies</Link> or read <Link href="/en/about" className={inlineLink}>more about me</Link>.
        </p>
      </>
    ),
  },
  faqTitle: "Frequently asked questions",
  faqs: [
    { question: "Can I hire you for a UX audit only?", answer: "Yes. You get a ranked list of issues with evidence and recommended fixes, and your own team can implement it." },
    { question: "How long does a UX project take?", answer: "It depends on the number of flows, how much research is needed and how quickly feedback arrives. A focused audit is much shorter than a full product design. You get a dated plan once the scope is agreed." },
    { question: "Do you work in our time zone?", answer: "I am in Istanbul (UTC+3) and work remotely. We agree on fixed overlap hours for calls, and the rest runs in writing and in Figma comments." },
    { question: "Will a redesign hurt our SEO?", answer: "It can if URLs, headings or content change without a plan. Map old pages to new ones and set up redirects before launch, not after traffic drops." },
  ],
  reading: {
    title: "Prefer to learn first?",
    links: [
      { href: "/en/what-is-ui-ux-designer-how-do-they-work", label: "What UI/UX designers do" },
      { href: "/en/ai-ui-design-tools", label: "AI UI design tools compared" },
      { href: "/en/ai-user-research-automation-tools", label: "AI tools for user research" },
    ],
  },
  final: {
    title: "Show me where people get stuck",
    body: "Send your URL and the action that matters most. Within a few business days you get my first observations in writing.",
    email: "Send an email",
  },
  service: {
    name: "UX Consulting and UI/UX Design Services",
    description: "UX audits, user research, conversion improvements, interface design, prototypes, usability testing and developer handoff.",
    type: "UX consulting",
    areaServed: "Worldwide",
  },
  reviewed: { label: "Last updated: December 26, 2026", iso: "2026-12-26" },
};

type Props = { params: { locale: string } };

export default function UIUXDesignPage({ params: { locale } }: Props) {
  setRequestLocale(locale);
  return <ServicePage content={content} />;
}
