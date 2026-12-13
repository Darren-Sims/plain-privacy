---
name: typography-check
description: Check the built Plain Privacy site for typography problems, starting with orphans (a heading or paragraph whose last line holds one word). Use when asked to audit typography, check for orphan words, or review headings and paragraphs for line-break problems, and after editing copy in src/content or src/pages.
---

# Typography check

Checks the rendered site, not the source, because line breaks depend on the width. Each element is measured in a real browser at 1280px (desktop) and 390px (phone).

## Run the check

1. Build and serve the site (the checker reads `dist/`):

   ```bash
   npx astro build
   npx astro preview --port 4321
   ```

2. In another shell, run the checker on every built page, or on specific paths:

   ```bash
   node scripts/check-orphans.cjs
   node scripts/check-orphans.cjs /guides/setting-up-a-new-device/
   ```

   It exits with code 1 when it finds real orphans, so it can run in CI.

3. Read the two lists it prints:
   - **Orphans**: fix these.
   - **Check by eye**: the last word follows a hyphenated word (for example "sign-in screen."), so the browser may break inside the compound. These are often two-word lines and are not orphans. Open the page at 390px and look before changing anything.

TODO placeholders are skipped on purpose. They are unfinished text, not copy. Their orphan words clear once the real text is written.

## Fix an orphan

Work in this order. Stop at the first option that clears the orphan without changing meaning.

1. **Bind the last two words** with a non-breaking space (U+00A0) between them. This keeps the wording and is the default for headings, labels, titles and short phrases. In source files, put the character in the text itself, not `&nbsp;` (YAML and Markdown frontmatter do not decode HTML entities).
2. **Reword a little** when binding would be awkward, for example a long sentence where the tail is a single short word. Keep every fact, qualification and instruction. Shorter phrasing is fine. Do not add unsupported claims.
3. **Do not** insert manual line breaks (`<br>`), change the element's width, or bind more than the last two or three words.

When you edit copy, follow the `plain-substantive-prose:plain-prose` skill for wording. Its rules on headings, short sentences and plain English apply here too.

## Verify

Rebuild, then run the checker again. Both widths must show no orphans. If a fix creates a new orphan at the other width, fix that too.

## Scope

The checker covers `h1`, `h2`, `h3`, `p` and `li` in the main content. It skips `nav`, `header`, `footer` and dialogs. It also needs at least three words and at least two lines, so one-word labels and single-line text are not checked.
