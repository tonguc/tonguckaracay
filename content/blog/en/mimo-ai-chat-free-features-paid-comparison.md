---
title: "MiMo AI Chat Free Features vs Paid: Complete Breakdown"
slug: "mimo-ai-chat-free-features-paid-comparison"
description: "What is free in Xiaomi MiMo, what the paid Token Plan really covers, and how its four tiers compare with pay-as-you-go API prices, checked in MiMo docs."
date: "2026-09-24"
updatedDate: "2026-12-13"
category: "Artificial Intelligence"
featured: false
image: "https://images.unsplash.com/photo-1555255707-c07966088b7b?w=1200&auto=format&fit=crop&q=80"
translationSlug: "mimo-ai-chat-ucretsiz-kullanim-hangi-ozellikler-bedava"
readTime: "6 min"
faq:
  - question: "Is MiMo AI Chat free?"
    answer: "Xiaomi's web chat, MiMo Studio, opens in the browser, and the official pages we checked list no price or daily message quota for it. MiMo Code is a free, open-source terminal assistant. API usage and the Token Plan are paid."
  - question: "Does the MiMo Token Plan upgrade the chat app?"
    answer: "No. The documentation says Token Plan quota can only be used in programming tools such as OpenCode and OpenClaw. It is not a chat subscription, and using it for automated scripts or custom app backends is prohibited."
  - question: "How much does the MiMo Token Plan cost?"
    answer: "The individual plans are listed at $6, $16, $50 and $100 per month for Lite, Standard, Pro and Max. They include 4.1, 11, 38 and 82 billion Credits respectively. Check the official plan page before buying, because prices and quotas can change."
  - question: "Which models are included in the paid plans?"
    answer: "All individual plans support mimo-v2.6-pro, mimo-v2.6-flash, the speech recognition model and three text-to-speech models. The faster mimo-v2.6-pro-ultraspeed is limited to Pro and Max."
  - question: "Can I get a refund on a MiMo plan?"
    answer: "The documentation states that refunds are not supported once a subscription is purchased, and unused quota is not refundable. Start with the smallest plan or with pay-as-you-go if you are unsure about your usage."
  - question: "Is MiMo text-to-speech free?"
    answer: "The documentation lists the MiMo text-to-speech models as free for a limited time, without consuming plan Credits. Speech recognition is billed by audio duration. Do not build a long-term budget on the promotional price."
---
In Xiaomi MiMo, you can open the MiMo Studio web chat in a browser, install the open-source MiMo Code assistant for free and use the text-to-speech models free for a limited time. The paid Token Plan is not a chat upgrade: it only covers programming tools. Apps and scripts pay for the API by usage.

That distinction matters, because many comparisons treat the Token Plan as a premium tier of the chat app. The figures below come from Xiaomi's own [Token Plan documentation](https://mimo.mi.com/docs/en-US/tokenplan/Token%20Plan/subscription) (page dated November 19) and [API pricing page](https://mimo.mi.com/docs/en-US/price/pay-as-you-go) (dated November 18). Confirm them before you buy.

## What Is Free and What Is Paid in MiMo?

| Product | Cost | What to know |
|---|---|---|
| MiMo Studio (web chat) | No price listed on the pages we checked | No daily quota is published there either |
| MiMo Code (terminal assistant) | Free software, MIT license | The tool is free; the model you connect may be billed |
| Text-to-speech models | Free for a limited time | Promotional, so it can end |
| Speech recognition | $0.074 per audio hour on the API | Uses Credits inside a Token Plan |
| MiMo API | Pay per token | Required for apps, scripts and backends |
| Token Plan | From $6 per month | Only for use inside programming tools |

If you only want to ask questions in a browser, you do not need a Token Plan. If you want MiMo inside a coding tool, compare the plan with the API first.

## How Much Do the MiMo Token Plans Cost?

| Plan | Monthly price | Monthly Credits | Includes UltraSpeed model |
|---|---|---|---|
| Lite | $6 | 4.1 billion | No |
| Standard | $16 | 11 billion | No |
| Pro | $50 | 38 billion | Yes |
| Max | $100 | 82 billion | Yes |

Credits are deducted per token, and the rate depends on the model:

| Model | Cached input | Uncached input | Output |
|---|---|---|---|
| mimo-v2.6-pro | 2.5 Credits | 300 Credits | 600 Credits |
| mimo-v2.6-flash | 2 Credits | 100 Credits | 200 Credits |

Xiaomi's own example makes the scale clear. On Lite, 10 million uncached input tokens on the Pro model use 3,000 million Credits, which leaves 1,100 million for everything else.

Two discounts change the result. Off-peak use, from 16:00 to 24:00 UTC, is charged at 0.8 of the normal rate. First purchases and annual auto-renewal are listed with 12% off, but the two offers do not combine.

## Is a Token Plan Cheaper Than the API?

For the two smallest plans, barely. You can check this yourself: divide the plan's Credits by 300 to get the number of uncached Pro input tokens it buys, then price those tokens at the API rate of $0.435 per million.

| Plan | Uncached Pro input tokens | Same tokens on the API | Plan price |
|---|---|---|---|
| Lite | 13.7 million | about $5.95 | $6 |
| Standard | 36.7 million | about $15.95 | $16 |
| Pro | 126.7 million | about $55.10 | $50 |
| Max | 273.3 million | about $118.90 | $100 |

At list prices, Lite and Standard are close to break-even even if you use every Credit. Pro and Max save money only when you use most of the quota. Discounts and off-peak hours improve the picture, while unused Credits make it worse because they are not refundable.

The practical rule: if your usage is irregular, start with pay-as-you-go. Move to a plan once your monthly API bill stays above the plan price.

## Which MiMo Option Fits Your Use Case?

- **Casual questions and drafts:** use the web chat. Keep important conversations in your own notes.
- **Learning to code with an assistant:** install MiMo Code and connect a provider you already use.
- **Daily coding with MiMo models:** compare your last month of API usage with the Lite and Standard prices.
- **Heavy daily coding:** Pro or Max can pay off, provided you use most of the Credits.
- **A chatbot, automation or customer-facing app:** use the pay-as-you-go API. The Token Plan terms prohibit this kind of use, and Xiaomi says it may suspend the subscription or block the key.

If you are planning a support bot, read our guide to [reducing token costs in customer service chatbots](/en/how-to-reduce-token-costs-in-customer-service-chatbots) before you choose a model.

## How Do You Get Started With MiMo Code?

MiMo Code is a terminal assistant that can read and write code, run commands and manage Git. Its [official repository](https://github.com/XiaomiMiMo/MiMo-Code) gives these install commands:

```bash
# macOS / Linux
curl -fsSL https://mimo.xiaomi.com/install | bash

# Windows PowerShell
powershell -ep Bypass -c "irm https://mimo.xiaomi.com/install.ps1 | iex"

# Start
mimo
```

Read an install script before you run it, especially on a work computer. On first launch, the tool asks you to choose a provider. You can sign in to the MiMo platform or connect another supported provider with an API key, so the assistant is not tied to MiMo models.

## Prompts That Use Fewer Tokens

Every token you send and receive counts, so a complete first request is cheaper than five corrections.

**Bug fix prompt:**

```
Error message: [paste the exact error]
Relevant code only: [paste the function, not the whole file]
Expected behavior: [one sentence]
Already tried: [list]

Give the most likely cause first, then the smallest fix.
Do not rewrite code that is not related to the error.
```

**Summary prompt:**

```
Summarize the text below in 5 bullets for [audience].
Keep decisions, deadlines and open questions.
If a figure is unclear in the source, say so instead of guessing.

[paste text]
```

Start with the Flash model for routine work and switch to Pro when the answer is not good enough. On the plan's Credit table, Flash costs one third of Pro for uncached input and output.

## What Are MiMo's Main Limits?

- **Usage restrictions:** Token Plan quota is for coding tools only.
- **Hard stop:** when the monthly quota runs out, the service pauses until you upgrade or switch to the API.
- **No downgrade or refund:** you can move up a tier by paying the difference, but not down.
- **Rate limits:** the API documentation lists 100 requests per minute for the Pro and Flash models, counted across all keys in an account.
- **Model changes:** Xiaomi retired the V2.5 language models on October 21 and their IDs stopped working, so check the model name in old tutorials.
- **Privacy:** prompts sent to a hosted model leave your device. Read the privacy policy before you paste customer data.

## How Should You Decide?

Use the web chat or MiMo Code first, measure what you actually consume, and pay only when a limit blocks real work. Run the same three tasks in MiMo and in the assistant you use today, then compare quality as well as price. Our [Claude and GPT-4 token cost comparison](/en/claude-gpt-4-token-cost-comparison) shows how to build that calculation, and [AI tools for small business owners](/en/ai-tools-small-business-owners-training) helps you decide where an assistant saves time.

If you want help choosing an AI setup that fits your workload and budget, [get in touch](/en/contact) and we can go through your use case together.
