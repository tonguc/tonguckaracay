---
title: "How to Use Google Analytics to Improve Your Website"
slug: "website-optimization-with-google-analytics"
description: "How to use Google Analytics 4 to improve a website: the reports to open first, key events, metrics that replaced the old ones, and a worked example."
date: "2022-01-20"
updatedDate: "2026-12-26"
category: "UI/UX"
tags: ["Google Analytics", "GA4", "Web Analytics", "Site Optimization"]
readTime: "8 min"
featured: false
image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&auto=format&fit=crop&q=80"
translationSlug: "google-analytics-ile-site-optimizasyonu"
faq:
  - question: "Is Google Analytics free?"
    answer: "Yes. Standard Google Analytics is free of charge. Google also sells Analytics 360, a contract version for large organizations with higher limits."
  - question: "What replaced Universal Analytics?"
    answer: "Google Analytics 4 replaced it. Standard Universal Analytics properties stopped processing data on July 1, 2023, and the product was fully shut down during the week of July 1, 2024."
  - question: "How soon does data show up in Google Analytics?"
    answer: "Collection can take up to 30 minutes to begin after setup. The Realtime report updates within minutes, while Google says full processing can take 24 to 48 hours."
  - question: "Can Google Analytics tell me why people leave a page?"
    answer: "No. It shows where people leave, on which device and from which channel. To learn why, watch a few people use the page, read support messages or run a short survey."
---

**Quick Answer:** To improve a website with Google Analytics, choose one action that matters to the business, mark it as a key event, then compare landing pages by how often visitors complete it. Fix the busy page with the weakest result first, change one thing, and compare equal time periods. The current version is Google Analytics 4, usually called GA4.

## Which Google Analytics reports should you open first?

Four reports answer most questions a small team has.

| Question | Report | Decision it supports |
|---|---|---|
| Where do visitors come from? | Acquisition > Traffic acquisition | Which channel deserves more time or budget |
| Where do they enter? | Engagement > Landing page | Which page to fix first |
| What do they read? | Engagement > Pages and screens | Which content to expand or merge |
| What device are they on? | Tech > Tech details | Whether the problem is only on phones |

Traffic acquisition covers new and returning visitors. The User acquisition report beside it covers only where new users first came from, so the two won't match.

## Set up key events before you read anything else

A key event is an action that matters to your business, such as a purchase, a quote request or a booked call. Without one, every report is a list of visits.

GA4 already collects some actions through [enhanced measurement](https://support.google.com/analytics/answer/9216061): page views, scrolls to 90% of the page, outbound clicks, site search, embedded YouTube video activity, file downloads and form interactions. To mark one that matters:

1. Complete the action on your own site.
2. Open **Admin > Data display > Events**.
3. Find the event and select the star beside it. You need Editor access.
4. Allow [up to 24 hours](https://support.google.com/analytics/answer/13128484) for standard reports to reflect it.

Test every form. Some form plugins don't trigger the automatic event, and a missing event looks exactly like a page nobody converts on.

Keep the list short. If everything is a key event, no channel stands out.

## Old metrics and what to use now

Many guides still describe Universal Analytics, which no longer exists. These are the closest GA4 equivalents:

| Universal Analytics | GA4 | What changed |
|---|---|---|
| Goals | Key events | Any event you collect can be marked |
| Bounce rate | Engagement rate and bounce rate | Bounce rate now means sessions that were not engaged |
| Average session duration | Average engagement time | Counts time the page was in focus |
| Behavior flow | Path exploration | A tree of pages and events you build yourself |
| Goal funnel | Funnel exploration | Shows completion and drop-off at each step |

An [engaged session](https://support.google.com/analytics/answer/12195621) lasts longer than 10 seconds, has a key event, or includes at least two page views. Engagement rate and bounce rate aren't in most reports by default; an editor has to add them by customizing a report.

A high bounce rate isn't always bad. Someone who finds your opening hours and leaves got what they needed.

## A five-step routine for improving a page

### 1. Pick one outcome

Write it as a sentence: "More visitors should request a quote." That decides which key event you compare.

### 2. Find the page with the biggest gap

In the Landing page report, look for pages with many sessions and few key events. A small lift on a busy page is often worth more than a big lift on a page nobody sees.

### 3. Split by device and channel

A page can work on desktop and fail on phones. It can also work for search visitors and fail for a paid campaign that promised something else. Check both before you redesign.

### 4. Find out why

Analytics shows the drop, not the reason. Ask five people to complete the task while you watch, or read the last twenty support messages. My guide to [AI user research tools](/en/ai-user-research-automation-tools) covers ways to sort that feedback.

### 5. Change one thing and compare

Note the date. Compare equal periods and avoid setting a holiday week against a normal one. If you change the headline, form and price together, you won't know which one mattered.

## Example: a busy page that doesn't convert

This business and its numbers are invented to show the method. A bike repair shop in Portland compares two landing pages over the same eight weeks:

| Landing page | Sessions | Booking requests | Rate |
|---|---|---|---|
| Bike repair services | 1,200 | 12 | 1% |
| Flat tire repair | 300 | 15 | 5% |

The smaller page wins because it answers the questions a stranded rider has: how long it takes, whether walk-ins are accepted and what affects the price. The services page only lists brands.

The shop adds those answers and a booking button near the top of the services page. It then waits another eight weeks before judging, because a dozen bookings is too few to trust a one-week change.

## Can you see traffic from ChatGPT and other AI tools?

Yes, in part. GA4's [default channel group](https://support.google.com/analytics/answer/9756891) includes an AI Assistant channel for visits from sources such as ChatGPT, Gemini, Deepseek, Copilot and Grok. Visits from Google's AI Overviews and AI Mode are counted under Organic Search instead.

These numbers cover clicks only. If an assistant names your business and the person searches for you later, that visit appears under another channel. For the wider picture, see [how to get cited in ChatGPT](/en/how-to-get-cited-in-chatgpt).

[Linking Search Console](https://support.google.com/analytics/answer/10737381) adds reports for Google search queries and search traffic, so you can see what people searched as well as what they did next. The report collection is unpublished by default; publish it from the Library if it isn't in your menu.

## Why your numbers will never be exact

- **Consent.** Google states that Analytics will be [missing data for users who decline consent](https://support.google.com/analytics/answer/11161109) unless modeling fills the gap. Behavioral modeling has traffic minimums, including at least 1,000 daily users who gave consent, so many small sites won't qualify.
- **Your own team.** Exclude office visits with an [internal traffic filter](https://support.google.com/analytics/answer/10104470). Test it first, because an active filter changes data permanently.
- **Untagged links.** Add utm_source, utm_medium and utm_campaign to email and social links. The values are case sensitive, so "Email" and "email" become two rows.
- **Retention.** Standard properties keep user-level data for [2 or 14 months](https://support.google.com/analytics/answer/7667196). The setting affects explorations and funnel reports, not standard reports.

Use your store or booking system for revenue. Use Analytics to compare channels and pages with each other.

Don't send names, email addresses or phone numbers to Analytics in page URLs, titles or event data. [Google's policy](https://support.google.com/analytics/answer/6366371) forbids data that could identify a person, and forms that put an email address in the page URL break it by accident. Privacy law also differs by country and state, so check your consent banner with a lawyer if you serve visitors in the EU, the UK or California.

## Monthly review checklist

- [ ] The tag fires once on each page
- [ ] Forms, calls and purchases were tested this month
- [ ] No more than three to five key events are marked
- [ ] The landing page with the biggest gap is identified
- [ ] Phone and desktop results were compared
- [ ] One change is planned, with its start date written down

If the reports point to a design problem, see my [UI/UX design services](/en/services/ui-ux-design) or [get in touch](/en/contact).

**Sources:**
- [Google Analytics Help, set up Analytics for a website](https://support.google.com/analytics/answer/9304153)
- [Google Analytics Help, engagement rate and bounce rate](https://support.google.com/analytics/answer/12195621)
- [Google Analytics Help, default channel group](https://support.google.com/analytics/answer/9756891)
- [Google Analytics Help, Universal Analytics shutdown](https://support.google.com/analytics/answer/11583528)
- [Google Analytics Help, data freshness](https://support.google.com/analytics/answer/11198161)

*Rewritten December 26, 2026. Google may rename menus and reports.*
