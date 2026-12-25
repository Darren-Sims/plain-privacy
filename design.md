# Design guide: Plain Privacy

Version 0.10, 15 December 2026. Working draft.

This guide sets the visual and interaction rules for Plain Privacy, the situation-based privacy resource. It covers the name and logo, typography, colour, spacing, components and privacy rules. Class names and CSS variables follow the Client-First V3 conventions by Finsweet. Anything marked **Open** has not been decided yet.

## What changed in version 0.10

The visual refresh, approved on 13 December 2026 and built on 13 to 15 December. It changes the look only. Page order, content, routes and behaviour are as before, except where noted. Everything below replaces the earlier values.

- **Palette:** paper-and-ink Option A is replaced by a warm cream page, an ink-and-indigo text and link colour, and sun yellow as the accent for shapes. New Theme tokens, with dark values. The dark theme is now decided, so that open item is closed.
- **Type scale:** H1 2.5rem, H2 2rem, H3 1.5rem. New display size (home hero) and lead style. Fonts do not change.
- **Spacing:** two new steps, `xlarge` and `xxlarge`. Section padding, global padding and container widths are now decided, so those open items are closed.
- **Radius, shadow and focus:** new radius steps, one card shadow, and the focus ring offset is now 3 px.
- **Buttons:** pills, 3.5rem high. The Button Primary colours and the "Ask for help" radius are decided, so those open items are closed.
- **Callouts:** one Callout component with a full border, an icon and a visible label, replacing the Tip box with a left border. The Warning colours are decided, so that open item is closed.
- **Cards, panels, tags, checklist, header:** new rules below. Tags are labels, not pills. Ticked steps turn sun yellow. The header has a Menu button under 900 px.
- **Sun yellow** is added as a shape colour, with rules for where it may and may not be used.
- Print is unchanged from 0.9 and is still not built.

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
| Height in the site header | 1.75rem (28 px) |

Rules:

- Use the SVG wordmark files. Do not rebuild the logo as live text or retype it in another font.
- Keep the wordmark on one line. If the header is too narrow, reduce its height down to 1.25rem (20 px).
- Do not use the logo as a page heading. The H1 on each page is that page's title.
- Keep clear space around the logo equal to the height of the letter "p".
- The green is for the full stop only. Do not use it for links, buttons or other text, where the link colour is the accent.
- Do not change its colours, add a symbol, add an outline, stretch it or set it in another font.
- On the home page, the logo still links to `/`. Do not remove the link.

### Light and dark wordmarks

There are two versions of the wordmark. Both are outlined from Literata at weight 600 and optical size 24, with -0.015em letter spacing, so they need no font to display.

| File | Letters | Full stop | Use on |
|---|---|---|---|
| `brand/plain-privacy-wordmark-light.svg` | #1F1F1F | #2F6B4F | Light backgrounds and light mode |
| `brand/plain-privacy-wordmark-dark.svg` | #FFFFFF | #FFC94A (sun yellow) | Dark backgrounds and dark mode |

- Each file is about 6 KB. Its viewBox is 6596 × 997, a ratio of about 6.6 to 1. The height runs from the top of the "l" to the bottom of the "p", so it matches 1em of Literata.
- Each file has a `<title>` of "Plain Privacy". In the header, the `alt` text on the image does the same job.
- In the site, serve them from `public/brand/`, so the paths are `/brand/plain-privacy-wordmark-light.svg` and `/brand/plain-privacy-wordmark-dark.svg`.
- Contrast: #1F1F1F on white is 16.5:1, and #2F6B4F on white is 6.3:1. In the dark version the full stop is sun yellow (#FFC94A), not green, so it matches the site's accent. Changed on 15 December 2026. Use the dark version only on a dark background. In the refreshed palette that means the dark-theme page (#14102E) and the ink panel (#1B1740 or #26205C), where white is over 14:1 and the yellow full stop is over 9:1.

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
  height: 1.75rem;
  width: auto;
}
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
| `h1` | H1 | 2.5rem (40 px) | 1.2 | 700 | Page title |
| `h2` | H2 | 2rem (32 px) | 1.25 | 700 | Section heading |
| `h3` | H3 | 1.5rem (24 px) | 1.3 | 700 | Sub-section, card title |
| `heading-style-display` | Display | 3.5rem (56 px), 2.5rem below 600 px | 1.1 | 700 | The home page hero title only. Letter spacing -0.015em |
| `text-style-lead` | Lead | 1.375rem (22 px) | 1.45 | 400 | One sentence under the page title. Used once per page |
| `body` | Body | 1.125rem (18 px) | 1.5 | 400 | Paragraphs, list items, checklist labels |
| `text-size-small` | Font Size › `small` | 1rem (16 px) | 1.5 | 400 | Tags, captions, footer |

Supporting primitives in Base:

- Font Weight: `--font-weight--regular` (400), `--font-weight--semibold` (600, logo only), `--font-weight--bold` (700).
- Line Height: `--line-height--110`, `--line-height--120`, `--line-height--125`, `--line-height--130`, `--line-height--145`, `--line-height--150`.

Rules:

- Nothing below 16 px anywhere on the site. There is no `text-size-tiny`.
- Body size stays 1.125rem at every screen width.
- Heading sizes do not shrink on narrow screens, except the display size, which drops to 2.5rem below 600 px. If other sizes are reduced later, change the Typography variables inside a media query, not the elements. **Open:** whether H1 at 2.5rem needs to shrink on a 320 px screen.
- **Open:** H4 to H6 styles. They are not used yet. Any value must be 1rem or above.
- Checklist labels, tip text and definitions use body size, not small.
- Do not use weights below 400. Use 700 for emphasis and headings, not 800. Weight 600 is for the logo only. For bold text inside a sentence, use `text-weight-bold`.
- Choose the heading tag for document structure. Use `heading-style-h2` and similar classes only to make one heading look like another while keeping the correct tag.
- Keep text blocks to `max-width: 68ch`.
- Left-align all body text. Do not justify.
- Use italic sparingly. Do not use all capitals for anything longer than an abbreviation.
- Long-form guide content sits in a `text-rich-text` wrapper and is styled through nested element selectors. Do not add classes to elements inside it.

## Colour

The palette is a warm cream page with ink text, an indigo link colour and sun yellow as the accent. It was approved on 13 December 2026, replacing Option A. The logo keeps its own two greens.

Each token is a Theme variable. Light values first, then dark. Dark mode follows the reader's device through a `prefers-color-scheme: dark` media query that redefines the Theme variables. It must never use a class or a toggle, because the logo switches by the same media query.

| Role | Theme variable | Light | Dark |
|---|---|---|---|
| Page | `--_theme---background--primary` | #FBF7F0 | #14102E |
| Cards and inputs | `--_theme---background--surface` | #FFFFFF | #1F1A45 |
| Text | `--_theme---text--primary` | #1B1740 | #F4F1FF |
| Muted text | `--_theme---text--secondary` | #4D4870 | #B8B3D9 |
| Links, primary button | `--_theme---link--primary` | #3A2FB8 | #B9B2FF |
| Link and button hover | `--_theme---link--hover` | #2A2190 | #D4CFFF |
| Text on a primary button | `--_theme---button--on-primary` | #FFFFFF | #14102E |
| Soft fill (callouts, icon discs) | `--_theme---background--tint` | #ECE9FB | #2A2460 |
| Warning fill | `--_theme---background--warning` | #FFF1CC | #3A2F0E |
| Warning border, icon | `--_theme---border--warning` | #8A5A00 | #FFC94A |
| Control border | `--_theme---border--primary` | #6E6A8A | #8E89B8 |
| Divider | `--_theme---border--divider` | #E3DCCD | #3A3470 |
| Focus ring on page and surface | `--_theme---system--focus` | #3A2FB8 | #FFC94A |
| Ink panel | `--_theme---background--panel` | #1B1740 | #26205C |
| Text on a panel | `--_theme---text--on-panel` | #FFFFFF | #FFFFFF |
| Sun yellow | `--_theme---accent--sun` | #FFC94A | #FFC94A |
| Ink text on sun yellow | `--_theme---text--on-sun` | #1B1740 | #1B1740 |
| Link on a panel | `--_theme---link--on-panel` | #CFC9FF | #CFC9FF |
| Logo green | `--brand--green` | #2F6B4F | not used |
| Logo light green | `--brand--green-light` | not used | #8FC7A6 |

- The logo greens are for the wordmark, favicon and avatar only. Nothing else uses them. The dark wordmark's full stop is sun yellow instead of light green (the favicon and avatar keep light green); light green now appears only in the favicon and avatar.
- Older token names (`--_theme---background--secondary`, `--_theme---border--accent`, `--_theme---border--secondary`, `--_theme---border--strong`, `--_theme---text--alternate`, the `inverse` names and the `button-primary` and `button-secondary` groups) are kept as aliases of the tokens above. Remove them when no class uses them.
- Shadows: one card shadow, `0 1px 2px rgba(27,23,64,.08), 0 8px 24px rgba(27,23,64,.08)`, and a stronger hover shadow. Dark values are in the stylesheet. A card always keeps its 2 px control border as well, so a shadow is never the only cue.

### Sun yellow

Sun yellow (#FFC94A) is a shape colour, not a text colour.

- Allowed: decorative discs on an ink panel, icon discs (the time label, the contact box icon, the flag on "The most important step", the book on the Words to know card, the A to Z letters), the ticked checkbox, the primary button on an ink panel, and focus rings on a panel and in the dark theme.
- Never use it as text or as a thin line on a light page. On #FBF7F0 it is only 1.4:1.
- Text on yellow is always ink (#1B1740), at 11:1. A yellow button turns white on hover, with ink text.
- Decorative discs are `aria-hidden`, sit behind the text, are never links, and never sit under text. On narrow screens the large disc moves into padding above the words.
- Do not put yellow on a button on the cream page. The primary button there is the link colour.

### Contrast

Calculated on 13 December 2026 from the WCAG formula, then confirmed on 15 December 2026 with axe-core on 11 pages in light and dark at 1280 and 390px wide (no AA failures). Not yet checked: 400% zoom, text spacing, and a real-device dark-mode test.

- Every text pair in both themes is 6.9:1 or higher. Text on the cream page is 15.8:1, muted text 7.9:1 and links 8.6:1.
- Control borders are 4.8:1 or higher on the page and surface in both themes.
- White on the ink panel is 16.9:1 (14.6:1 in dark). Link on a panel #CFC9FF is 10.8:1.
- Warning border on the warning fill is 5.3:1 in light and 8.6:1 in dark.

Any palette must meet these limits.

- Body text against its background: aim for 7:1, never below 4.5:1 (WCAG 1.4.3 and 1.4.6).
- Large text (24 px and up, or 19 px bold and up): at least 4.5:1.
- Borders of inputs, checkboxes and buttons, and focus indicators: at least 3:1 against adjacent colours (WCAG 1.4.11).
- Never use colour alone to carry meaning. Tags, warnings and ticked states also need text, an icon or a mark (WCAG 1.4.1).
- Links are underlined in body text. Set this on the `a` element style, with a 2 px line.

### Radius

| Step | Value | Use |
|---|---|---|
| `small` | 0.375rem | Tags that are labels, letter links |
| `medium` | 0.75rem | Callouts, inputs, checklist rows |
| `large` | 1.5rem | Cards, the Words to know aside, the dialog |
| `xlarge` | 2rem | Ink panels |
| `round` | 999px | Buttons, tags that link, icon discs |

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
| none | `xlarge` | 4rem (64 px) |
| none | `xxlarge` | 6rem (96 px) |

- Use only these sizes. The first six are for text, components and gaps. `xlarge` and `xxlarge` are for section padding and panel padding only.
- Utility classes follow the same names: `margin-bottom-small`, `padding-top-medium`, `gap-xtiny`. Direction and size are always one class.
- The gap between tap targets never drops below `xtiny` (8 px).

### Applying spacing

- Paragraph spacing: `small` (1.5rem) between paragraphs. Set it on the `p` element style and inside `text-rich-text`.
- Space between a heading, text and a button: a spacing block or spacing wrapper, such as an empty div with `padding-bottom-small`.
- Equal space between items in a list, such as checklist items or tags: flex or grid gap on the parent.
- Inner padding of tips, tags and the dialog: padding on the component's custom class, using Spacing variables.

### Layout

- Single column on narrow screens. From 900 px a second column is allowed on the home page, group pages and guide pages (the Words to know aside, which drops below the article under 900 px). Build columns with a custom class using grid.
- Container: 72rem across, side padding included. Article column: 44rem. The container classes set the content width as 72rem less the side padding on each side.
- Side padding: 1.5rem, or 2rem from 900 px, and never more than 7.5vw so large text on a 320 px screen keeps its line.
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
- `global-padding` is 1.5rem, or 2rem from 900 px. Section Padding is `small` 3rem, `medium` 4rem and `large` 6rem. Containers: `container-small` 44rem (the article column), `container-medium` 56rem, `container-large` 72rem.
- Section identifiers describe the content. Examples for a situation page: `section_situation-header`, `section_checklist`, `section_words-to-know`, `section_help`.
- Each section has a heading. Each page has one H1 and no skipped heading levels.
- Keep `body` styles to typography and background colour. Page-wide styles go on `page-wrapper`.
- Do not add `overflow: hidden` to `page-wrapper`. It stops `position: sticky` on everything inside.

## Focus and interaction

- Every interactive element has a visible focus style: a 3 px solid outline with a 3 px offset, so the ring clears the edge of a pill. It is in a colour that meets 3:1.
- Set it once in the global stylesheet with `:focus-visible`, using `--_sizes---focus--width` (3px), `--_sizes---focus--offset` (3px) and `--_theme---system--focus`. Keep these in px. On an ink panel the ring is sun yellow.
- Do not remove focus outlines with `outline: none` unless a replacement style is in place.
- Respect `prefers-reduced-motion`. No animation is needed for anything to work.
- No pop-ups, modals or timed messages on page load.
- The term definition is the only modal on the site. The header Menu under 900 px is a `<details>` disclosure, not a modal. It opens only when the reader taps a word.

## Components

A component's outer element takes the `_component` class. Class names describe where an element is used, not where it sits in the markup.

### Button

- Classes: `button`, with `is-secondary`, `is-sun`, `is-on-panel-secondary`, `is-compact` and `is-help`.
- A pill (`--_sizes---border-radius--round`), 3.5rem high, 2 px border, bold 1.125rem label. `is-compact` is 2.75rem high, for the header and for small actions such as "Untick all steps".
- Primary: `--_theme---link--primary` fill, `--_theme---button--on-primary` text. Hover uses `--_theme---link--hover`.
- `is-secondary`: transparent, link-colour text, control border. Hover adds the tint fill.
- On an ink panel: `is-sun` is yellow with ink text and turns white on hover. `is-on-panel-secondary` is a white outline and turns white on hover.
- A button that goes to another page is a link (`<a class="button">`), not a `<button>`.

### Callout

One component for every boxed message: `callout_component` with `is-step`, `is-tip`, `is-warning`, `is-help` or `is-word`.

- A full 2 px border on every side, an icon and a visible text label. Never a left-border-only box. The label is the heading, set at 1rem bold, so the level can suit the page.
- `is-step` ("The most important step"): 3 px link-colour border, tint fill, flag icon in a sun yellow disc.
- `is-tip` ("Tip"): 2 px link-colour border, tint fill, lightbulb. Use an `<aside aria-label="Tip">`, or a `<p>` in the flow.
- `is-warning`: warning border and fill, triangle icon in the warning colour.
- `is-help` ("Need help?") and `is-word` ("Word to know"): surface fill, control border.
- Radius `medium`, padding `small`, body text size, `max-width: 68ch`.

### Card

- Classes: `card_component` (a guide) and `group-card_component` (a situation on the home page).
- 2 px control border, `large` radius, `--_theme---background--surface` fill and the card shadow. Hover swaps the border to the link colour and uses the stronger shadow.
- The whole card is one link, made by stretching the heading link over it. The card shows a visible focus ring.
- A situation card has a 4 rem icon disc (tint fill, link-colour icon), a serif title in the link colour and underlined, one line of text, and an arrow in a filled circle. "Something's gone wrong" uses the warning fill, warning border and a 2 px border, not sun yellow. Under 600 px the disc sits above the text and the arrow is hidden. The Family card spans both columns from 900 px.

### Ink panel

- Class: `panel_component`, with `is-on-panel` on the same element so focus rings turn yellow.
- `xlarge` radius, `--_theme---background--panel` fill, white text. Links on it use `--_theme---link--on-panel`.
- Used for the home hero and closing panel, the group page header and the "Not sure which guide you need?" box. Never a link itself. Decorative discs follow the Sun yellow rules.
- The home hero title is "Your privacy, one situation at a time." with a yellow full stop and non-breaking spaces in "at a time".

### Header

- The logo is on the left. From 900 px, Guides, Words to know and About sit on the right with a secondary "Ask for help" button. The current page has a 4 px link-colour bar under its link.
- Under 900 px the links hide behind a Menu button. It is a `<details>` with a `<summary>`, so it works without JavaScript. The menu holds the same links and Ask for help. **Open:** the menu content is provisional.

### Tag

A label that shows what a page covers, such as "Phones" or "Takes 10 minutes". A tag is a label, never a button.

- Classes: `tag_list` on the parent (flex, gap `xtiny`), `tag_component` on each tag, `tag_component is-link` for a tag that links, `tag_component is-time` for a time label.
- A label is a `small` radius rectangle, 2rem high, `text-size-small`, regular weight, 2 px control border, surface fill. No arrow, no hover state.
- A tag that links is a pill, bold, in the link colour, and meets the 44 px target height.
- A time label (`is-time`) has no fill and no border: a 2rem sun yellow disc holds a clock icon, then plain text. It must not look like a button, so it never has a solid shape or pill.

### Guide page aside

- The "Words to know" card: `large` radius, 2 px control border, card shadow, with a 2.5rem sun yellow disc holding a book icon above the heading. Do not use a bare bar or line of yellow: it reads as a progress bar.
- From 900 px it is a second grid column that starts on the same row as "The most important step", sticky at `top: 2rem`. There is no fixed offset. Under 900 px it drops below the article.

### Term definition

An explanation of a technical word, such as "two-factor authentication". Decided 10 December 2026: a brief definition opens in a modal, and a separate Words to know page collects every term.

- Classes: `term_button`, `term_icon`, `term-dialog_component`, `term-dialog_header`, `term-dialog_heading`, `term-dialog_close`, `term-dialog_link`.
- The term is shown in bold in the link colour with a dotted 2 px underline and a small "i" icon. The icon gets `aria-hidden="true"`.
- The term is a `<button type="button">` with `aria-haspopup="dialog"`. Tapping, clicking or pressing Enter opens the modal. Hover alone never opens it.
- Build the modal with the native `<dialog>` element and `showModal()`, labelled by its heading with `aria-labelledby`.
- The modal shows the word as its heading, a one- or two-sentence meaning at body size, other names people use, and a link to the word's entry on the Words to know page.
- A visible "Close" button with an icon, at least 44 px high, sits at the top right.
- It closes with the Close button, the Escape key or a tap on the dimmed area outside it. Focus then returns to the word that opened it, so the reader keeps their place.
- Width is at most 34rem, set directly on `term-dialog_component` because no other element uses it. Keep at least 16 px clear on each side on a phone.
- Do not put a term button inside a checklist label, because a tap would also tick the box. Place the term in nearby text instead.
- Without JavaScript, the term links to its entry on the Words to know page.
- **Open:** the mockups show a term updating the aside instead of opening a modal. The modal stays until reader testing supports the change.

### Words to know page

The A to Z list of every term from every guide.

- Linked in the main menu, in the footer of every page and from the "Words to know" section at the end of each guide.
- Classes: `words-to-know_letter-strip`, `words-to-know_letter-link` with `is-empty` for letters without entries, `words-to-know_entry`.
- Each letter heading sits in a 3rem sun yellow disc with an ink letter.
- The letter strip is a `<nav>` with an `aria-label` such as "Letters".
- A letter strip at the top jumps to each letter. Letters with no entries show greyed out and are not links.
- Each entry has its own anchor, so the modal can link straight to it. It holds the word as a heading, one plain sentence, other names where people use them, and links to the guides that use the word.

### Ask for help link

A link to get personal help with a situation.

- Classes: `button is-help`, with the colours of the variant: primary at the end of a guide, `is-secondary` in the header, `is-sun` on an ink panel. It is a pill with the text "Ask for help" and an arrow.
- At least 44 px high. Same contrast limits as buttons.
- Appears once at the end of each situation page, in the header and in the closing panel on the home page.
- It is a link (`<a>`), not a `<button>`, because it goes to another page.
- **Open:** where the link goes. For now it leads to the Where to get help page.

### Checklist

The step-by-step list on situation pages. Rules follow Nielsen Norman Group checklist guidance.

- Classes: `checklist_component`, `checklist_group`, `checklist_group-heading`, `checklist_item`, `checklist_checkbox`, `checklist_label`, `checklist_note`.
- The checklist is not a form and has no submit button.
- Space between items comes from gap on `checklist_group`.
- Each item is a bordered row (2 px divider border, `medium` radius, surface fill) with a 1.75rem square checkbox. The label stretches over the whole row, so a tap anywhere on it ticks the box.
- The checkbox is drawn in CSS, not left to the browser. Unticked: 2 px control border on the surface fill. Ticked: sun yellow fill, an ink border and an ink tick, so the state is a shape and a mark as well as a colour. A ticked row also takes the link-colour border.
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

- **Host:** Cloudflare, using Workers static assets (`wrangler.jsonc`, Worker name `plain-privacy`). The static `dist` output from Astro is served from it, on Darren's own domain. It replaces bunny.net.
- **Domain:** plainprivacy.co.uk, registered at Porkbun until 10 December 2027. Cloudflare runs its DNS (the nameservers were changed at Porkbun), and the domain is a custom domain on the Worker.
- **HTTPS:** Cloudflare's certificates, with Always Use HTTPS on.
- **Redirects:** `www.plainprivacy.co.uk` redirects with a 301 to `https://plainprivacy.co.uk`, keeping the path, by a Cloudflare Redirect Rule. `www` has a proxied placeholder DNS record (AAAA `100::`) so the rule can act on it.
- The `workers.dev` address is for testing only and is marked `noindex`.
- **Logs:** Workers observability is off (`wrangler.jsonc`), because the privacy page says the site keeps no request logs of its own.
- **Headers:** `public/_headers` sets the security and caching headers.
- **Code:** GitHub holds the repository. A GitHub Actions workflow (`.github/workflows/deploy.yml`) builds the site and deploys `dist` with Wrangler on every push to `main`.
- Cloudflare receives every visitor's request as the host. The privacy page must say so plainly, and name Cloudflare and Porkbun.
- No analytics script may load from another domain, except the one documented exception in `docs/analytics.md`.

- **Open:** delete the bunny.net pull zone, storage zone and any `BUNNY_*` secrets.

## Privacy rules for the build

- Serve all fonts, images, icons and scripts from the site's own domain.
- No third-party analytics, social media buttons, video embeds or comment widgets.
- **Open:** whether to use privacy-friendly, cookieless analytics on the same domain, or none at all.
- Aim for no non-essential cookies, so the site needs no consent banner.
- Set a strict Content Security Policy that blocks requests to other domains.
- Before launch, check the network tab in browser developer tools on every template and confirm that every request goes to the site's own domain.

## Still to decide

- `apple-touch-icon` and `favicon.ico` exports
- Where "Ask for help" leads, and what the Menu holds under 900 px
- Analytics
- Whether terms update the aside instead of opening a modal (needs reader testing)
- 400% zoom, text-spacing and real-device dark-mode checks (the automated contrast pass is done, 15 December 2026)
- H4 to H6 styles, and whether H1 shrinks on a 320 px screen
- Which assurance lines the home page can show. Only "No tracking cookies" and "No adverts" are shown. "No outside trackers" is held back because the optional analytics loads one outside script, and "Updated regularly" needs a real review schedule.
- Reader tests the refresh adds: whether the cream page and larger headings help or hinder older readers on a phone; whether the ink hero makes the situation cards easier to find; whether readers recognise a pill as a button as quickly as a rounded rectangle; whether readers try to tap the decorative yellow discs.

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
- Cloudflare setup: done on 25 December 2026. Darren confirmed the HTTPS and `www` redirects in a browser on the live site the same day.
- WCAG 2.2 criteria 1.4.1, 1.4.3, 1.4.6, 1.4.10, 1.4.11, 2.4.7, 2.5.8: from the W3C standard, https://www.w3.org/TR/WCAG22/. Cited from background knowledge and not re-read for this draft.
