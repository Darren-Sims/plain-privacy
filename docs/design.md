# Design guide: privacy resource

Version 0.5, 10 December 2026. Working draft.

This guide sets the visual and interaction rules for the situation-based privacy resource. It covers typography, colour, spacing, components and privacy rules. Class names and CSS variables follow the Client-First V3 conventions by Finsweet. Anything marked **Open** has not been decided yet.

## What changed in version 0.5

- Hosting is decided: Cloudflare Pages, on the site's own domain. The code lives in GitHub. See Hosting and source code.
- The hosting item is closed. Analytics stays open.

## What changed in version 0.4

- The site will not be built in Webflow. Webflow-specific rules have been removed, and Client-First is used only for naming and structure.
- Design tokens are CSS custom properties, named and grouped the Client-First way.
- The two-column breakpoint is back at 900 px, and text blocks are back at `max-width: 68ch`.

## Who the site is for

The readers are individuals and families dealing with a specific situation, such as a new phone, a scam or closing a relative's accounts. Many will be older. Some will be reading on a phone, under stress, with weaker eyesight.

Every rule below comes from three working assumptions about these readers. They read slowly and carefully. They may zoom the page. They may not know technical terms.

## Design principles

1. **Readable before attractive.** Large text, high contrast and short lines come first. Decoration can only be added where it does not get in the way.
2. **Practise what the site preaches.** The site makes no requests to third parties. It sets no tracking cookies and loads no fonts, scripts or embeds from other companies' servers.
3. **One task per page.** Each situation page leads with what to do. Background goes lower down.
4. **Nothing hidden behind hover.** Every tip, definition and help link works by tap, click and keyboard.
5. **Build for the next person.** Class and variable names follow Client-First, so another developer can understand the code without a handover.

## How Client-First applies

The Client-First rules file is written for Webflow. This build uses its naming and organisation rules only.

- Every reused value comes from a CSS variable. Classes use semantic variables (Theme, Typography), never primitives (Base).
- Custom classes contain an underscore (`tip_component`). Utility classes contain dashes only (`text-size-small`). Variants are `is-` combo classes (`tag_component is-link`), which only work on top of their base class.
- Class names are lowercase, with no abbreviations, ordered from general to specific.
- One or two classes per element is normal. Four is the maximum.
- Element styles (`body`, `h1` to `h3`, `p`, `a`) carry the default text styles. Text that follows the defaults gets no class.
- Never put spacing classes on text elements.

### Variable naming

Variables are grouped into collections and groups, and the CSS names show both.

- Base primitives: `--[group]--[name]`, for example `--brand--blue`.
- Everything else: `--_[collection]---[group]--[name]`, for example `--_theme---text--primary`.
- Primitives are named by value (`blue`, `neutral-dark`). Semantic variables are named by purpose (`primary`, `accent`) and never after a colour.

## Typography

### Typeface

| Use | Font | Fallback | Variable |
|---|---|---|---|
| Headings | Literata (variable, self-hosted) | Georgia, then a generic serif | `--font-family--literata` |
| Body, UI | Atkinson Hyperlegible Next (variable, self-hosted) | System stack | `--font-family--atkinson-hyperlegible-next` |

```css
--font-family--literata: "Literata", Georgia, "Times New Roman", serif;
--font-family--atkinson-hyperlegible-next: "Atkinson Hyperlegible Next",
  system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
```

Atkinson Hyperlegible Next was made by the Braille Institute for low-vision readers. Its letterforms keep I, l and 1 apart, which helps with account names and codes. It is free under the SIL Open Font License.

- Serve the font files from the site's own domain. Never link to Google Fonts or another font CDN.
- Ship one variable WOFF2 file for upright Atkinson text. Weights run from 200 to 800, so the file covers every weight the site uses. It is 47,756 bytes.
- No italic file. Italic is used sparingly, so the browser's slanted upright is acceptable for the few places it appears.
- Load both fonts with `font-display: swap` in `@font-face`, so text shows straight away in the fallback font.

Headings use Literata. Darren confirmed this on 10 December 2026, after comparing it with Atkinson headings on a sample page. It departs from the sans-serif headings on GOV.UK, Citizens Advice and the ONS, so it reads as an editorial guide rather than an official one. Test it with readers. Body text stays in Atkinson, because it is the face built for low-vision readers. Headings do not use italic.

- Literata file: upright variable WOFF2, 393,124 bytes, with optical size and weight axes. It is about eight times larger than the Atkinson file. Trimming it needs a subsetting tool with Brotli support, and the file hasn't been checked for its licence or axis ranges.

### Type scale

Body text is 18 px (1.125rem). The root font size stays at the browser default of 16 px, so 1rem = 16 px. Sizes in rem follow the browser's font-size setting and zoom.

The values live in the Typography collection. Each tag group holds font size, line height and weight, for example `--_typography---h1--h1-font-size`.

| Element or class | Typography group | Size | Line height | Weight | Use |
|---|---|---|---|---|---|
| `h1` | H1 | 2.25rem (36 px) | 1.2 | 700 | Page title |
| `h2` | H2 | 1.75rem (28 px) | 1.25 | 700 | Section heading |
| `h3` | H3 | 1.375rem (22 px) | 1.3 | 700 | Sub-section, card title |
| `body` | Body | 1.125rem (18 px) | 1.5 | 400 | Paragraphs, list items, checklist labels |
| `text-size-small` | Font Size › `small` | 1rem (16 px) | 1.5 | 400 | Tags, captions, footer |

Supporting primitives in Base:

- Font Weight: `--font-weight--regular` (400), `--font-weight--bold` (700).
- Line Height: `--line-height--120`, `--line-height--125`, `--line-height--130`, `--line-height--150`.

Rules:

- Nothing below 16 px anywhere on the site. There is no `text-size-tiny`.
- Body size stays 1.125rem at every screen width.
- **Open:** smaller heading sizes on narrow screens. If they are used, change the Typography variables inside a media query, not the elements.
- **Open:** H4 to H6 styles. They are not used yet. Any value must be 1rem or above.
- Checklist labels, tip text and definitions use body size, not small.
- Do not use weights below 400. Use 700 for emphasis and headings, not 800. For bold text inside a sentence, use `text-weight-bold`.
- Choose the heading tag for document structure. Use `heading-style-h2` and similar classes only to make one heading look like another while keeping the correct tag.
- Keep text blocks to `max-width: 68ch`.
- Left-align all body text. Do not justify.
- Use italic sparingly. Do not use all capitals for anything longer than an abbreviation.
- Long-form guide content sits in a `text-rich-text` wrapper and is styled through nested element selectors. Do not add classes to elements inside it.

## Colour

The palette is Option A, paper and ink. Darren chose it on 10 December 2026 as the working palette, for now.

Each colour is a Base primitive. Classes use the Theme variable that references it.

| Role | Hex | Base primitive | Theme variable | Use |
|---|---|---|---|---|
| Page | #FFFFFF | `--neutral--white` | `--_theme---background--primary` | Background |
| Text | #1F1F1F | `--neutral--neutral-darkest` | `--_theme---text--primary` | Body text, headings |
| Muted text | #555555 | `--neutral--neutral-dark` | `--_theme---text--secondary` | Captions, secondary text |
| Accent | #1B4F8A | `--brand--blue` | `--_theme---link--primary`, `--_theme---border--accent`, `--_theme---background--accent`, `--_theme---system--focus` | Links, tip border, tags, checkbox fill, focus ring, "Ask for help" link |
| Tip background | #EEF3F9 | `--brand--blue-lightest` | `--_theme---background--secondary` | Tip box |
| Control border | #767676 | `--neutral--neutral` | `--_theme---border--primary` | Inputs, checkboxes, buttons |

**Open:** values for the Button Primary group, which styles the "Ask for help" link.

Key contrast ratios, calculated by hand from the WCAG formula: text on page 16.5:1, accent on page 8.3:1, control border on page 4.5:1. Confirm these with a contrast checker before launch.

Any palette must meet these limits.

- Body text against its background: aim for 7:1, never below 4.5:1 (WCAG 1.4.3 and 1.4.6).
- Large text (24 px and up, or 19 px bold and up): at least 4.5:1.
- Borders of inputs, checkboxes and buttons, and focus indicators: at least 3:1 against adjacent colours (WCAG 1.4.11).
- Never use colour alone to carry meaning. Tags, warnings and ticked states also need text or an icon (WCAG 1.4.1).
- Links are underlined in body text. Set this on the `a` element style.
- Test the palette in light mode first. **Open:** whether to offer a dark mode. If it goes ahead, redefine the Theme variables under a `theme-dark` class or a `prefers-color-scheme` media query.

## Spacing and layout

### Spacing scale

Spacing uses an 8 px scale, with one 4 px step. The values sit in the Spacing group of the Layout collection, for example `--_layout---spacing--small`.

| Old token | Client-First size | Value |
|---|---|---|
| `--space-1` | `xxtiny` | 0.25rem (4 px) |
| `--space-2` | `xtiny` | 0.5rem (8 px) |
| `--space-3` | `xxsmall` | 1rem (16 px) |
| `--space-4` | `small` | 1.5rem (24 px) |
| `--space-5` | `medium` | 2rem (32 px) |
| `--space-6` | `large` | 3rem (48 px) |

- Use only these six sizes.
- Utility classes follow the same names: `margin-bottom-small`, `padding-top-medium`, `gap-xtiny`. Direction and size are always one class.
- The gap between tap targets never drops below `xtiny` (8 px).

### Applying spacing

- Paragraph spacing: `small` (1.5rem) between paragraphs. Set it on the `p` element style and inside `text-rich-text`.
- Space between a heading, text and a button: a spacing block or spacing wrapper, such as an empty div with `padding-bottom-small`.
- Equal space between items in a list, such as checklist items or tags: flex or grid gap on the parent.
- Inner padding of tips, tags and the dialog: padding on the component's custom class, using Spacing variables.

### Layout

- Single column on every screen size for situation pages. A second column is allowed on the home page and section pages above 900 px. Build columns with a custom class using grid.
- The page must work at 320 px wide and at 400% zoom without sideways scrolling (WCAG 1.4.10).
- Tap targets: at least 44 × 44 px (2.75rem), with at least `xtiny` between neighbouring targets. Store the minimum as `--_sizes---tap-target--minimum`.

### Page structure

Every page uses the Client-First core structure:

```
body
  div.page-wrapper
    header.nav_component
    main.main-wrapper
      section.section_[identifier]
        div.container-[size]
          [content]
    footer.footer_component
```

- Padding goes straight on each `section_` class. Left and right use `--_layout---spacing--global-padding`. Top and bottom use a Section Padding variable (`small`, `medium` or `large`).
- **Open:** values for `global-padding`, the three Section Padding sizes and the container widths.
- Section identifiers describe the content. Examples for a situation page: `section_situation-header`, `section_checklist`, `section_words-to-know`, `section_help`.
- Each section has a heading. Each page has one H1 and no skipped heading levels.
- Keep `body` styles to typography and background colour. Page-wide styles go on `page-wrapper`.
- Do not add `overflow: hidden` to `page-wrapper`. It stops `position: sticky` on everything inside.

## Focus and interaction

- Every interactive element has a visible focus style: a 3 px solid outline with a 2 px offset, in a colour that meets 3:1.
- Set it once in the global stylesheet with `:focus-visible`, using `--_sizes---focus--width` (3px), `--_sizes---focus--offset` (2px) and `--_theme---system--focus`. Keep these in px.
- Do not remove focus outlines with `outline: none` unless a replacement style is in place.
- Respect `prefers-reduced-motion`. No animation is needed for anything to work.
- No pop-ups, modals or timed messages on page load.
- The term definition is the only modal on the site. It opens only when the reader taps a word.

## Components

A component's outer element takes the `_component` class. Class names describe where an element is used, not where it sits in the markup.

### Tip

A short piece of practical advice that sits inside a page.

- Classes: `tip_component` on the wrapper, `tip_icon` with `icon-1x1-small` (20 px) on the lightbulb icon, `tip_text` on the advice.
- Box with a 4 px left border in `--_theme---border--accent` and a `--_theme---background--secondary` fill.
- Padding: `xxsmall` top and bottom, `small` left and right.
- Starts with the word "Tip" in bold, followed by the advice, so meaning does not depend on colour.
- Body text size. One to three sentences.
- Use an `<aside>` with `aria-label="Tip"` if it stands apart from the main text, or a `<p>` with the class if it sits in the flow.

### Tag

A label that shows what a page covers, such as "Phones" or "Takes 10 minutes".

- Classes: `tag_list` on the parent (flex, gap `xtiny`), `tag_component` on each tag, `tag_component is-link` for a tag that links.
- Rounded rectangle, `text-size-small`, 2 px border in `--_theme---border--accent`. Corner radius uses `--_sizes---border-radius--small`, set to 0.375rem (6 px).
- Minimum height uses `--_sizes---tap-target--minimum`.
- If a tag links to a filtered list, the whole tag is the link and meets the 44 px target height.
- If a tag is only a label, it is plain text in a styled `<span>`, not a button.

### Term definition

An explanation of a technical word, such as "two-factor authentication". Decided 10 December 2026: a brief definition opens in a modal, and a separate Words to know page collects every term.

- Classes: `term_button`, `term_icon`, `term-dialog_component`, `term-dialog_header`, `term-dialog_heading`, `term-dialog_close`, `term-dialog_link`.
- The term is shown with a dotted underline and a small "i" icon. The icon gets `aria-hidden="true"`.
- The term is a `<button type="button">` with `aria-haspopup="dialog"`. Tapping, clicking or pressing Enter opens the modal. Hover alone never opens it.
- Build the modal with the native `<dialog>` element and `showModal()`, labelled by its heading with `aria-labelledby`.
- The modal shows the word as its heading, a one- or two-sentence meaning at body size, other names people use, and a link to the word's entry on the Words to know page.
- A visible "Close" button with an icon, at least 44 px high, sits at the top right.
- It closes with the Close button, the Escape key or a tap on the dimmed area outside it. Focus then returns to the word that opened it, so the reader keeps their place.
- Width is at most 34rem, set directly on `term-dialog_component` because no other element uses it. Keep at least 16 px clear on each side on a phone.
- Do not put a term button inside a checklist label, because a tap would also tick the box. Place the term in nearby text instead.
- Without JavaScript, the term links to its entry on the Words to know page.

### Words to know page

The A to Z list of every term from every guide.

- Linked in the main menu, in the footer of every page and from the "Words to know" section at the end of each guide.
- Classes: `words-to-know_letter-strip`, `words-to-know_letter-link` with `is-empty` for letters without entries, `words-to-know_entry`.
- The letter strip is a `<nav>` with an `aria-label` such as "Letters".
- A letter strip at the top jumps to each letter. Letters with no entries show greyed out and are not links.
- Each entry has its own anchor, so the modal can link straight to it. It holds the word as a heading, one plain sentence, other names where people use them, and links to the guides that use the word.

### Ask for help link

A link to get personal help with a situation.

- Classes: `button is-help`. Colours come from the Button Primary group in Theme.
- A rounded button-style link with the text "Ask for help". **Open:** corner radius.
- At least 44 px high. Same contrast limits as buttons.
- Appears once near the top of each situation page and once at the end.
- It is a link (`<a>`), not a `<button>`, because it goes to another page.
- **Open:** where the link goes (contact form, email or booking page).

### Checklist

The step-by-step list on situation pages. Rules follow Nielsen Norman Group checklist guidance.

- Classes: `checklist_component`, `checklist_group`, `checklist_group-heading`, `checklist_item`, `checklist_checkbox`, `checklist_label`, `checklist_note`.
- The checklist is not a form and has no submit button.
- Space between items comes from gap on `checklist_group`.
- Square checkboxes, never circles.
- The box sits on the left of its label.
- One item per line in a single vertical column.
- The whole label is clickable: use `<input type="checkbox">` with a matching `<label for="...">`.
- Each item starts with a verb, such as "Turn on screen lock" rather than "Screen lock".
- Order items in the order the reader should do them.
- Group lists of more than about seven items under short subheadings.
- Labels are worded positively. No double negatives.
- No box is ticked when the page loads.
- If ticks are saved between visits, store them in the reader's browser only (`localStorage`). Never send them to a server. Say so in a line under the list.

## Hosting and source code

- **Host:** Cloudflare Pages, serving the static `dist` output from Astro. The site is served from Darren's own domain.
- **Code:** GitHub holds the repository. Cloudflare Pages deploys from it.
- Cloudflare's `*.pages.dev` address is not used for links. Redirect it to the custom domain, or leave it unlinked.
- Cloudflare Web Analytics stays off. Its automatic script loads from a Cloudflare domain, which breaks the rule against requests to other domains.
- Cloudflare receives every visitor's request as the host. The privacy page must say so plainly.

## Privacy rules for the build

- Serve all fonts, images, icons and scripts from the site's own domain.
- No third-party analytics, social media buttons, video embeds or comment widgets.
- **Open:** whether to use privacy-friendly, cookieless analytics on the same domain, or none at all.
- Aim for no non-essential cookies, so the site needs no consent banner.
- Set a strict Content Security Policy that blocks requests to other domains.
- Before launch, check the network tab in browser developer tools on every template and confirm that every request goes to the site's own domain.

## Still to decide

- Name and brand
- Dark mode
- Where "Ask for help" leads, and its corner radius and colours
- Analytics
- Values for `global-padding`, Section Padding and container widths
- Heading sizes on narrow screens, and H4 to H6 styles

## What needs testing with real readers

1. **Can older readers use the term definitions?** Run five to eight short moderated sessions, on a phone, with readers aged 65 and over. Watch whether they notice the dotted-underline terms, open the modal and close it again without losing their place.
2. **Is 18 px body text enough?** In the same sessions, note how many readers zoom or change their phone's text size. If many do, raise the base to 20 px.
3. **Do the checklists get used as checklists?** Ask readers to work through one situation page. Note whether they tick boxes or only read the list.
4. **Does the "Ask for help" link get noticed without feeling like a sales push?** Ask readers what they expect to happen when they tap it.

## Sources

- Client-First V3 rules: Markdown file supplied by Darren, 10 December 2026. It is written for Webflow; only its naming and structure rules are used here.
- Atkinson Hyperlegible Next: Braille Institute, released 2025, seven weights, SIL Open Font License. Checked 10 December 2026 via Adobe Fonts and the googlefonts GitHub repository.
- Literata: upright variable WOFF2 supplied by Darren, 10 December 2026. Its header confirms a 393,124-byte file with 24 tables. Its licence, name table and axis ranges have not been checked, because the decoder was unavailable.
- Font file in use: upright variable WOFF2 supplied by Darren, 10 December 2026. Its header confirms a full font, not a subset. Its name table, axes and character coverage have not been verified, because the WOFF2 decoder was unavailable.
- Self-hosting fonts: Landgericht München I, 3 O 17493/20, 20 January 2022. The court awarded €100 damages because a site sent a visitor's IP address to Google through Google Fonts. Checked 10 December 2026 via press coverage (The Register, The Hacker News).
- Checklist rules: Nielsen Norman Group checklist and checkbox guidance, as summarised in the nng-checklist-auditor skill.
- Cloudflare Pages behaviour (custom domains, `*.pages.dev`, the automatic Web Analytics script): from background knowledge, not checked for this draft. Confirm in the Cloudflare dashboard and the network tab before launch.
- WCAG 2.2 criteria 1.4.1, 1.4.3, 1.4.6, 1.4.10, 1.4.11, 2.4.7, 2.5.8: from the W3C standard, https://www.w3.org/TR/WCAG22/. Cited from background knowledge and not re-read for this draft.
