import type { Metadata } from "next";
import Link from "next/link";
import { setRequestLocale } from "next-intl/server";
import type { FinderRow } from "@/components/PackageFinder";
import type { TrainingModule } from "@/components/TrainingCards";
import TrainingPage, { body, Fold, Rows, waLink, type TrainingContent } from "@/components/TrainingPage";
import { inlineLink } from "@/components/services/ServicePage";
import { trainingPackagesEn } from "@/lib/training";
import { ogImage } from "@/lib/og-image";

const URL_TR = "https://tonguckaracay.com/ai-egitimi";
const URL_EN = "https://tonguckaracay.com/en/ai-training";
const CONTACT = "/en/contact?topic=ai-training";

const title = "AI Training for Employees & Teams | Tonguç Karaçay";
const description =
  "Hands-on AI training for employees, teams and solo professionals. Four standalone packages, taught on your own work, live online or on site. No coding needed.";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: URL_EN,
    languages: { tr: URL_TR, en: URL_EN, "x-default": URL_EN },
  },
  openGraph: { images: [ogImage.en], title, description, url: URL_EN, type: "website" },
};

// Hours are estimates; to be measured with the first group (docs/seo/ROADMAP.md, R-44).
const modules: Record<string, TrainingModule[]> = {
  ofis: [
    { title: "From meeting notes to a proposal", desc: "Turn rough notes into a summary and a task list, then into a proposal, a slide deck or a client email, one section at a time.", result: "a draft proposal or deck from your own work" },
    { title: "Competitor research you can trust", desc: "Have AI compare what your competitors offer, then check every line against the page it came from.", result: "a comparison table with a source for each claim" },
    { title: "Spreadsheets, reports and invoices", desc: "Clean up a messy sheet, pull line items from sample invoices and catch the rows AI misread.", result: "a report template you can refresh each month" },
  ],
  icerik: [
    { title: "A month of social posts", desc: "Write a one-page brand sheet, then turn a single topic into posts for the channels you use.", result: "a one-month calendar with draft copy" },
    { title: "Product photos and ad creative", desc: "Clean up a phone photo and prepare several image and copy options for an ad. The product is never shown as something it is not.", result: "ad drafts you can compare side by side" },
    { title: "Promo video, voiceover and Reels", desc: "Make a short video from text or photos, cut clips from a longer recording and add captions.", result: "your first video, ready to post" },
  ],
  otomasyon: [
    {
      title: "Drafting customer replies",
      desc: (
        <>
          Sort incoming questions by type and draft answers from information you have approved. The <Link href="/en/ai-agent-customer-service-automation" className={inlineLink}>AI customer service guide</Link> covers the details.
        </>
      ),
      result: "reply templates and a drafting workflow",
    },
    { title: "An assistant that knows your business", desc: "Load approved documents, then teach the assistant to say so when it does not know the answer.", result: "an assistant tested with your own questions" },
    { title: "Automating a weekly task", desc: "Break one job you repeat every week into steps that pause for your approval, and connect them to the tools you already use.", result: "a workflow you start with one command" },
  ],
  web: [
    { title: "Build a site and update it by chat", desc: "Have AI build your website and check it on a phone. Then set up a flow that changes the text when you send a Telegram message. Nothing goes live until you approve it.", result: "a website that is ready to publish" },
    { title: "Getting found on Google and in ChatGPT", desc: "Write a sourced article, then turn your rules for search (SEO) and AI answers (GEO) into a skill: an instruction file that makes AI follow the same rules every time.", result: "a checked article and your own SEO and GEO skill" },
    { title: "A small app without code", desc: "Describe what you want in plain English, an approach known as vibe coding, and get a simple tool such as a quote calculator or an intake form.", result: "a simple tool that works" },
  ],
};
const totalHours = trainingPackagesEn.reduce((sum, p) => sum + p.hours, 0);

const pick = (...ids: string[]) => ids.map((id) => {
  const { title: name, result, hours } = trainingPackagesEn.find((p) => p.id === id)!;
  return { id, title: name, result, hours };
});

const finder: FinderRow[] = [
  { who: "Local shop, café or salon", packs: pick("icerik"), note: "Add Website Workshop if you also need a site you can update yourself.", check: "product and service claims, and that photos match what customers get" },
  { who: "Online store", packs: pick("icerik", "otomasyon"), check: "product specs, shipping promises and customer replies" },
  { who: "Real estate agency", packs: pick("icerik", "otomasyon"), check: "listing facts, fair wording and client data" },
  { who: "Accounting or consulting firm", packs: pick("ofis"), check: "every figure; we work with sample files, not client documents" },
  { who: "Clinic or healthcare practice", packs: pick("ofis", "otomasyon"), check: "a clinician approves medical content and patient data stays out of the tools" },
  { who: "Agency or software company", packs: pick("web", "otomasyon"), check: "sources and client sign-off" },
  { who: "Freelancer", packs: [], note: "Think of the task that took most of your time this week and start with the package that teaches it.", check: "your own final read before anything goes out" },
];

const faqs = [
  { question: "Do employees need technical skills?", answer: "No. The training starts from zero and needs no coding. Being comfortable with a computer and having time to practice between sessions is enough." },
  { question: "How long does the training take?", answer: "Office Essentials takes about 4 hours, Content Studio 6, AI Assistant 6 and Website Workshop 8, so all four take about 24 hours. For a team program, the length depends on group size and the tasks you choose, and we set it after the first call." },
  { question: "Is it online or in person?", answer: "Both are possible. Individual sessions run live online or in person and are recorded. Team programs are scheduled around how your company works." },
  { question: "Who from the company should attend?", answer: "The people who do the chosen task every day, together with the manager who signs off the result. A session for managers alone does not show how the daily work will change." },
  { question: "Do we need paid AI subscriptions?", answer: "For some modules, yes. Most writing, slide and planning work can be tried on free plans. Some website, video and automation tools need a paid plan, and subscriptions are not included in the training. Working with company data may call for a business account. We agree on what you actually need before the start." },
  { question: "Our industry is not on the list. Can we still join?", answer: "Yes. The core of the program does not depend on the industry, because the examples come from your own work. We check the fit together on the first call." },
  { question: "What do we keep after the training?", answer: "The work you produced in the modules, a prompt library built around your tasks, tested workflow drafts and written rules for data and review that the team can follow." },
];

const schemas = [
  {
    "@context": "https://schema.org",
    "@type": "Service",
    url: URL_EN,
    name: "AI Training for Employees and Teams",
    description: "Hands-on AI training and mentoring for teams of five or more, taught on each department's own tasks.",
    serviceType: "Corporate AI training",
    provider: { "@type": "Person", name: "Tonguç Karaçay", url: "https://tonguckaracay.com" },
  },
  {
    "@context": "https://schema.org",
    "@type": "Course",
    url: `${URL_EN}#individual`,
    name: "AI Training for Individuals",
    description: "Four standalone packages of hands-on AI training for freelancers and business owners, about 24 hours in total.",
    inLanguage: "en",
    provider: { "@type": "Person", name: "Tonguç Karaçay", url: "https://tonguckaracay.com" },
    hasCourseInstance: { "@type": "CourseInstance", courseMode: ["Online", "Onsite"], courseWorkload: "PT24H", instructor: { "@type": "Person", name: "Tonguç Karaçay" } },
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: "en",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })),
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://tonguckaracay.com/en" },
      { "@type": "ListItem", position: 2, name: "AI Training", item: URL_EN },
    ],
  },
];

const content: TrainingContent = {
  locale: "en",
  contact: CONTACT,
  home: { href: "/en", label: "Home", navLabel: "Breadcrumb" },
  crumb: "AI Training",
  h1: "Hands-on AI training for your employees",
  lead: "Each module takes one real task and finishes it with AI, start to end. For teams and individuals, live online or on site.",
  primaryCta: "Book a call",
  whatsappCta: "Message on WhatsApp",
  waGeneral: "Hi, I'd like to know more about the AI training.",
  waPackage: (name) => `Hi, I'd like to know more about the ${name} package.`,
  facts: ["4 standalone packages", "No coding needed", "Taught on your own work"],
  heroAlt: "Tonguç Karaçay speaking at a microphone",
  trainerAlt: "Tonguç Karaçay sketching on a tablet",
  titles: { audience: "Who is it for?", packages: "Four AI training packages", finder: "Which package fits you?", steps: "How the training works", trainer: "Who runs the training?", faq: "Questions and answers", reading: "Read first" },
  ids: { packages: "packages", finder: "find-a-package", steps: "how-it-works", faq: "details" },
  audiences: [
    {
      id: "corporate", title: "For my team", lead: "When a whole group needs to change how it works.",
      items: ["Teams of 5 or more", "Built on each department's own tasks", "Working sessions plus mentoring", "Written data and review rules for your company", "Length and format agreed with you"],
      cta: "Ask about team training", href: CONTACT,
    },
    {
      id: "individual", title: "For myself", lead: "When one person wants to get their own work done faster.",
      items: ["Freelancers and business owners", "Any package, from 4 to 8 hours", "Live sessions, with recordings to keep", "Examples from your work and a prompt library", "No cohort dates; we pick the start together"],
      cta: "Ask about individual training", href: waLink("Hi, I'd like to know more about individual AI training."),
    },
  ],
  packagesLead: `Pick the one you need. There is no fixed order and no prerequisite. All four together take about ${totalHours} hours.`,
  packagesNote: "Every package opens with a short introduction: writing clear prompts, spotting made-up answers and setting data rules. If you take more than one, we skip the repeat. Some tools need a paid plan, which is not included; you get the list in writing before we start.",
  modules,
  finderLead: "Choose the closest match to see where to start.",
  finder,
  steps: [
    { title: "First call", photo: "1495474472287-4d71bcdd2085", desc: "We talk through your work and your goal. If training is not the answer, I will say so." },
    { title: "Program", photo: "1585435465945-bef5a93f8849", desc: "Together we choose the tasks and examples to work on." },
    { title: "Working sessions", photo: "1516387938699-a93567ec168e", desc: "You do not watch slides. You do your own work in the session." },
    { title: "Mentoring", photo: "", desc: "When you get stuck in daily work, we solve it together." },
  ],
  trainer: (
    <>
      <p>
        I do. I am Tonguç Karaçay, and I have worked in digital products, user experience and digital marketing for more than 26 years. At eva.guru I led the user experience work on an AI-powered advertising automation platform.
      </p>
      <p>
        I use what I teach in my own products: <Link href="/en/ai-projects/auditpro" className={inlineLink}>AuditPro</Link> and <Link href="/en/ai-projects/hastaonay" className={inlineLink}>hastaOnay</Link>, a digital consent system for clinics, were built this way. You can read more <Link href="/en/about" className={inlineLink}>about me</Link> or see <Link href="/en/case-studies" className={inlineLink}>selected work</Link>.
      </p>
    </>
  ),
  reading: [
    { href: "/en/ai-tools-small-business-owners-training", label: "AI tools and training for small business owners" },
    { href: "/en/ai-tools-and-use-cases-complete-guide", label: "AI tools and what they are good for" },
    { href: "/en/what-is-ai-agent-digital-marketing-guide", label: "What is an AI agent?" },
  ],
  faqs,
  definition: (
    <Fold title="What is AI training for employees?" open>
      <div className={`space-y-4 ${body}`}>
        <p>
          AI training for employees teaches people to use AI tools safely in the job they already do. It differs from a general course because the examples, the tools and the rules come from the company itself.
        </p>
        <p>
          A good program settles three questions: which tool is used for which task, what information never goes into it, and who checks the result.
        </p>
      </div>
    </Fold>
  ),
  details: (
    <>
      <Fold title="What does each department work on?">
        <Rows
          items={[
            { title: "Marketing", desc: "Blog, social and ad drafts, plus a content calendar. A person checks brand voice, product facts and ad claims." },
            { title: "Sales", desc: "Call summaries, proposals and follow-up emails. A person checks prices, terms and promises." },
            { title: "Customer support", desc: "Draft answers based on approved documents. A person checks accuracy, tone and personal data." },
            { title: "HR", desc: "Job posts, onboarding documents and announcements. A person checks for biased wording, and hiring decisions are never left to AI." },
            { title: "Operations", desc: "Meeting notes turned into task lists, and report summaries. A person checks owners, dates and figures." },
            { title: "E-commerce", desc: "Product descriptions and category copy in several versions. A person checks specs and restricted claims." },
          ]}
        />
      </Fold>
      <Fold title="Can employees put company data into AI tools?">
        <div className={`space-y-4 ${body}`}>
          <p>
            Not before there is a rule for it. Customer files, employee records and trade secrets should stay out until the company has decided which tool and which account are allowed. We write those limits with your team during the training, and the exercises use made-up or anonymized data.
          </p>
          <p>
            The account type matters. <a href="https://openai.com/enterprise-privacy/" className={inlineLink}>OpenAI</a>, <a href="https://privacy.claude.com/en/articles/7996868-is-my-data-used-for-model-training" className={inlineLink}>Anthropic</a> and <a href="https://knowledge.workspace.google.com/admin/gemini/generative-ai-in-google-workspace-privacy-hub" className={inlineLink}>Google Workspace</a> state that they do not use business customers&apos; data to train their models without permission. Personal accounts have different terms.
          </p>
          <p>
            The training is not legal advice. If you handle health records or personal data covered by privacy law, settle the rules with your own counsel first.
          </p>
        </div>
      </Fold>
      <Fold title="How do we know the training worked?">
        <p className={body}>
          Do the same kind of task before and after the training, with similar examples, and compare. Satisfaction scores alone do not show it.
        </p>
        <Rows
          items={[
            { title: "Time to finish", desc: "Including checking and corrections, compared with before." },
            { title: "Edits needed", desc: "Which parts people had to change, and why." },
            { title: "Errors", desc: "Wrong facts, missing sources or off-brand wording." },
            { title: "Data rules", desc: "Whether anything was entered that should not have been." },
          ]}
        />
      </Fold>
      <Fold title="Training or consulting?">
        <div className={`space-y-4 ${body}`}>
          <p>
            Choose training if your team will do the building. If you want the process set up, connected and maintained for you, <Link href="/en/services/ai-solutions" className={inlineLink}>AI automation consulting</Link> is the better fit.
          </p>
          <p>
            If you only want the basics, try a free online course first. This training suits people who will make time to apply it at work, and it does not promise income or guaranteed results.
          </p>
        </div>
      </Fold>
    </>
  ),
  closing: {
    title: "Let's start with your team's work",
    text: "Tell me how many people would join, which departments they are in and which task takes the most time. We will work out together whether the training fits.",
    cta: "Talk about your team",
    wa: "Hi, I'd like to talk about AI training for our team.",
  },
  updated: "Last updated: December 26, 2026",
  schemas,
};

export default function AiTrainingPage({ params }: { params: { locale: string } }) {
  setRequestLocale(params.locale);
  return <TrainingPage c={content} />;
}
