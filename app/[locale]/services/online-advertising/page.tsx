import { Metadata } from "next";
import Link from "next/link";
import { setRequestLocale } from "next-intl/server";
import { ogImage } from "@/lib/og-image";
import ServicePage, { inlineLink, type ServicePageContent } from "@/components/services/ServicePage";

const title = "Google Ads Consultant & Management Services | Tonguç Karaçay";
const description =
  "Google Ads consultant for audits and monthly management: conversion tracking, search terms, budgets and plain reporting. Get a free written pre-audit.";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "https://tonguckaracay.com/en/services/online-advertising",
    languages: {
      tr: "https://tonguckaracay.com/hizmetler/online-reklamcilik",
      en: "https://tonguckaracay.com/en/services/online-advertising",
      "x-default": "https://tonguckaracay.com/en/services/online-advertising",
    },
  },
  openGraph: {
    images: [ogImage.en],
    title,
    description,
    type: "website",
    url: "https://tonguckaracay.com/en/services/online-advertising",
  },
};

const content: ServicePageContent = {
  id: "ads",
  locale: "en",
  url: "https://tonguckaracay.com/en/services/online-advertising",
  home: { label: "Home", href: "/en", url: "https://tonguckaracay.com/en" },
  breadcrumb: "Google Ads Management",
  h1: "Google Ads Consultant and Management Services",
  lead: "Know what each customer costs you, and stop paying for clicks that were never going to buy. I audit, build and manage Google Ads accounts, with Meta and YouTube campaigns when they serve the same goal.",
  cta: "Request a free pre-audit",
  processCta: "See the process",
  proof: "26+ years in digital · You own the ad account · Remote, based in Istanbul",
  answer: {
    title: "What does a Google Ads consultant do?",
    body: (
      <>
        <p>
          A Google Ads consultant sets up conversion tracking, decides which searches are worth paying for, structures campaigns and budgets, and adjusts them based on the leads or sales they produce. Some consultants run the account for you; others guide your in-house team.
        </p>
        <p>
          The first job is rarely writing ads. It is making sure the account counts the right things, because automated bidding optimizes toward whatever you tell it to count.
        </p>
      </>
    ),
  },
  compare: {
    title: "Google Ads consultant or PPC agency?",
    intro: "A consultant suits an account one experienced person can hold in their head. An agency suits high volume across many channels and markets.",
    head: ["", "Independent consultant", "PPC agency"],
    rows: [
      ["Who does the work", "The person you talk to", "An account team"],
      ["Strength", "Focus and quick decisions", "Capacity and specialist roles"],
      ["Creative production", "Limited, or brought in", "Often in-house"],
      ["Risk", "One person's availability", "Staff changes and handoffs"],
      ["Good fit", "Small and mid-sized accounts, second opinions", "Large multi-channel programs"],
    ],
  },
  scope: {
    title: "What Google Ads management includes",
    intro: "Start with a one-time audit or go straight to monthly management.",
    items: [
      {
        title: "Conversion tracking",
        desc: (
          <>
            Forms, calls and purchases, checked end to end. Google&apos;s <a href="https://support.google.com/google-ads/answer/1722022" className={inlineLink}>conversion measurement</a> records what people do on your site after they interact with an ad.
          </>
        ),
      },
      { title: "Search campaigns", desc: "Keywords grouped by what the buyer wants, plus negative keywords for what they don't. I read the search terms report regularly because that's where waste shows up." },
      { title: "Shopping and Performance Max", desc: "Product feed cleanup, product groups based on margin, and careful choice of the signals and assets you give the automation." },
      { title: "Meta and YouTube", desc: "Demand creation and retargeting for products people don't search for yet. One variable per test, so a result means something." },
      {
        title: "Landing pages",
        desc: (
          <>
            Google counts <a href="https://support.google.com/google-ads/answer/1722122" className={inlineLink}>ad and landing page quality</a> among the factors in Ad Rank. When the page is the problem, I can redesign it as a <Link href="/en/services/ui-ux-design" className={inlineLink}>UX project</Link>.
          </>
        ),
      },
      { title: "Reporting", desc: "A monthly note in plain English: what changed, why, what it did to cost per customer, and what comes next." },
    ],
  },
  process: {
    title: "How we get started",
    intro: "Nothing goes live and no budget moves without your approval.",
    steps: [
      { title: "Free pre-audit", desc: "Tell me your site, goal and current monthly spend. I reply in writing with what stands out." },
      { title: "Account audit", desc: "With access to the account I review search terms, tracking, bidding and budget split. Output: where money is leaking and what is not being measured." },
      { title: "Target economics", desc: "We work backward from profit per customer to the most you can pay for one." },
      { title: "Build or rebuild", desc: "Tracking first, then campaigns and ads. Existing campaigns that work are left alone." },
      { title: "Manage and report", desc: "Ongoing search term, bid, ad and budget work, with a change log you can read at any time." },
    ],
  },
  measure: {
    title: "Which numbers matter?",
    intro: "Impressions and click-through rate help diagnose a campaign. They don't tell you whether to keep paying for it. These do:",
    items: [
      { title: "Cost per customer", desc: "Spend divided by actual customers, not form fills." },
      { title: "Return on ad spend", desc: "Revenue per dollar spent, read together with margin. A 4x return loses money on a 20% margin." },
      { title: "Lead quality", desc: "The share of leads your sales team would want again." },
      { title: "Wasted spend", desc: "Budget going to searches that have nothing to do with your offer." },
    ],
    note: (
      <>
        Google says a bid strategy&apos;s &ldquo;learning&rdquo; status <a href="https://support.google.com/google-ads/answer/13020501" className={inlineLink}>never lasts more than 7 days</a>. That label isn&apos;t a results deadline: a low-volume account needs longer before the data supports a decision.
      </>
    ),
  },
  extra: [
    {
      title: "How much should you spend on Google Ads?",
      intro: "Work backward from the customers you need. The figures below are an illustration, not a benchmark.",
      items: [
        { title: "Leads needed", desc: "You want 5 new customers a month and close 1 lead in 4. That takes 20 leads." },
        { title: "Clicks needed", desc: "1 visitor in 25 becomes a lead. That takes 500 clicks." },
        { title: "Budget", desc: "At $6 a click, 500 clicks cost $3,000 a month, or $600 per customer." },
        { title: "The decision", desc: "If a customer brings in less than $600 in profit, fix the page, the offer or the keywords before raising the budget." },
        {
          title: "Why daily spend jumps around",
          desc: (
            <>
              For most campaigns, Google can spend <a href="https://support.google.com/google-ads/answer/2375423" className={inlineLink}>up to twice your average daily budget</a> on a given day, but no more than 30.4 times that average over a month.
            </>
          ),
        },
      ],
    },
    {
      title: "Before you hire anyone to run your ads",
      intro: "Four checks that save trouble later:",
      items: [
        {
          title: "You own the account",
          desc: (
            <>
              A consultant should link through a manager account. As the account admin you can <a href="https://support.google.com/google-ads/answer/6139186" className={inlineLink}>unlink it at any time</a>.
            </>
          ),
        },
        { title: "Fees and ad spend are separate", desc: "You should see exactly what goes to Google and what goes to the person managing it." },
        { title: "They ask about margin", desc: "Someone who never asks what a customer is worth can't set a sensible target." },
        { title: "They won't guarantee results", desc: "Competitors, seasons and your own sales process all affect the outcome." },
      ],
    },
  ],
  fit: {
    title: "Is Google Ads right for you now?",
    yesTitle: "It makes sense when",
    yes: [
      "People already search for what you sell",
      "You can follow up on leads the same day",
      "You are spending but can't say which campaigns bring customers",
      "You need demand sooner than SEO can deliver",
    ],
    noTitle: "Look elsewhere first when",
    no: [
      "Your margin can't absorb the cost of winning a customer",
      "The site is broken on phones or has no clear way to buy",
      "The budget is too small to learn from: narrow to one service and area first",
    ],
  },
  cost: {
    title: "What do Google Ads management services cost?",
    intro: "My fee is separate from ad spend and quoted after the pre-audit. It depends on:",
    factors: [
      "Number of campaigns, products and countries",
      "Google only, or Meta and YouTube as well",
      "Whether tracking has to be built from scratch",
      "Ad creative and landing page work",
      "A one-time audit or monthly management",
    ],
    note: "You pay Google or Meta directly for advertising.",
  },
  about: {
    title: "Who you work with",
    body: (
      <>
        <p>
          I&apos;m Tonguç Karaçay, based in Istanbul, with 26+ years in digital products, UX and growth.
        </p>
        <p>
          I have also seen advertising from the software side. At the US company eva.guru I led UX/UI for a platform that automates Amazon ads, focusing on bidding, campaign analytics and decision-support screens.
        </p>
        <p>
          Read <Link href="/en/about" className={inlineLink}>more about my background</Link>.
        </p>
      </>
    ),
  },
  faqTitle: "Frequently asked questions",
  faqs: [
    { question: "Can you audit our Google Ads account without managing it?", answer: "Yes. The audit is a stand-alone project. You receive a prioritized list that your team or agency can implement." },
    { question: "Does running Google Ads improve SEO?", answer: "No. Google states that investment in paid search has no impact on organic ranking. The search term data is still useful when you plan content." },
    { question: "Google Ads or Meta Ads: which first?", answer: "Start with Google when people already search for your product or service. Start with Meta when the product is visual or new and needs to be discovered." },
    { question: "Do you use AI to manage campaigns?", answer: "I use AI to draft ad variations and sort large search term lists. A person checks claims, budgets and anything that goes live." },
  ],
  reading: {
    title: "Prefer to learn first?",
    links: [
      { href: "/en/google-ads-campaign-optimization-guide", label: "Google Ads optimization guide" },
      { href: "/en/free-ai-advertising-tools", label: "Free AI advertising tools" },
      { href: "/en/website-optimization-with-google-analytics", label: "Using Google Analytics to improve a site" },
    ],
  },
  final: {
    title: "Let's see where your ad budget goes",
    body: "Send your site, goal and rough monthly spend. You get a first written assessment within a few business days.",
    email: "Send an email",
  },
  service: {
    name: "Google Ads Management Services",
    description: "Google Ads consulting and management: account audits, conversion tracking, campaign setup, budget management and monthly reporting.",
    type: "Google Ads management",
    areaServed: "Worldwide",
  },
  reviewed: { label: "Last updated: December 26, 2026", iso: "2026-12-26" },
};

type Props = { params: { locale: string } };

export default function OnlineAdvertisingPage({ params: { locale } }: Props) {
  setRequestLocale(locale);
  return <ServicePage content={content} />;
}
