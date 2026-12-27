import { Metadata } from "next";
import Link from "next/link";
import { setRequestLocale } from "next-intl/server";
import { ogImage } from "@/lib/og-image";
import ServicePage, { inlineLink, type ServicePageContent } from "@/components/services/ServicePage";

const title = "AI Consultant for Small Business | AI Automation";
const description =
  "AI consultant for small business: find the tasks worth automating, test a measured pilot, then connect it to your tools. Get a free written pre-audit.";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "https://tonguckaracay.com/en/services/ai-solutions",
    languages: {
      tr: "https://tonguckaracay.com/hizmetler/yapay-zeka-cozumleri",
      en: "https://tonguckaracay.com/en/services/ai-solutions",
      "x-default": "https://tonguckaracay.com/en/services/ai-solutions",
    },
  },
  openGraph: {
    images: [ogImage.en],
    title,
    description,
    type: "website",
    url: "https://tonguckaracay.com/en/services/ai-solutions",
  },
};

const content: ServicePageContent = {
  id: "ai",
  locale: "en",
  url: "https://tonguckaracay.com/en/services/ai-solutions",
  home: { label: "Home", href: "/en", url: "https://tonguckaracay.com/en" },
  breadcrumb: "AI Consulting & Automation",
  h1: "AI Consultant for Small Business",
  lead: "I look at the repetitive work in your business, tell you which parts are worth automating, and build a small pilot to prove it. If the numbers hold up, we connect it to the tools you already use.",
  cta: "Request a free pre-audit",
  processCta: "See the process",
  proof: "Measured pilots · People approve what matters · Remote, based in Istanbul",
  answer: {
    title: "What does an AI automation consultant do?",
    body: (
      <>
        <p>
          An AI automation consultant maps how work gets done in a company, picks tasks where AI can save time without adding unacceptable risk, builds and tests a solution, and trains the team to run it. Choosing a tool is the smaller part of the job.
        </p>
        <p>
          A typical result is modest and useful: incoming emails are sorted, a reply is drafted from your own documents, and a person reviews it before it goes out.
        </p>
        <p>
          <strong className="font-semibold text-ink">Consulting or AI training?</strong> Choose consulting if you want a workflow analyzed and built with you. If your team wants to do the building, start with <Link href="/en/ai-training" className={inlineLink}>AI training</Link>.
        </p>
      </>
    ),
  },
  compare: {
    title: "What does the consulting engagement deliver?",
    intro: "Each stage ends with something you can check. The next stage starts only when the current one passes.",
    head: ["Stage", "What you receive", "How you know it's done"],
    rows: [
      ["Discovery", "Process map, data used, list of risks", "Pilot, baseline, human review and exclusions are in writing"],
      ["Pilot", "A working prototype with clear limits", "Quality, time, errors and cost compared with the old way"],
      ["Integration", "System connections, permissions, failure handling", "Normal use, handover to a person and rollback all tested"],
      ["Handover", "Operating guide, training, monitoring plan", "Owner, spending limit and deletion rules agreed"],
    ],
  },
  scope: {
    title: "What small businesses can automate with AI",
    intro: "The best first project is usually dull: frequent, easy to check, and annoying to do by hand.",
    items: [
      {
        title: "Customer support",
        desc: (
          <>
            Assistants that answer routine questions from your approved content and pass the rest to a person. See how this works in the guide to <Link href="/en/ai-agent-customer-service-automation" className={inlineLink}>AI customer service automation</Link>.
          </>
        ),
      },
      { title: "Lead follow-up", desc: "New inquiries summarized, added to your CRM and matched with a draft reply. Your salesperson still decides what to offer." },
      { title: "Documents and inboxes", desc: "Pull details from invoices, applications or orders, flag what's missing, and route it to the right person." },
      { title: "Content drafts", desc: "Product descriptions, posts and newsletters drafted from your facts. I don't build pipelines that publish unchecked claims." },
      { title: "Reporting", desc: "Weekly summaries from several tools. Code does the arithmetic; the model writes the explanation." },
      { title: "Custom assistants and integrations", desc: "ChatGPT or Claude through their APIs, connected with n8n, Make or Zapier, or with custom code where those fall short." },
    ],
  },
  process: {
    title: "How an AI project runs",
    intro: "One process at a time. Ending a project after a failed pilot is a good outcome compared with rolling it out anyway.",
    steps: [
      { title: "Free pre-audit", desc: "Describe the task that eats the most time. I tell you in writing whether AI is a sensible fit." },
      { title: "Discovery", desc: "I sit down with the person who does the work and record steps, exceptions and time spent. If a simple rule solves it, I'll say so." },
      { title: "Pilot", desc: "We run a limited set of real examples and review every wrong answer." },
      { title: "Integration", desc: "A successful pilot connects to your CRM, email or calendar with only the permissions it needs." },
      { title: "Training and monitoring", desc: "Your team learns to use it, question it and switch it off. We track errors, quality and cost." },
    ],
  },
  measure: {
    title: "How do you know the automation pays off?",
    intro: "Record how long the task takes and how often it goes wrong before you start. Without that baseline, any claim about hours saved is a guess.",
    items: [
      { title: "Time per task", desc: "Including the minutes spent checking and correcting." },
      { title: "Correction rate", desc: "How many outputs a person has to change." },
      { title: "Handover rate", desc: "What the assistant couldn't handle, and why." },
      { title: "Cost per task", desc: "Model usage, automation tools and maintenance together." },
    ],
    note: (
      <>
        Model costs grow with usage. The <Link href="/en/claude-gpt-4-token-cost-comparison" className={inlineLink}>token cost guide</Link> shows how to estimate them.
      </>
    ),
  },
  extra: [
    {
      title: "Is a process ready for automation?",
      intro: "Four yes answers make a good pilot. Any no tells you what to fix first.",
      items: [
        { title: "Does it happen often?", desc: "A task you do twice a month rarely repays setup and upkeep." },
        { title: "Can you describe a correct result?", desc: "Take five past examples and write down the right answer. If two colleagues disagree, the rule isn't clear enough for software either." },
        { title: "Would someone catch a mistake?", desc: "Decisions involving money, health, legal matters or reputation need a responsible person at the end." },
        { title: "Is the information usable?", desc: "Outdated or scattered documents produce confident, wrong answers." },
      ],
    },
    {
      title: "What happens to your data?",
      intro: "We write down what goes where before anything is connected.",
      items: [
        { title: "Send less", desc: "Personal details the task doesn't need stay out of the workflow." },
        {
          title: "Model training",
          desc: (
            <>
              <a href="https://openai.com/enterprise-privacy/" className={inlineLink}>OpenAI</a> and <a href="https://privacy.claude.com/en/articles/7996868-is-my-data-used-for-model-training" className={inlineLink}>Anthropic</a> both say they don&apos;t train on business and API data by default. Consumer accounts can have different terms, so we check the actual account and settings.
            </>
          ),
        },
        { title: "Privacy law", desc: "GDPR compliance cannot be guaranteed by a tool setting alone, and the same goes for other privacy laws. Bring in your legal adviser when personal data is involved." },
        { title: "Access and rollback", desc: "The workflow gets the minimum permissions, and you know in advance who can stop it and how to return to the manual process." },
      ],
    },
  ],
  fit: {
    title: "Do you need an AI consultant?",
    yesTitle: "It makes sense when",
    yes: [
      "Your team answers the same questions or copies the same data every day",
      "You have tried AI tools but nothing stuck",
      "You want a contained first project, not a transformation program",
      "Someone on your side can explain the process and judge the results",
    ],
    noTitle: "Look elsewhere first when",
    no: [
      "A feature in software you already pay for does the job",
      "You want to build it yourselves: training is the better buy",
      "You need custom models trained from scratch: hire a machine learning team",
    ],
  },
  cost: {
    title: "How much does AI consulting cost?",
    intro: "I price a small pilot first. Anything after it is quoted on the results. The main factors:",
    factors: [
      "How many steps and exceptions the process has",
      "Systems to connect and data to clean up",
      "Monthly volume and the model needed",
      "Sensitivity of the data and approval steps",
      "Training and ongoing maintenance",
    ],
    note: "Model and automation tool fees are separate and billed to accounts in your name.",
  },
  about: {
    title: "Who you work with",
    body: (
      <>
        <p>
          I&apos;m Tonguç Karaçay, based in Istanbul, with 26+ years in digital products. At Network Hardwares I worked on AI-assisted product discovery and image generation workflows; at eva.guru I led UX/UI for an advertising automation platform.
        </p>
        <p>
          I also built my own product, AuditPro, with the help of AI. My background is product and UX, so I judge an automation by whether people still use it a month later.
        </p>
        <p>
          See the <Link href="/en/case-studies" className={inlineLink}>case studies</Link> or read <Link href="/en/about" className={inlineLink}>more about me</Link>.
        </p>
      </>
    ),
  },
  faqTitle: "Frequently asked questions",
  faqs: [
    { question: "Do we need technical staff?", answer: "No, many workflows can be built with low-code tools such as n8n, Make or Zapier. You do need one person who owns the process and reviews the results." },
    { question: "How long does an AI automation project take?", answer: "A narrow pilot can often be tested within a few weeks. Going live depends on data preparation, integrations and approvals, so you get a schedule after discovery." },
    { question: "What if the AI gives a wrong answer?", answer: "Some errors will happen. The scope is limited, answers are tied to approved content, uncertain cases go to a person, and conversations are reviewed regularly to reduce repeat mistakes." },
  ],
  reading: {
    title: "Prefer to learn first?",
    links: [
      { href: "/en/ai-training", label: "AI training for individuals and teams" },
      { href: "/en/ai-business-process-automation-tasks-worth-automating", label: "Which tasks are worth automating" },
      { href: "/en/ai-tools-small-business-owners-training", label: "AI tools for small business owners" },
    ],
  },
  final: {
    title: "Start with one task",
    body: "Tell me which repetitive job takes the most time and which systems you use. Within a few business days you get a written answer on whether it's worth automating.",
    email: "Send an email",
  },
  service: {
    name: "AI Automation Consulting for SMBs",
    description: "AI consulting for small businesses: process discovery, measured pilots, system integration, team training and maintenance.",
    type: "AI automation consulting",
    areaServed: "Worldwide",
  },
  reviewed: { label: "Last updated: December 26, 2026", iso: "2026-12-26" },
};

type Props = { params: { locale: string } };

export default function AISolutionsPage({ params: { locale } }: Props) {
  setRequestLocale(locale);
  return <ServicePage content={content} />;
}
