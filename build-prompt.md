# Build prompt: privacy resource in Astro

Paste this into Claude Code or another coding agent, in an empty project folder that holds:

- `docs/design.md`: the design guide (version 0.5 or later).
- `docs/page-outlines.md`: the page outlines doc, exported as Markdown.

---

You are helping me build a static website in Astro: a free, plain-English privacy resource for UK households. Many readers are older, on a phone, under stress, or have weaker eyesight. Read these files fully before doing anything:

- docs/design.md: the design guide. Treat every rule in it as a requirement. Items marked "Open" are undecided. Use a sensible placeholder for each one and list them back to me.
- docs/page-outlines.md: the page list, sitemap groups and the content outline for each page.

## Where the site lives

- The code is in a GitHub repository. The repository name and URL are [REPO_URL]. Commit to a branch, not directly to main, and tell me the branch name.
- The site is hosted on bunny.net, using the Pull Zone `plain-privacy`, and served from my own domain, plainprivacy.co.uk. The build command is `npm run build` and the output directory is `dist`. Do not add a hosting adapter; the site is static.
- Do not add any analytics. Do not add any script, embed or stylesheet that loads from another domain.

## What to build first

This first round sets up the foundation and one finished example. It is not the whole site.

1. A new Astro project using the latest stable version, with TypeScript and static output only. No UI framework (no React, Vue or Svelte) and no Tailwind.
2. A global stylesheet that defines every design token in docs/design.md as a CSS custom property. Use the Client-First names exactly as the guide gives them, such as --brand--blue and --_theme---text--primary. Style the body, h1 to h3, p and a elements from those variables. Add the utility classes the guide uses: text-size-small, text-weight-bold, heading-style-h1 to h3, margin, padding and gap classes for the six spacing sizes, icon-1x1-small, container-small and text-rich-text.
3. Self-hosted fonts. I'll put the two WOFF2 files (Literata and Atkinson Hyperlegible Next) in public/fonts/. Write the @font-face rules with font-display: swap. Do not use Astro's Fonts API or any font provider that downloads from Google or another CDN.
4. A base layout that follows the core structure in the guide: page-wrapper, a header with the main menu, main-wrapper, then a footer. Sections use <section class="section_[identifier]">.
5. These components, with the class names, markup and behaviour in docs/design.md: Tip, Tag (label and link variants), Term button with Term definition dialog (native <dialog>, focus returns to the word, works as a plain link without JavaScript), Ask for help link, and Checklist (no form, ticks saved in localStorage only, with the line under the list saying so).
6. Content collections:
   - guides: one Markdown file per situation page. Its front matter covers title, group (and an optional second group), who it's for, a time estimate, the most important step, words to know, an ask-for-help note, sources and a last-checked date. Also include a list of everyday phrasings for search.
   - terms: one file per word to know, with the meaning, an optional example, other names, and the guides that use it.
7. Pages:
   - A situation page template that renders the shared page shape described at the top of docs/page-outlines.md.
   - One finished guide, "Selling or giving away an old phone or computer", built from its outline. Mark any step you are unsure of with a visible TODO. Do not invent facts.
   - The Words to know A to Z page, with the letter strip, generated from the terms collection.
   - A simple home page with the situation groups as large links and the guide cards. Leave search as a placeholder for now. Search will later use Pagefind, which runs on the reader's own device.

## Privacy rules for the code

- No requests to any domain other than the site's own. No analytics, embeds, CDNs, external scripts or external images.
- Turn off Astro's telemetry (astro telemetry disable) and tell me you have done it.
- Ship JavaScript only for the dialog and the checklist, as small inline scripts. Pages must still be readable with JavaScript off.
- Add a strict Content Security Policy that allows only 'self'. Set it as a meta tag.
- Do not add a _headers file. bunny.net does not read one. If the font files need cache settings on the CDN, list them for me so I can set them in bunny's Edge Rules.

## Accessibility checks before you finish

- One h1 per page, no skipped heading levels, and semantic elements as the guide lists them.
- Every control works with a keyboard and shows the 3 px focus ring.
- Pages work at 320 px wide and at 400% zoom without sideways scrolling.
- No text below 16 px. Tap targets at least 44 × 44 px.

## How to work with me

- Before writing code, give me a short plan and the folder structure, and ask any questions that would change it. Then wait for my go-ahead.
- Work in small steps and commit after each one.
- At the end, list what you built, any rule in docs/design.md you could not follow and why, and every placeholder you used for an Open item.
- Write any visible copy in plain UK English, with short sentences and no jargon.
- Before launch, give me a checklist for the bunny.net settings (Pull Zone hostnames, SSL, Force SSL and Edge Rules) and the network-tab check in docs/design.md. Do not deploy anything yourself.
