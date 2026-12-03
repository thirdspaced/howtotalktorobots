---
title: "How to de-vibe an AI-built website or app"
description: "Why AI site builders keep making the same purple-gradient, three-card page, what really gives it away, and a free design guide you can hand to Claude, ChatGPT, or Cursor to fix it."
date: 2026-12-02
author: "Amanda Grutza"
tags: [design, vibe-coding, building, prompts]
draft: false
---

I learned HTML on Neopets when I was eight, so I have a soft spot for every era of the web that had a look. You could spot a Neopets shop or a GeoCities page from across the room.

The 2026 web has a look too. You've seen it: a purple-to-blue gradient with a glowing orb behind the headline, a sparkle in the little badge above it, three feature cards in a row, and a testimonial from "Sarah P." whose face was generated a few minutes before launch. People call it vibe-coded.

I build a lot with AI tools, and I love how fast you can get from an idea to something real on a screen. That speed is the good part. The trouble starts when the first draft ships as if every choice in it were a decision.

## Why everything looks the same

AI design tools learn from the patterns that show up most often. Ask for "a clean landing page for my app" and you get the average of every clean landing page the model has seen. Luis Chavez-Mattos makes this point in [a MindStudio post on vibecoded landing pages](https://www.mindstudio.ai/blog/avoid-vibecoded-landing-pages): vague prompts produce defaults, and you fix that with more context, more options to compare, and more critique.

That purple gradient is the middle of the internet, served back to you.

## The combination gives it away

Most "signs your site is vibe-coded" lists skip one point: no single choice gives a site away. Inter is a good font. Lucide is a good icon set. Some products really do need three pricing tiers.

What gives it away is a stack of defaults nobody chose, and then what happens when you try to use the thing. The social icons link to "#." The mobile menu won't open. You click "Get started," nothing happens, there's no spinner, so you click it again. The browser tab says "Vite + React."

A screenshot hides all of that. A real visitor finds it on their first click.

## What to look for

[Aftermark AI's Vibe Coded Websites Report](https://docs.google.com/document/d/e/2PACX-1vTnLEdwSF1HPkuwOkuNneXGCaQAw5N2nnRf7cX_B4zuBLf2VTMi4Yh59gqS-eeVqYpa11iFQYmRjVBW/pub) and no404's [30 reasons your website looks vibe-coded](https://www.no404.tr/en/blog/30-reasons-your-website-looks-vibe-coded) both catalog these in detail. Here's how I group them.

- **Looks.** Harsh or purple gradients, purple glow on black, neon or stock pastel palettes, blurred orbs, dot grids, glass panels and drop shadows on everything, sparkle icons, emoji standing in for icons.
- **Layout.** Three feature cards in a row, every section boxed in a card, bento grids for no reason, a decorative terminal window, three pricing tiers with a glowing middle one, corner radii that change from one component to the next.
- **Proof.** Testimonials from people who don't exist, logos of companies that aren't customers, "10,000+ teams" with no source, and a page that never actually shows the product.
- **Words.** Headlines like "Build your dreams" or "The future of productivity" that could sell anything, "It's not X, it's Y," and em dashes in every line.
- **Behavior.** No loading states, tabs that don't switch, carousels that don't slide, dead links, and a layout that falls apart on a phone.
- **Shipping.** No page titles, no social preview image, the framework's default favicon, leftover placeholder text, and no privacy policy or terms.

## How to fix it

The fixes are less fun to screenshot than the tells. Most of them are decisions you make before the first prompt.

1. **Say what it does in one sentence.** "Turns meeting notes into assigned tasks" gives the AI something to design around. "The future of productivity" gives it the average again.
2. **Set one small system.** A 4px or 8px spacing scale, one type scale, one set of corner sizes, one shadow style, and a palette where each color has a job. Inconsistency reads as unfinished faster than any color choice.
3. **Show the real product.** Screenshots, a short video, a live demo. If you don't have customers to quote yet, say you're new. "Now in early access" is honest, and nobody trusts Sarah P. anyway.
4. **Build the states.** Loading, empty, error, and success for anything people click or wait on. This is where AI builds stop and where people decide whether to trust you.
5. **Click everything, on a phone.** Every link, tab, toggle, and social icon. Then do it again with only the keyboard.

## The de-vibe design guide

So I turned all of this into a guide you hand to your AI tool before it builds, the same way the [LLM style and copy guide](/style-guide/) works for writing. It's free and open source.

It has a Make it yours table for your product, audience, colors, fonts, and the patterns you never want to see. It tells the AI to write a short design brief before it touches layout, and to ask you instead of falling back to defaults. After that come the system rules, a table of common defaults with what to do instead, interface copy and tone, proof and honesty rules, every state a component needs, a ship checklist, worked before-and-after examples, and eight checks the AI runs on its own work before handing it back.

To use it:

1. [Download the full guide](/devibe/devibe-design-guide.md) and fill in Make it yours.
2. Add it to a Claude Project, a ChatGPT Project or custom GPT, or a Gemini Gem. For coding agents, save it in your repo and point to it from `CLAUDE.md`, `AGENTS.md`, or your Cursor rules.
3. If your site builder only has a small instructions box, paste in the [short prompt version](/devibe/devibe-short-prompt.md) instead. It's under 2,500 characters.
4. Start each task with the build instruction at the end of the guide.

If you already shipped something, start with the review instruction:

> Review this [site, screen, or codebase] with the de-vibe design guide, version 1. List problems in this order: broken behavior, missing states, trust and proof, clarity of the message, consistency of the system, then visual defaults. For each one, say where it is, why it matters to the person using it, and the specific fix. Don't change the brand unless I ask. Mark anything you couldn't check, such as pages behind a sign-in.

The order is on purpose. A button that works does more for trust than a new font.

The guide lives on GitHub at [thirdspaced/devibeskill](https://github.com/thirdspaced/devibeskill), under the MIT license, so you can copy it, change it, and put your name on your version. If you spot a default it misses, [open an issue](https://github.com/thirdspaced/devibeskill/issues) with a screenshot and the fix you'd suggest.
