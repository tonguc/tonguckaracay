import { Metadata } from "next";
import Link from "next/link";
import { setRequestLocale } from "next-intl/server";
import { ogImage } from "@/lib/og-image";
import ServicePage, { inlineLink, type ServicePageContent } from "@/components/services/ServicePage";

const title = "Social Media Management Services and Consulting";
const description =
  "Social media management services and consulting: strategy, content, publishing and reports tied to inquiries. Compare options and get a free pre-audit.";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "https://tonguckaracay.com/en/services/social-media-management",
    languages: {
      tr: "https://tonguckaracay.com/hizmetler/sosyal-medya-yonetimi",
      en: "https://tonguckaracay.com/en/services/social-media-management",
      "x-default": "https://tonguckaracay.com/en/services/social-media-management",
    },
  },
  openGraph: {
    images: [ogImage.en],
    title,
    description,
    type: "website",
    url: "https://tonguckaracay.com/en/services/social-media-management",
  },
};

const content: ServicePageContent = {
  id: "social",
  locale: "en",
  url: "https://tonguckaracay.com/en/services/social-media-management",
  home: { label: "Home", href: "/en", url: "https://tonguckaracay.com/en" },
  breadcrumb: "Social Media Management",
  h1: "Social Media Management and Consulting Services",
  lead: "A clear plan, content you have approved, and a monthly answer to the question that matters: did it bring business? I can run your channels or coach the person who already does.",
  cta: "Request a free pre-audit",
  processCta: "See the process",
  proof: "26+ years in digital · Nothing posted without approval · Remote, based in Istanbul",
  answer: {
    title: "What do social media management services include?",
    body: (
      <>
        <p>
          Social media management services cover strategy, content creation, scheduling, replying to comments and messages, and reporting for a company&apos;s social accounts. The provider runs these tasks every month while you supply product knowledge, material and approval.
        </p>
        <p>
          Paid social is usually scoped separately, since it needs its own budget, tracking and tests.
        </p>
      </>
    ),
  },
  compare: {
    title: "Social media manager or social media consultant?",
    intro: "Hire management when nobody has time to produce. Hire a consultant when someone produces but the work lacks direction.",
    head: ["", "Management", "Consulting"],
    rows: [
      ["Who creates the content", "I do, you approve", "Your team does"],
      ["What you get", "Finished posts, replies, reports", "Strategy, reviews, coaching"],
      ["Your time", "Input and sign-off", "Production and posting"],
      ["Engagement", "Monthly", "One-off or periodic"],
      ["Fits", "Owner-led businesses without a marketer", "Teams with a content person"],
    ],
  },
  scope: {
    title: "What I can take on",
    intro: "Channels, formats and monthly volume go into the written scope, so nobody has to guess what a package means.",
    items: [
      { title: "Channel audit", desc: "Which recent posts led to messages, clicks or saves, which channels only consume time, and what customers ask that you never answer publicly." },
      { title: "Strategy and voice", desc: "A primary goal, three or four recurring themes, a job for each channel, and examples of how the brand should and shouldn't sound." },
      { title: "Content production", desc: "Copy, graphics, carousels and short-video editing. Photo or video shoots are planned and quoted separately." },
      { title: "Calendar and publishing", desc: "You see the month ahead, comment once, and approve. The schedule stays flexible when something newsworthy happens." },
      { title: "Community replies", desc: "Agreed response hours, prepared answers for routine questions, and a clear route to you for complaints and sales conversations." },
      {
        title: "Paid support",
        desc: (
          <>
            Posts that prove themselves can become ads through my <Link href="/en/services/online-advertising" className={inlineLink}>ad management service</Link>, with a separate budget.
          </>
        ),
      },
    ],
  },
  process: {
    title: "How the work runs",
    intro: "The first month builds the system. After that it becomes a routine you can keep up with.",
    steps: [
      { title: "Free pre-audit", desc: "Send your profiles and your goal. I reply in writing with the first gaps I notice." },
      { title: "Goal and channels", desc: "We choose one main outcome and the fewest channels that can deliver it." },
      { title: "Plan", desc: "Themes, voice, formats and the first calendar, plus a short list of material I need from you." },
      { title: "Create and approve", desc: "You review posts in one batch. Anything you don't approve isn't published." },
      { title: "Publish, reply, review", desc: "At month end I report what to repeat, what to change and what to drop." },
    ],
  },
  measure: {
    title: "What should you measure?",
    intro: (
      <>
        Follower count is easy to report and hard to bank. Reach is also not one contest: Instagram says it <a href="https://about.instagram.com/blog/announcements/instagram-ranking-explained" className={inlineLink}>doesn&apos;t have a single algorithm</a>, and Feed, Explore and Reels rank content separately. I compare like with like.
      </>
    ),
    items: [
      { title: "Inquiries", desc: "Messages, calls, bookings and form fills that started on social." },
      { title: "Site visits that do something", desc: "People who arrive from social and then view a product, sign up or buy." },
      { title: "Saves and shares", desc: "Signs that a post was useful enough to keep or pass on." },
      { title: "Response time", desc: "How long a customer waits for an answer." },
    ],
    note: "I don't buy followers or engagement, and I won't promise a follower number or a viral post.",
  },
  extra: [
    {
      title: "Which channel should a small business start with?",
      intro: "Treat this as a starting guess, then check it against where your customers actually come from.",
      items: [
        { title: "LinkedIn", desc: "B2B services, software and consulting. A founder's own profile often matters as much as the company page." },
        { title: "Instagram", desc: "Food, fashion, interiors, travel, fitness and other things people judge by looking." },
        { title: "TikTok and Shorts", desc: "Businesses that can demonstrate something in seconds and film regularly." },
        { title: "YouTube", desc: "How-to and product questions people keep searching for long after you publish." },
        { title: "Facebook and X", desc: "Worth it when your community or industry is active there. Skip them if the only reason is completeness." },
      ],
    },
    {
      title: "How to compare social media management proposals",
      intro: "Two offers with the same number of posts can describe very different work. Ask each provider:",
      items: [
        { title: "What exactly is one post?", desc: "A resized graphic and an edited video are not the same unit." },
        { title: "Who replies, and when?", desc: "“Community management” should come with days and hours." },
        { title: "Who owns the accounts and files?", desc: "You should. Grant access by role where the platform allows it, not by sharing passwords." },
        { title: "What will the report help us decide?", desc: "If it lists likes and nothing else, it won't help much." },
      ],
    },
  ],
  fit: {
    title: "Is this the right service for you?",
    yesTitle: "It makes sense when",
    yes: [
      "Buyers look you up on social before they contact you",
      "Posting happens in bursts, then stops for weeks",
      "You have expertise or products worth showing but no time to package them",
      "Your content person needs senior feedback",
    ],
    noTitle: "Look elsewhere first when",
    no: [
      "You need sales this week: paid ads can move faster",
      "No one can supply information, photos or approval",
      "Messages already go unanswered: fix that before inviting more",
    ],
  },
  cost: {
    title: "How much does social media management cost?",
    intro: "I quote after the pre-audit instead of selling fixed tiers. When you compare prices, compare these too:",
    factors: [
      "Number of channels, and whether each gets its own content",
      "Posts per month and how many are video",
      "Whether filming and photography are included",
      "Hours covered for comments and messages",
      "Whether ad management and ad spend are listed separately",
    ],
    note: "On a tight budget, reduce the scope and keep the quality: one channel done well teaches you more than four that repeat the same graphic.",
  },
  about: {
    title: "Who you work with",
    body: (
      <>
        <p>
          I&apos;m Tonguç Karaçay, a digital consultant based in Istanbul with 26+ years of experience. I have worked in digital publishing, on products for major Turkish newspapers and TV channels, where content had to earn attention every day.
        </p>
        <p>
          I plan social alongside your website, search and sales process. AI helps me draft options; facts and final copy are checked by a person.
        </p>
        <p>
          Read <Link href="/en/about" className={inlineLink}>more about my background</Link>.
        </p>
      </>
    ),
  },
  faqTitle: "Frequently asked questions",
  faqs: [
    { question: "Can you manage just one platform?", answer: "Yes, and it is often the better way to start. A second channel can be added once the first one runs smoothly." },
    { question: "How long until social media brings results?", answer: "It depends on your starting point, market and how often you publish. Expect the first month to go into setup, and allow several months of comparison before judging which topics bring inquiries. No one can guarantee a date." },
    { question: "Do you create content in English?", answer: "Yes. I work in English and Turkish. For other languages you need a native writer or reviewer." },
    { question: "Can you train our in-house team instead?", answer: "Yes. Consulting can cover strategy, a content calendar template and regular reviews of what your team produces." },
  ],
  reading: {
    title: "Prefer to learn first?",
    links: [
      { href: "/en/social-media-management-and-online-marketing", label: "Social media and online marketing guide" },
      { href: "/en/automate-instagram-content-calendar-claude-mcp", label: "Automating an Instagram content calendar" },
      { href: "/en/ai-trend-analysis-instagram-reels-content-planning", label: "AI trend analysis for Reels" },
    ],
  },
  final: {
    title: "Send me your profiles",
    body: "Add the result you want from social media. You get my first written observations within a few business days.",
    email: "Send an email",
  },
  service: {
    name: "Social Media Management Services",
    description: "Social media strategy, content production, publishing, community replies, monthly reporting and consulting for in-house teams.",
    type: "Social media management",
    areaServed: "Worldwide",
  },
  reviewed: { label: "Last updated: December 26, 2026", iso: "2026-12-26" },
};

type Props = { params: { locale: string } };

export default function SocialMediaManagementPage({ params: { locale } }: Props) {
  setRequestLocale(locale);
  return <ServicePage content={content} />;
}
