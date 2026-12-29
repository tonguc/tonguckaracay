---
title: "H1 Tag for SEO: What It Does and How to Use Headings"
slug: "what-are-heading-tags-how-to-use-h1"
description: "What an H1 tag does for SEO, how many you need, and how H2 and H3 fit in. Common heading myths checked against Google, W3C and MDN documentation."
date: "2026-04-24"
updatedDate: "2026-12-26"
category: "SEO"
tags: ["Heading Tags", "H1 Tag", "HTML", "On-Page SEO", "SEO"]
readTime: "7 min"
featured: false
image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=1200&auto=format&fit=crop&q=80"
translationSlug: "heading-tags-nedir-h1-etiketi-nasil-kullanilir"
faq:
  - question: "How long should an H1 be?"
    answer: "There is no official limit. Aim for one line on a desktop screen and no more than two or three on a phone. If it needs a comma-separated list to fit everything in, the page probably covers too many topics."
  - question: "How many heading tags are there in HTML?"
    answer: "Six, from H1 to H6. H1 is the highest level. Most articles and service pages only need H1, H2 and H3."
  - question: "Can the H1 and the title tag be the same?"
    answer: "Yes. Matching text is fine when it reads well in both places. Many sites shorten the title tag so less of it is cut off in search results."
  - question: "Does the H1 have to be the first thing on the page?"
    answer: "No. A logo, menu or breadcrumb can come before it in the code. What matters is that visitors can tell at a glance which text is the main title."
---

**Quick Answer:** An H1 tag marks the main title of a web page. For SEO, it helps people and search engines see what the page is about, and Google can use it when it creates the title shown in search results. Use one clear H1 per page, H2s for the main sections and H3s for parts of a section. Heading tags won't lift a page that doesn't answer the search.

## What are heading tags?

Heading tags are six HTML elements, H1 to H6, that label a page's title and sections. They describe structure, not size. How big a heading looks is set separately with CSS.

```html
<h1>How to Winterize a Garden Hose</h1>
  <h2>What you need</h2>
  <h2>Drain and store the hose</h2>
    <h3>Rubber hoses</h3>
    <h3>Expandable hoses</h3>
  <h2>Protect the outdoor faucet</h2>
```

Read only those lines and you already know what the page covers. That is the simplest test of a good heading structure.

## Does the H1 tag matter for SEO?

Yes, in two modest ways.

First, it confirms the topic for the person who clicked. If someone searches for faucet repair and lands on "Welcome to our website," they have to work out whether they're in the right place.

Second, Google lists [H1 and other heading elements](https://developers.google.com/search/docs/appearance/title-link) among the sources it can use for the title link in search results. A clear H1 that agrees with your title tag gives it fewer reasons to pick something else.

What an H1 does not do is guarantee a ranking. Adding one to a thin page leaves you with a thin page that has a title.

## Heading tag myths, checked against the sources

An earlier version of this article repeated some of these claims. They have been checked and corrected.

| Claim you'll see | What the documentation says |
|---|---|
| "Two H1s will hurt your rankings." | The HTML standard [allows more than one](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/Heading_Elements) if they aren't nested, though one is the recommended practice. Google's starter guide mentions no penalty. |
| "Headings must be in perfect order for Google." | Google says [it doesn't matter for Search](https://developers.google.com/search/docs/fundamentals/seo-starter-guide) if they're out of order. Order does help people who use screen readers. |
| "You need a set number of H2s." | Google says there is no ideal number of headings. |
| "WCAG requires a single H1." | It doesn't. At level AA, WCAG asks that the headings you use [describe their topic or purpose](https://www.w3.org/WAI/WCAG22/Understanding/headings-and-labels.html). |

So why follow the "one H1, no skipped levels" habit at all? Because it makes pages easier to scan, easier to edit and easier to navigate with assistive technology. Those are good enough reasons without inventing a penalty.

## How do you write a good H1?

Write the H1 for someone who has just arrived and wants to know if they should stay.

| Page | Weak H1 | Better H1 |
|---|---|---|
| Service page | Our Services | Emergency Plumbing in Tucson |
| Product category | Products | Women's Trail Running Shoes |
| Article | Tips and Tricks | How to Winterize a Garden Hose |
| Contact page | Hello! | Contact Our Tucson Office |

Three checks catch most problems:

1. **Is it specific to this page?** If the same H1 would fit five other pages, rewrite it.
2. **Does it use the reader's words?** "Hydronic heating solutions" may be accurate, but customers may call it radiant floor heating.
3. **Does it agree with the title tag?** Different wording is fine. A different promise isn't.

Put the phrase people search for in the H1 when it fits. Don't repeat it in every H2. Google treats keyword stuffing as spam, and readers notice it sooner than any algorithm.

## How should you use H2 and H3 tags?

Use an H2 for each question or step the reader needs. Then answer it in the first sentence under the heading.

Use an H3 only when a section has parts that deserve their own label. If a subheading would sit above a single sentence, leave it out.

W3C's accessibility guidance says [skipping heading ranks can be confusing](https://www.w3.org/WAI/tutorials/page-structure/headings/) and should be avoided where possible. Going from an H2 straight to an H4 may suggest to a screen reader user that something is missing. Jumping back up from an H4 to an H2 to start a new section is fine.

## How do you check the headings on a page?

1. Open the page in Chrome, right-click the main title and choose **Inspect**. You'll see whether it is an h1 or just large text.
2. Open the **Console** tab and enter `document.querySelectorAll('h1').length`. You want 1. If Chrome blocks pasting, type `allow pasting` first.
3. To list every heading in order, enter `[...document.querySelectorAll('h1,h2,h3,h4,h5,h6')].map(h => h.tagName + ' ' + h.textContent.trim())`.
4. Read the list aloud. If it doesn't sound like an outline, neither will the page.

Got two H1s? A common cause is a theme that turns the page title into an H1 while someone adds another in the editor. Change the one in the editor to an H2.

Got none? The theme may style the title as plain text. That is a template fix, so one change can correct every page that uses it.

## Do headings help with AI answers and featured snippets?

Clear headings help anyone who reads a page in pieces, but no markup secures a placement. Google says you [can't mark a page as a featured snippet](https://developers.google.com/search/docs/appearance/featured-snippets); its systems choose. For AI Overviews and AI Mode it says [no special files or structured data are needed](https://developers.google.com/search/docs/appearance/ai-features). The page must be indexed and eligible to appear with a snippet, and the site must not be excluded in the generative AI setting in Search Console.

Question-style headings are useful when readers really ask that question. Turning every heading into a question just makes the page tiring.

## Heading checklist

- [ ] One H1, written for this page only
- [ ] The H1 and title tag make the same promise
- [ ] Each H2 covers one question or step
- [ ] The first sentence under each heading answers it
- [ ] No heading is used just to make text bigger
- [ ] Bold text that acts as a heading is a real heading tag
- [ ] The outline makes sense without the body text

Headings are one part of the page. For the rest, use the [on-page SEO checklist](/en/on-page-seo-complete-guide). If you'd like a second pair of eyes on your site, [get in touch](/en/contact).

**Sources:**
- [Google Search Central, SEO Starter Guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide)
- [Google Search Central, title links](https://developers.google.com/search/docs/appearance/title-link)
- [MDN, HTML heading elements](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/Heading_Elements)
- [W3C WAI, headings tutorial](https://www.w3.org/WAI/tutorials/page-structure/headings/)

*Rewritten December 26, 2026.*
