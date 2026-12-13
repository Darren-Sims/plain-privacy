# Design guide: Plain Privacy

Version 0.9, 13 December 2026. Working draft.

This guide sets the visual and interaction rules for Plain Privacy, the situation-based privacy resource. It covers the name and logo, typography, colour, spacing, components and privacy rules. Class names and CSS variables follow the Client-First V3 conventions by Finsweet. Anything marked **Open** has not been decided yet.

## What changed in version 0.9

- Added a Print section: print styles, A4 paper, what to hide, how external links show their addresses, page-break rules and text sizes for print. Print behaviour is a design rule only; the print styles are not yet built.

## What changed in version 0.8

- Hosting has moved from Cloudflare Pages to bunny.net, using the Pull Zone `plain-privacy`. The hosting item is closed, except for how the built files reach bunny, which is still open.
- The domain is decided: plainprivacy.co.uk, registered at Porkbun. The domain item is closed.
- `www.plainprivacy.co.uk` and the bunny.net address both redirect to `https://plainprivacy.co.uk`.

## What changed in version 0.7

- The header logo is now an SVG image, in a light and a dark version. It replaces the live-text logo from version 0.6. Both files are in the project under `brand/`.
- The logo switches with the reader's light or dark setting, using `prefers-color-scheme`. The site's dark theme must switch the same way. See Light and dark wordmarks.
- The reversed logo item is closed.

## What changed in version 0.6

- The name is decided: Plain Privacy. Darren chose it on 10 December 2026.
- The logo is decided: Concept C, a lowercase wordmark ending in a green full stop. See Name and logo.
- The green full stop is kept from the concept mockup. Darren confirmed this on 10 December 2026. It adds two brand colours, used only for the logo, favicon and avatar: `--brand--green` (#2F6B4F) for the full stop on light backgrounds, and `--brand--green-light` (#8FC7A6) on dark ones. Everything else on the site keeps the Option A palette.
- The name and brand item is closed.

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

## Name and logo

The resource is called Plain Privacy. In running text, write it with capital initials: "Plain Privacy". The lowercase form appears only in the logo.

### The wordmark

The logo is the words "plain privacy" in lowercase Literata, followed by a green full stop. It has no symbol. The full stop stands for saying something plainly and then stopping.

| Property | Value |
|---|---|
| Text | `plain privacy` followed by `.` |
| Font | Literata, outlined in the SVG files |
| Weight | 600 |
| Letter spacing | -0.015em |
| Colours | Light and dark versions, below |
| Height in the site header | 1.5rem (24 px) on narrow screens, 1.75rem (28 px) from 900 px |

Rules:

- Use the SVG wordmark files. Do not rebuild the logo as live text or retype it in another font.
- Keep the wordmark on one line. If the header is too narrow, reduce its height down to 1.25rem (20 px).
- Do not use the logo as a page heading. The H1 on each page is that page's title.
- Keep clear space around the logo equal to the height of the letter "p".
- The green is for the full stop only. Do not use it for links, buttons or other text, where blue is the accent.
- Do not change its colours, add a symbol, add an outline, stretch it or set it in another font.
- On the home page, the logo still links to `/`. Do not remove the link.

### Light and dark wordmarks

There are two versions of the wordmark. Both are outlined from Literata at weight 600 and optical size 24, with -0.015em letter spacing, so they need no font to display.

| File | Letters | Full stop | Use on |
|---|---|---|---|
| `brand/plain-privacy-wordmark-light.svg` | #1F1F1F | #2F6B4F | Light backgrounds and light mode |
| `brand/plain-privacy-wordmark-dark.svg` | #FFFFFF | #8FC7A6 | Dark backgrounds and dark mode |

- Each file is about 6 KB. Its viewBox is 6596 × 997, a ratio of about 6.6 to 1. The height runs from the top of the "l" to the bottom of the "p", so it matches 1em of Literata.
- Each file has a `<title>` of "Plain Privacy". In the header, the `alt` text on the image does the same job.
- In the site, serve them from `public/brand/`, so the paths are `/brand/plain-privacy-wordmark-light.svg` and `/brand/plain-privacy-wordmark-dark.svg`.
- Contrast: #1F1F1F on white is 16.5:1, and #2F6B4F on white is 6.3:1. White on #1F1F1F is 16.5:1, and #8FC7A6 on #1F1F1F is 8.6:1. Use the dark version only on a background at least as dark as #1F1F1F.

### Header markup

```html
<a class="nav_logo-link" href="/">
  <picture>
    <source srcset="/brand/plain-privacy-wordmark-dark.svg"
            media="(prefers-color-scheme: dark)">
    <img class="nav_logo" src="/brand/plain-privacy-wordmark-light.svg"
         alt="Plain Privacy" width="185" height="28">
  </picture>
</a>
```

```css
.nav_logo-link {
  display: inline-flex;
  align-items: center;
  min-height: var(--_sizes---tap-target--minimum);
}
.nav_logo {
  display: block;
  height: 1.5rem;
  width: auto;
}
@media (min-width: 900px) { .nav_logo { height: 1.75rem; } }
```

- The browser picks the dark file when the reader's device is set to dark mode, and the light file otherwise. No script is needed.
- The site's dark theme must use the same switch, a `prefers-color-scheme: dark` media query. If it used a toggle or a `theme-dark` class instead, the logo and page could fall out of step and show white letters on a white page.
- The `width` and `height` attributes stop the header jumping while the image loads. CSS sets the shown size.
- The image's `alt` text gives the link its accessible name, "Plain Privacy".
- The image height is set in rem, so it grows with browser zoom. It does not grow with a text-size setting alone, which a live-text logo would. This is accepted in exchange for an exact match to the design.
- The link has no underline. Its focus style is the site's standard `:focus-visible` outline. It meets the 44 px tap target through `min-height`.

### Favicon and avatar

At small sizes the wordmark is too long to read, so the favicon and social avatars use a short form: a lowercase serif "p" followed by the green full stop, "p.". It repeats the end of the wordmark.

- **Favicon (16 px and 32 px):** a white lowercase "p." on a near-black (#1F1F1F) square with 6 px corners at 32 px. The full stop is light green (#8FC7A6), so it shows against the dark square.
- **Social avatar (LinkedIn and Bluesky):** the same "p." on a near-black circle. Bluesky and LinkedIn both crop to a circle, so the letters sit inside the middle 70%.
- Contrast: white on #1F1F1F is 16.5:1, and #8FC7A6 on #1F1F1F is 8.6:1.
- The letter is always lowercase and always serif. Never use a capital "P" or a sans-serif letter.

Files: `favicon.svg`, `avatar.svg` and an 800 × 800 px `plain-privacy-avatar.png` for LinkedIn and Bluesky, made on 10 December 2026 from the Literata file Darren supplied. Link the favicon with `<link rel="icon" href="/favicon.svg" type="image/svg+xml">`. The letters are outlines, so the files need no font.

- **Favicon:** Literata at weight 750 and optical size 7. It is heavier than the wordmark on purpose: at weight 600 the "p" looked thin and grey at 16 px.
- **Avatar:** Literata at weight 600 and optical size 12, the same weight as the wordmark. Avatars show at 40 px and up, where 600 reads well.

**Open:** a 180 × 180 px PNG for `apple-touch-icon` and a 32 × 32 px `favicon.ico` for older browsers. Export both from `favicon.svg`. All files are served from the site's own domain.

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
| Headings, logo | Literata (variable, self-hosted) | Georgia, then a generic serif | `--font-family--literata` |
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

- Literata file: upright variable WOFF2, 393,124 bytes, version 3.103. Its axes run from 7 to 72 for optical size and 200 to 900 for weight, so it covers the logo's 600 and the headings' 700. It is licensed under the SIL Open Font License 1.1. It is about eight times larger than the Atkinson file. Trimming it needs a subsetting tool with Brotli support.
- The logo uses weight 600 and headings use 700. The Literata file covers both. Until it loads, the logo shows in Georgia.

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

- Font Weight: `--font-weight--regular` (400), `--font-weight--semibold` (600, logo only), `--font-weight--bold` (700).
- Line Height: `--line-height--120`, `--line-height--125`, `--line-height--130`, `--line-height--150`.

Rules:

- Nothing below 16 px anywhere on the site. There is no `text-size-tiny`.
- Body size stays 1.125rem at every screen width.
- **Open:** smaller heading sizes on narrow screens. If they are used, change the Typography variables inside a media query, not the elements.
- **Open:** H4 to H6 styles. They are not used yet. Any value must be 1rem or above.
- Checklist labels, tip text and definitions use body size, not small.
- Do not use weights below 400. Use 700 for emphasis and headings, not 800. Weight 600 is for the logo only. For bold text inside a sentence, use `text-weight-bold`.
- Choose the heading tag for document structure. Use `heading-style-h2` and similar classes only to make one heading look like another while keeping the correct tag.
- Keep text blocks to `max-width: 68ch`.
- Left-align all body text. Do not justify.
- Use italic sparingly. Do not use all capitals for anything longer than an abbreviation.
- Long-form guide content sits in a `text-rich-text` wrapper and is styled through nested element selectors. Do not add classes to elements inside it.

## Colour

The palette is Option A, paper and ink. Darren chose it on 10 December 2026 as the working palette, for now. The logo adds one colour, the green of its full stop.

Each colour is a Base primitive. Classes use the Theme variable that references it.

| Role | Hex | Base primitive | Theme variable | Use |
|---|---|---|---|---|
| Page | #FFFFFF | `--neutral--white` | `--_theme---background--primary` | Background |
| Text | #1F1F1F | `--neutral--neutral-darkest` | `--_theme---text--primary` | Body text, headings, logo letters |
| Muted text | #555555 | `--neutral--neutral-dark` | `--_theme---text--secondary` | Captions, secondary text |
| Accent | #1B4F8A | `--brand--blue` | `--_theme---link--primary`, `--_theme---border--accent`, `--_theme---background--accent`, `--_theme---system--focus` | Links, tip border, tags, checkbox fill, focus ring, "Ask for help" link |
| Logo green | #2F6B4F | `--brand--green` | `--_theme---brand--logo` | Logo full stop on light backgrounds. Nothing else |
| Logo light green | #8FC7A6 | `--brand--green-light` | none | Full stop on dark backgrounds: dark wordmark, favicon and social avatar only |
| Tip background | #EEF3F9 | `--brand--blue-lightest` | `--_theme---background--secondary` | Tip box |
| Control border | #767676 | `--neutral--neutral` | `--_theme---border--primary` | Inputs, checkboxes, buttons |

**Open:** values for the Button Primary group, which styles the "Ask for help" link.

Key contrast ratios, calculated by hand from the WCAG formula: text on page 16.5:1, accent on page 8.3:1, logo green on page 6.3:1, control border on page 4.5:1. Confirm these with a contrast checker before launch.

Any palette must meet these limits.

- Body text against its background: aim for 7:1, never below 4.5:1 (WCAG 1.4.3 and 1.4.6).
- Large text (24 px and up, or 19 px bold and up): at least 4.5:1.
- Borders of inputs, checkboxes and buttons, and focus indicators: at least 3:1 against adjacent colours (WCAG 1.4.11).
- Never use colour alone to carry meaning. Tags, warnings and ticked states also need text or an icon (WCAG 1.4.1).
- Links are underlined in body text. Set this on the `a` element style.
- Test the palette in light mode first. Dark mode follows the reader's device through a `prefers-color-scheme: dark` media query, which redefines the Theme variables. It must not use a `theme-dark` class or a toggle, because the logo switches by the media query. **Open:** the dark Theme values.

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

## Print

Readers often print a situation page to take to a phone, a bank or a meeting. Printed pages must read well without any action from the reader.

- Put all print styles in one `@media print` block in the global stylesheet. Do not add print classes to the markup.
- Use A4 with a 2 cm margin: `@page { size: A4; margin: 2cm; }`.
- Print on white only. Remove background colours and images. Set text to `--_theme---text--primary`.
- Print the light wordmark (`brand/plain-privacy-wordmark-light.svg`) in its normal colours. Never print the dark version.
- Hide the site header and navigation, the footer, skip links and the term definition dialog. Keep the page title and all content.
- A term prints as its plain word. Do not print the term button's styling.
- Show the full address of each external link after its text, in the form `link text (https://example.com)`. Do not add addresses to links within the site or to anchor links.
- Checklists keep their square boxes, so the list can be used on paper. Boxes print as ticked or empty, as the reader left them.
- Tips and tags keep their borders and text labels. Do not rely on background colour to show them.
- Keep each heading with the text after it: `break-after: avoid`.
- Keep each tip, checklist item and term definition on one page: `break-inside: avoid`.
- Set `orphans` and `widows` to 2 on paragraphs.
- Body text prints at 11 pt or larger, with a line height of at least 1.4.
- No animation or transition runs in print.
- **Open:** whether the printed page should carry the date and page address. Browsers add these in their header and footer by default, and the reader can switch them off.

## Hosting and source code

- **Host:** bunny.net, using the Pull Zone `plain-privacy`. The static `dist` output from Astro is served from it, on Darren's own domain.
- **Domain:** plainprivacy.co.uk, registered at Porkbun until 10 December 2027. Porkbun also runs its DNS. The root domain is an ALIAS record to `plain-privacy.b-cdn.net`, and `www` is a CNAME to the same address.
- **HTTPS:** free Let's Encrypt certificates for `plainprivacy.co.uk` and `www.plainprivacy.co.uk`, with Force SSL on for both.
- **Redirects:** `www.plainprivacy.co.uk` and `plain-privacy.b-cdn.net` both redirect with a 301 to `https://plainprivacy.co.uk`, keeping the path. This is set by one Edge Rule on the Pull Zone.
- The `plain-privacy.b-cdn.net` address is not used for links.
- **Code:** GitHub holds the repository. A GitHub Actions workflow (`.github/workflows/deploy.yml`) builds the site and uploads `dist` to bunny Storage on every push to `main`. **Open:** confirm this route before launch.
- bunny.net receives every visitor's request as the host. The privacy page must say so plainly, and name bunny.net and Porkbun.
- No analytics script may load from another domain, except the one documented exception in `docs/analytics.md`.

## Privacy rules for the build

- Serve all fonts, images, icons and scripts from the site's own domain.
- No third-party analytics, social media buttons, video embeds or comment widgets.
- **Open:** whether to use privacy-friendly, cookieless analytics on the same domain, or none at all.
- Aim for no non-essential cookies, so the site needs no consent banner.
- Set a strict Content Security Policy that blocks requests to other domains.
- Before launch, check the network tab in browser developer tools on every template and confirm that every request goes to the site's own domain.

## Still to decide

- `apple-touch-icon` and `favicon.ico` exports
- Dark mode colours. The switch is decided: `prefers-color-scheme`. The dark Theme values are not.
- Where "Ask for help" leads, and its corner radius and colours
- Analytics
- Values for `global-padding`, Section Padding and container widths
- Heading sizes on narrow screens, and H4 to H6 styles

## Before the name goes live

These checks fall outside what a web search can confirm.

- Search "Plain Privacy" on the UK IPO trade mark search and on Companies House.
- Check the domain with a registrar.
- This guide is not legal advice. Speak to a trade mark attorney before registering the name as a trade mark.

## What needs testing with real readers

1. **Can older readers use the term definitions?** Run five to eight short moderated sessions, on a phone, with readers aged 65 and over. Watch whether they notice the dotted-underline terms, open the modal and close it again without losing their place.
2. **Is 18 px body text enough?** In the same sessions, note how many readers zoom or change their phone's text size. If many do, raise the base to 20 px.
3. **Do the checklists get used as checklists?** Ask readers to work through one situation page. Note whether they tick boxes or only read the list.
4. **Does the "Ask for help" link get noticed without feeling like a sales push?** Ask readers what they expect to happen when they tap it.
5. **Does the logo read as a name?** In the same sessions, ask readers what the site is called. Note whether anyone reads the lowercase wordmark or the full stop as odd or unfinished.
6. **Is the favicon findable?** Ask readers with several tabs open to return to the site. Note whether they spot the "p." icon.

## Sources

- Client-First V3 rules: Markdown file supplied by Darren, 10 December 2026. It is written for Webflow; only its naming and structure rules are used here.
- Atkinson Hyperlegible Next: Braille Institute, released 2025, seven weights, SIL Open Font License. Checked 10 December 2026 via Adobe Fonts and the googlefonts GitHub repository.
- Literata: upright variable WOFF2 supplied by Darren, 10 December 2026. Decoded and checked the same day: version 3.103, copyright 2017 The Literata Project Authors, SIL Open Font License 1.1, optical size axis 7 to 72, weight axis 200 to 900.
- Font file in use: upright variable WOFF2 supplied by Darren, 10 December 2026. Its header confirms a full font, not a subset. Its name table, axes and character coverage have not been verified, because the WOFF2 decoder was unavailable.
- Self-hosting fonts: Landgericht München I, 3 O 17493/20, 20 January 2022. The court awarded €100 damages because a site sent a visitor's IP address to Google through Google Fonts. Checked 10 December 2026 via press coverage (The Register, The Hacker News).
- Checklist rules: Nielsen Norman Group checklist and checkbox guidance, as summarised in the nng-checklist-auditor skill.
- Wordmark files: outlined from the supplied Literata file on 10 December 2026, using the font's advance widths and the -0.015em tracking. Kerning pairs were not applied.
- Logo concepts: the "Plain Privacy logo concepts" design canvas, 10 December 2026. Concept C was chosen, with its green full stop.
- Name search: web searches on 10 December 2026. The only exact use found was a 2018 Chrome extension of the same name, built at the Hack Dartmouth IV hackathon. Nearby names include PlainID, an access-management software company, and Plain Notes, a notes app. No privacy brand found uses a lowercase wordmark with a coloured full stop. The UK trade mark register, Companies House and domain registries were not searched.
- Logo contrast exemption: WCAG 1.4.3 exempts text that is part of a logo, but the logo's colours still meet 4.5:1 here.
- bunny.net hostnames, SSL, Force SSL and Edge Rules: checked on 11 December 2026 in the bunny.net dashboard, against bunny.net's documentation on custom hostnames, SSL setup and Edge Rules. Porkbun DNS records and public DNS answers checked the same day. Confirm the redirects in a browser on the live site before launch.
- WCAG 2.2 criteria 1.4.1, 1.4.3, 1.4.6, 1.4.10, 1.4.11, 2.4.7, 2.5.8: from the W3C standard, https://www.w3.org/TR/WCAG22/. Cited from background knowledge and not re-read for this draft.
