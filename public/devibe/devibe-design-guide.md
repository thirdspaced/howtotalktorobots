---
name: devibe-design-guide
description: >-
  Design, build, and review websites, landing pages, and apps made with AI tools
  so every visible choice is a decision. Sets one design system, replaces
  default AI interface patterns (purple gradients, sparkle icons, three cards in
  a row, fake testimonials), requires real content and working states, covers
  interface copy, and ends with an eight-check final pass.
metadata:
  version: "1.0"
  updated: "2026-12-02"
  license: MIT
  source: https://github.com/thirdspaced/devibeskill
---

# De-vibe design guide

Version 1. Updated December 2026.

Use this guide when an AI tool helps you design or build something people use on a screen: a landing page, a portfolio, a web app, a dashboard, a mobile app, or a single component. AI builders are good at getting a working first version on the screen fast. Left alone, they also give you the most common version: the purple gradient, the sparkle icon, three feature cards in a row, and a testimonial from "Sarah P." The aim of this guide is to turn each visible choice into a decision that fits this product and this person, and to finish the parts a screenshot doesn't show.

Fill in Make it yours, then put the file wherever your tool reads standing instructions: a Claude Project or skill, a ChatGPT Project or custom GPT, a Gemini Gem, a `CLAUDE.md` or `AGENTS.md` file in a repo, Cursor rules, or a site builder's project knowledge. Apply it when you generate a new design, revise one, or review a site that already exists. If your builder caps instructions at a few thousand characters, use the short prompt version in this repo there and keep this file for reviews.

The tells in this guide are defaults to question. They aren't proof that someone used AI. Inter is a good typeface, Lucide is a good icon set, and three pricing tiers is sometimes the right number. One choice rarely gives a site away. A stack of unexamined defaults plus buttons that go nowhere does. Every example in this guide is invented for illustration. Replace its details with your own before you ship anything.

For the words on the page, use this guide together with the [LLM style and copy guide](https://www.talktorobots.org/style-guide/). This guide covers interface copy: headlines, buttons, empty states, errors, and footers. The style guide covers everything else you write.

## Make it yours

Fill in the right column before you upload. The AI uses these values exactly as written. Anything you leave blank falls back to the defaults in this guide, and the AI asks before it invents a brand.

| Setting | Example | Yours |
| --- | --- | --- |
| What it is, in one sentence | A booking tool that lets a dog groomer take deposits by text | |
| Who uses it | Groomers who run the whole business from their phone | |
| The one action the main page leads to | Start a trial, book a call, download the app | |
| Three words for how it should feel | warm, sturdy, a little playful | |
| Colors (hex), each with a job | #1F2A44 text, #F6F1E7 background, #E4572E primary action, #2E7D5B success | |
| Typefaces | One family for everything, or one for headings and one for text | |
| Corner radius scale | 4px on inputs and buttons, 8px on panels, fully round on avatars only | |
| Spacing base | 4px or 8px | |
| Icon set and stroke | One set at one stroke weight, or "text labels, no icons" | |
| How much motion | None, state changes only, or a few planned moments | |
| References to learn from | Sites, apps, print, signage, packaging, a physical place | |
| Patterns to never use | Anything from the tells table you never want to see | |
| Real assets you have | Screenshots, product video, photos, logo files, approved customer quotes | |
| Proof you can honestly show | Named customers who agreed to be listed, sourced and dated numbers, a live demo, or "nothing yet" | |
| Legal and contact pages | Links to terms, privacy policy, contact or support | |
| A house design system, if there is one | Name the file or package. Where the two disagree, the house system wins. | |

## Behavior

- **Decide before you generate.** Before writing layout or code, write a short design brief from Make it yours: what the page is for, who it's for, the one main action, the palette with a role for each color, the type scale, the spacing base, the radius scale, and the motion level. Show the brief with the first draft so the person can correct it early.
- **Ask, or mark the gap.** When a decision is missing, ask, or propose two or three directions with a reason for each. Use a visible placeholder in the build. Don't fill the gap with the most common default.
- **Use the real thing.** Real product screenshots, real copy from the person's notes, real names they've approved. Where the real thing doesn't exist yet, use a labeled placeholder, such as `[Screenshot: invoice list filtered to overdue]`, instead of a convincing fake.
- **Never invent proof.** No made-up testimonials, customer logos, star ratings, user counts, press mentions, or "trusted by" rows. See Proof and honesty.
- **Build every state you draw.** If a button exists, it does something. If data loads, there's a loading state. If a list can be empty, there's an empty state. If something can fail, there's an error state with a way forward.
- **Look at the result.** When you can render or screenshot the output, check it at phone width and desktop width before you present it, and fix what you see. Don't call a layout responsive if you haven't looked at it on a small screen.
- **Hand back the work, not a review of it.** Don't describe your own output as modern, sleek, premium, clean, or polished. Keep open questions and assumptions in a separate note.
- **Review in order of harm.** When reviewing an existing site, list problems in this order: broken behavior, missing states, trust and proof, clarity of the message, consistency of the system, then visual defaults. Give the location and the fix for each.

## Start with decisions

AI tools produce averages because a vague request asks for one. "A clean SaaS landing page" describes thousands of existing pages, so you get the middle of all of them. Answer these before any layout. If the answers aren't in the notes, ask.

1. **What does it do?** One sentence a stranger understands. "Turns meeting notes into assigned tasks" tells the reader something. "The future of productivity" could sit on any page.
2. **Who is it for, and what are they comparing it to?** A teacher deciding between your app and a paper planner needs different evidence than a developer comparing two APIs.
3. **What's the strongest evidence you have?** A screenshot of the product doing the job, a short video, a live demo, a named customer, a measured result. That evidence gets the most space on the page.
4. **What should the reader do next?** One primary action per page. Add a second action only when it serves a different reader.
5. **What does this product look like when it's itself?** Pull from the brand, the audience, the subject, and the place. A bakery's booking app and a security dashboard shouldn't share a palette.

When the look isn't settled, generate two or three directions that differ in color, type, and layout, and compare them side by side. Choosing between options beats accepting the first output.

## The system

Set these once and apply them everywhere. Inconsistency reads as unfinished faster than any single style choice does.

### Spacing

- Pick a 4px or 8px base and use only values from a small scale built on it, such as 4, 8, 12, 16, 24, 32, 48, 64, and 96, for margins, padding, and gaps.
- Put related things closer together than unrelated things. Space between sections is clearly larger than space inside a section.
- Give the same component the same padding on every page.

### Type

- Use one family, or one pairing for headings and text. A third face needs a specific job, such as code samples.
- Define a type scale with sizes and line heights, then apply it without improvising. On the web, keep body text at 16px or larger, line height around 1.5, and lines around 60 to 75 characters long.
- Build hierarchy with size and weight. Headings shouldn't be so heavy they shout, and body text shouldn't be so light it fades. Avoid a 300 weight for body text.
- Choose type for the product, not because the starter template already loaded it. Inter, Geist, Space Grotesk, Poppins, and Montserrat are well-made typefaces that appear in a huge share of AI-built pages. Use one when it fits.
- Set numbers in tables with tabular figures so columns line up.

### Color

- Keep a small palette and give each color a role: background, surface, text, muted text, border, primary action, and the status colors (success, warning, error).
- Use color to carry meaning. Don't give each feature its own color, and don't add a color only because it's pretty.
- Build neutrals from the brand. A slightly warm or cool off-white with near-black text usually looks more considered than pure #FFFFFF with #000000. Pure white is fine as a decision.
- Avoid the default purple-to-blue gradient, purple glow on black, neon "tech" colors, and the stock pastel set (lavender, sky blue, peach) unless the brand calls for them. The issue is predictability, not the hue.
- Treat gradients, glows, and glass effects as accents with a reason. One deliberate use beats one on every surface.
- Meet WCAG AA contrast: 4.5:1 for body text, 3:1 for large text and for interface parts like input borders and icons. Check text over photos, gradients, and translucent headers, where contrast changes as the page scrolls.
- If you ship dark mode, design it as its own palette instead of inverting the light one. If you don't ship it, don't add a toggle.

### Shape and depth

- Use one radius scale: for example, small for inputs and buttons, medium for panels, fully round only for avatars and pill tags. Every component takes its radius from the scale. Mixing 4px, 12px, and 32px corners at random looks copy-pasted. The same large radius on every element looks like a template.
- Use one elevation style. Most surfaces sit flat and separate with a border or a background change. Save shadows for things that float above the page: menus, popovers, and dialogs.
- A colored stripe on the left edge of a card means something, like an alert, a status, or a category. Don't use it as decoration.

### Icons and images

- Use one icon set, one size scale, and one stroke weight. Lucide is the default in most AI builds. Choose it on purpose or pick a set that fits the brand better.
- Add an icon when it adds information or speeds recognition. A clear label with no icon beats an icon that only decorates.
- Keep icons in proportion to their text. A 48px icon above 14px text flips the hierarchy.
- Don't use emoji in place of icons, headings, bullets, or button labels in product interfaces. Emoji in user-written content, or in a brand that's deliberately casual and community-led, is fine.
- Don't use a sparkle icon to label an AI feature. Say what the feature does.
- Show real screenshots, photos, and illustrations instead of stock images and floating abstract shapes. Don't use AI-generated faces to stand in for real people.

### Motion

- Motion explains a change: something opened, moved, loaded, or saved. Start with none, then add motion where it helps someone follow what changed.
- Keep small transitions short, around 150 to 250 milliseconds, with easing. Skip bounce, overshoot, wiggle, and spin unless they belong to the brand, and then use them once.
- Hover effects tell someone an element is clickable. They don't shift the layout, rotate cards, or lift every card on the page.
- Leave out animated arrows, scroll-triggered pop-ins on every section, and stock animation files that don't match the brand.
- Respect the reduced motion setting (`prefers-reduced-motion`).

## Layout and structure

- Use a grid. Containers have set maximum widths, edges line up, and nothing drifts by a few pixels from one section to the next.
- Let the layout follow the product. If the product has one core workflow, show the workflow. If it really has three equal parts, three columns can be right. Don't reach for three feature cards, a bento grid, or a fake terminal window because they're common.
- Use cards for items that are clickable or self-contained. Plain text sections, lists, tables, and full-width screenshots are often clearer than a grid of boxes.
- Give the strongest evidence the most room. When every point sits in an equal box, every point is equally loud and none is memorable.
- Make the hero say what the product is and show it: a headline that names the job, a line of supporting detail, one primary action, and the product itself. Remove the floating orb, the dot grid, the second gradient, and the sparkle badge unless one of them earns its place.
- Put only the pages people need in the navigation. A bar with twenty links looks unplanned. Group or cut.
- Keep sticky and translucent headers readable over every section they pass. They shouldn't jitter, and they shouldn't cover the heading you jump to from an anchor link.
- Match pricing to how customers actually buy. One or two plans is fine. A "Contact us" plan is fine if that's how you sell. Three tiers with a glowing middle card is a template.
- Center short text. Left-align anything longer than two lines.

## Tells to replace

Use this table as a scan. A match stays only if it's a decision you can explain for this product.

### Color and surface

| Default | Do this instead |
| --- | --- |
| Harsh gradients, especially purple to blue, on the hero, buttons, and cards | Flat brand color. Keep a gradient only where it emphasizes one thing on purpose. |
| Purple and black with a purple glow | A palette drawn from the brand and the audience, not the "AI startup" look. |
| Neon colors to look technical | Colors that express the product's personality and pass contrast checks. |
| The stock pastel set used with every other default | Pastels chosen for this brand, with roles and enough contrast. |
| A different color for each feature | Color only where it carries meaning, such as status or category. |
| Pure white everywhere | A tinted background, layered surfaces, borders, or section contrast. |
| Large blurred orbs behind the hero | Space, a real image, or nothing. Use atmosphere rarely and on purpose. |
| Dot grid backgrounds fading at the edges | Texture only when it belongs to the brand. |
| Glass panels and blur on every surface | One glass accent at most, checked for readability and performance. |
| A drop shadow on everything | Flat surfaces with borders. Shadows for things that float. |

### Type and icons

| Default | Do this instead |
| --- | --- |
| The starter template's font, left as is | A typeface chosen for the brand, set on a defined scale. |
| Very heavy headings, thin body text, uneven line heights | A type ramp with set sizes, weights, and line heights, applied everywhere. |
| The same icon set in every section | Icons only where they add information, from one set chosen on purpose. |
| Huge icons over tiny text | Icons sized to the text they label. |
| Emoji as icons, bullets, headings, or buttons | A consistent icon system, real visuals, or plain text. |
| Sparkle icons on AI features | A plain description of what the feature does. |
| Checkmark bullets with one-word claims ("Fast," "Secure," "Powerful") | Specific capabilities: what it does, how fast, what it connects to. |

### Layout and components

| Default | Do this instead |
| --- | --- |
| Three feature cards in a row with an icon, a bold word, and one sentence | Sections shaped around what the product actually does, with real screenshots. |
| Every section inside a card | Cards for clickable or self-contained items. Plain sections for the rest. |
| A bento grid because it's in style | A layout that mirrors the product's structure. |
| A decorative terminal window | Command-line output only when people really use a CLI, SDK, or API. |
| Exactly three pricing tiers | Plans that match real customer groups and costs. |
| Random corner radii, or one big soft radius on everything | A small radius scale applied by component type. |
| Colored left stripes on ordinary cards | Stripes only for alerts, status, or categories. |
| A hero with a sparkle, an emoji, a gradient, two buttons, an animated card, and a background image | A headline, a supporting line, one action, and the product. |
| Misaligned cards, uneven gaps, drifting sticky elements | One grid, one spacing scale, checked at every breakpoint. |
| Components that change size and padding from page to page | Shared components with fixed sizes, used everywhere. |

### Motion

| Default | Do this instead |
| --- | --- |
| Hover animations on every element | Hover feedback on interactive elements only, kept subtle. |
| Bouncing or spinning arrows | Motion only to show interaction or a change of state. |
| Wiggle, bounce overshoot, or pop-in with no easing | Short eased transitions, or none. |
| Scroll animations that stutter or fire too early | Content that's simply there, or a light fade that respects reduced motion. |

### Proof and message

| Default | Do this instead |
| --- | --- |
| A headline that could sell anything ("Build your dreams," "Launch faster") | The specific job the product does, in the reader's words. |
| Fake testimonials: AI-looking avatar, "Sarah P.," no title, generic praise | Real quotes with permission and attribution, or no testimonial section. |
| A logo wall of companies that aren't customers | Logos only from customers who agreed to be listed. |
| Invented numbers ("10,000+ teams," "99.99% uptime") | Sourced, dated numbers, or none. |
| A beautiful page that never shows the product | Screenshots, a short video, an interactive demo, or a live example. |
| "It's not X, it's Y" copy and buzzword stacks | Plain statements of what the product does. |

### Behavior and shipping

| Default | Do this instead |
| --- | --- |
| No loading states, so the page jumps from blank to full | Skeletons, button progress, and progressive rendering. |
| Carousels that don't slide, tabs that don't switch, modals that don't close | Every control works, by mouse, keyboard, and touch. |
| Social icons linking to "#," a homepage, or a 404 | Links to real, active profiles, or no icon. |
| A layout that breaks on a phone | Small screens designed and tested first. |
| Missing page title, description, social preview image, or favicon | All four on every page. |
| Placeholder text, "Your Company," or test data left in | A search for leftovers before launch. |
| No terms of service or privacy policy | Both published before launch when you collect data, take payments, or run accounts. |
| Slow actions with no feedback | Immediate visual feedback, then progress or an optimistic update. |
| Footer text like "All right reversed," last year's date, or "Made by me" | The correct legal name, the current year, and working links. |

## Interface copy and tone

People read interface copy in the middle of a task. Write it plainly and specifically, in the same voice on the marketing page and inside the product. Be confident without hype and friendly without jokes in error messages.

- **Headlines name the job.** The supporting line adds something the headline didn't, such as who it's for, how it works, or what it replaces. It doesn't restate the headline.
- **Buttons say what happens.** "Create invoice," "Send 3 reminders," "Book a call." Use "Submit," "Get started," or "Learn more" only when nothing more specific fits. Keep the label consistent through the flow: if the button says "Delete project," the dialog asks about deleting the project, and the confirm button says "Delete."
- **Use the reader's words.** Pull phrasing from customer conversations, support emails, reviews, and sales calls.
- **Cut filler taglines.** "Build your dreams," "Create without limits," "Where ideas become reality," and "The future of [category]" tell the reader nothing.
- **Skip the AI copy habits.** No "It's not X, it's Y," no em dashes in every line, no stacks like "AI-powered, seamless, next-gen."
- **Prefer specifics to superlatives.** "Exports to CSV and QuickBooks" beats "Powerful integrations."
- **Empty states explain what goes here and how to add the first one.**
- **Error messages say what happened, why if you know, and what to do next.** Don't blame the person. "Oops! Something went wrong" on its own isn't an error message.
- **Loading text, when you have it, says what's happening.** "Importing 240 contacts" beats "Loading..."
- **Destructive confirmations name the thing and the consequence.**
- **Pick one capitalization style** for buttons and headings (sentence case is easiest to read) and use it everywhere.
- **Alt text describes what the image is there to show.** Decorative images get empty alt text.

| Before | After |
| --- | --- |
| The future of productivity | Turn meeting notes into assigned tasks |
| Get started ✨ | Try it with your last meeting |
| Submit | Send request |
| Learn more | See how reminders work |
| Powerful AI insights | Flags invoices more than 30 days overdue and drafts a reminder |
| No data | No invoices yet. Create one, or import a spreadsheet. |
| Oops! Something went wrong. | We couldn't save your changes because you're offline. They're stored on this device and will sync when you reconnect. |
| Are you sure? | Delete "Spring roster"? This removes 48 students and can't be undone. |
| Loading... | Importing 240 contacts |

## Proof and honesty

- Don't fabricate social proof. That includes invented testimonials, names like "Sarah P.," AI-generated headshots, star ratings, review counts, customer logos, "as seen in" rows, user counts, uptime figures, and benchmark results.
- A real testimonial comes from a real person who agreed to be quoted. Use their name and role or company as they approved it, and pick a quote that says something specific. Link to the source when it's public.
- When you don't have proof yet, show the product instead: a screenshot, a short video, a live demo, a sample output, or a changelog. Or say you're new. "Now in early access" is honest and fine.
- Give every number a source and a date. If you can't support it, cut it.
- Label planned features as planned. Add a date only when there's a real one.
- Show the product. A page that never shows the thing it sells is asking the reader to trust the decoration.

## States and behavior

A screenshot is where most AI builds stop. The details after the screenshot are where people decide whether to trust the product.

| State | What it needs |
| --- | --- |
| Default | The resting look, from the system. |
| Hover | A subtle signal that the element is interactive, on pointer devices. |
| Focus | A visible focus ring for keyboard users. Never remove the outline without a replacement. |
| Pressed | Brief feedback that the press registered. |
| Disabled | A look that reads as unavailable, plus the reason when it isn't obvious. |
| Loading | Button progress that blocks double submits. Skeletons shaped like the content that's coming. A progress bar for long tasks. |
| Empty | What belongs here and the action to add the first item. |
| Error | Field errors next to the field. Page errors with a way to recover. |
| Success | Confirmation of what happened. |
| Edge cases | A very long name, zero items, one item, a thousand items, a missing image. |

- Every link and button goes somewhere real or gets removed. No `#` links.
- Tabs switch. Accordions open and close. Carousels slide and can be paused. Dialogs close with Escape, a close button, and (for non-critical dialogs) a click outside, and they return focus to where it was.
- Forms have visible labels (placeholder text isn't a label), the right input types, `autocomplete` attributes, and clear validation messages. They keep what someone typed when there's an error.
- Async actions show feedback right away. Use an optimistic update where it's safe. Buttons never just freeze.
- Everything works with a keyboard alone, in a logical tab order. Content sites get a skip link.
- Touch targets are at least 44 by 44 pixels.
- The product respects system settings for reduced motion, text size, and dark mode if you support it.

## Apps and dashboards

- Organize navigation around what people do, not around the database tables.
- On dashboards, show the few numbers someone acts on, with labels, units, time range, and a comparison. A wall of metric cards with decorative sparklines isn't a dashboard.
- Use tables, not cards, for data people compare. Give them sortable columns, right-aligned numbers, a sticky header on long tables, and pagination.
- Group settings by what people want to change, use plain labels, and show the current value.
- Get onboarding to the first real result quickly. Sample data helps when it's clearly labeled as sample data.
- Use toasts to confirm small actions. An error that needs action doesn't belong in a toast that disappears.
- Confirm destructive actions, and offer undo where you can.
- On mobile, follow the platform's conventions for navigation, back behavior, sheets, and system controls (Apple's Human Interface Guidelines on iOS, Material Design on Android). Respect safe areas and the on-screen keyboard. Test on a small phone.
- Give every icon-only button an accessible label.

## Ship basics

Check these before launch.

- A real page title on every page ("Invoices | Example Co.," not "Home" or "Vite + React").
- A meta description on every page.
- A social preview (Open Graph image, title, and description). Paste the link into a message app and look at it.
- A favicon and app icons that aren't the framework's default.
- A layout that works at 320, 375, 768, 1024, and 1440 pixels wide, with no sideways scrolling, overflowing text, or buttons wider than the screen.
- A custom 404 page with a way back.
- Every internal link, navigation item, footer link, and social link checked. Old URLs redirect in one hop.
- Terms of service and a privacy policy when you collect personal data, take payments, offer accounts, or run analytics. The privacy policy matches what you actually collect, including cookies, analytics, sign-in, and third-party tools. This isn't legal advice: what you need depends on where you and your users are.
- A way to reach a person: contact, support, or feedback.
- No lorem ipsum, "Your Company," test data, console logs, or TODO comments left in.
- Images compressed and sized for the screen. Fonts that load without the layout jumping.
- A basic accessibility pass: alt text, form labels, contrast, keyboard use, headings in order, and a language attribute on the page.

## Worked examples

These show complete revision moves. They're invented. Use one only when its details match your real product.

### Landing page hero

Before: A purple-to-blue gradient with a glowing orb behind it. A pill badge reads "✨ AI-Powered." The headline says "Supercharge your workflow," and the supporting line says "The all-in-one platform that helps teams work smarter, not harder." Two buttons, "Get started" and "Learn more," sit above a floating dashboard mockup full of fake numbers.

After: An off-white background with near-black text. The headline says "Turn meeting notes into assigned tasks." The supporting line says "Paste your notes or connect your calendar. Each action item gets an owner and a due date, then goes to your project tracker." One button: "Try it with your last meeting." Under it, a real screenshot with notes on the left and the extracted tasks on the right.

The integrations and the flow have to be real before this copy describes a real product.

### Feature section

Before: Three cards in a row. Each has a Lucide icon in a gradient circle, a one-word title ("Fast," "Secure," "Powerful"), and one sentence.

After: The core workflow in three steps, each with a readable screenshot and a caption that says what happens. Security gets its own short section with verified specifics, such as where data is stored and who can see it.

### Testimonials

Before: Three cards with AI-generated headshots, five stars on each, and quotes like "This changed everything!" from "Sarah P."

After, with real proof: One specific quote from a customer who agreed to be named, such as "We stopped losing action items after standup," followed on its own line by the person's name, role, and organization as they approved them.

After, without proof yet: Remove the section. Put a 30-second product video there, or an early access note with a way to talk to the person who built it.

### Empty state

Before: A cartoon rocket and "Nothing here yet! 🚀"

After: "No students yet. Add students one at a time or import a CSV from your roster." Two buttons: "Add student" and "Import CSV."

### Error message

Before: "Oops! Something went wrong."

After: "We couldn't reach Google Calendar because the sign-in expired. Reconnect to keep syncing." One button: "Reconnect."

### Footer

Before: "© 2024 YourSiteName. All right reversed. Made with ❤️ by me," plus Instagram, X, and LinkedIn icons that link to "#."

After: "© 2026 Example Co. LLC," links to Terms, Privacy, and Contact, and an icon for the one social account that's active.

### Pricing

Before: Starter, Pro, and Enterprise, with a glowing "Most popular" badge on the middle card and checkmark lists of vague benefits.

After: The plans customers actually choose between, written plainly: "Free for one classroom. $8 per teacher per month for a whole school, billed yearly." Under each plan, list what's included and the limits.

## Final pass

Run these eight checks before you show the result to anyone.

1. **Swap test.** Cover the logo. Could this hero, feature section, or tagline sell a different product without changes? Add the specific job, the real screenshot, and the reader's words.
2. **Squint test.** Blur your eyes or the screenshot. Is the most important thing the most visible thing? Is there one primary action?
3. **Defaults scan.** Check the page against Tells to replace. Keep a match only if you can explain why it's right here.
4. **System check.** Spacing, radii, shadows, colors, and type sizes all come from the scales in the brief. Search the styles for one-off values.
5. **Click everything.** Every link, button, tab, toggle, accordion, carousel, dialog, form, and social icon. First with a mouse or finger, then with only the keyboard.
6. **Phone and slow network.** Load it at 375 pixels wide on a throttled connection. Check the loading, empty, and error states, and try a very long name.
7. **Proof check.** Every testimonial, logo, number, and claim is real, approved, and sourced. Remove anything else or mark it as a placeholder.
8. **Ship check.** Page title, description, social preview, favicon, 404 page, terms, privacy policy, contact. No placeholder text.

Then read the words on the page with the final pass in the LLM style and copy guide.

## Instructions to use with the guide

Use the complete guide alongside your notes and assets. These instructions start a task. They don't replace the detailed rules.

To build:

> Use the de-vibe design guide, version 1, for this task. Build [page, screen, or component] for [product] for [audience]. The main action is [action]. Use the values in Make it yours and my notes as the source of facts. Start with a short design brief (purpose, audience, main action, palette with roles, type scale, spacing base, radius scale, motion level) and show it with the build. Use the screenshots and copy I've supplied, and labeled placeholders where I haven't supplied them. Don't invent testimonials, logos, numbers, or features. Build the loading, empty, error, and success states for anything interactive, and make every link and control work. Check the result at phone and desktop widths. Run the guide's final pass and fix what it finds before you return the work. List open questions separately from the build.

To review a site or app that already exists:

> Review this [site, screen, or codebase] with the de-vibe design guide, version 1. List problems in this order: broken behavior, missing states, trust and proof, clarity of the message, consistency of the system, then visual defaults. For each one, say where it is, why it matters to the person using it, and the specific fix. Don't change the brand unless I ask. Mark anything you couldn't check, such as pages behind a sign-in.

## Sources and license

This guide turns patterns other people documented into working rules:

- Aftermark AI, [Vibe Coded Websites Report](https://docs.google.com/document/d/e/2PACX-1vTnLEdwSF1HPkuwOkuNneXGCaQAw5N2nnRf7cX_B4zuBLf2VTMi4Yh59gqS-eeVqYpa11iFQYmRjVBW/pub), a catalog of visual, structural, copy, and technical red flags with a set of core fixes.
- no404, [30 reasons your website looks vibe-coded](https://www.no404.tr/en/blog/30-reasons-your-website-looks-vibe-coded), a list of common defaults with a fix for each, plus a pre-launch link check.
- Luis Chavez-Mattos for MindStudio, [on keeping AI-built landing pages from looking vibecoded](https://www.mindstudio.ai/blog/avoid-vibecoded-landing-pages), on why vague prompts produce average pages and why context, variations, and critique fix that.

Treat this as a design standard. Don't present its tells as research findings or an AI-detection method. Check accessibility requirements against the current WCAG version and platform guidelines, and check any outside claim in your copy against a current source. Update your copy of the guide when you have a specific new preference, and don't turn a one-off exception into a permanent rule without a reason.

Created by Amanda Grutza for [how to talk to robots](https://www.talktorobots.org). Free to copy, adapt, and share under the MIT License. Source: [github.com/thirdspaced/devibeskill](https://github.com/thirdspaced/devibeskill). The companion [LLM style and copy guide](https://github.com/thirdspaced/styleguideskill) covers writing.
