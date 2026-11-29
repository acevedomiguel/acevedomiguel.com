# Minimal redesign: inspiration and direction

Design research for MIL-174. This is a proposal for review, not an approved design. No application code changes are included.

- **Repository:** `acevedomiguel.com`
- **Reviewed:** 2026-11-29
- **Status:** awaiting Miguel's decisions in section 9

## 1. Scope note

The ticket title says "minimal blog redesign". The site is not a blog. It is a portfolio and resume site with a homepage, a resume, a contact page, a link hub and a sitemap. There is no post index, no article template and no content pipeline.

This document therefore covers the portfolio site: navigation, homepage structure, typography and color. It does not introduce a blog engine. If a writing section is wanted later, that is a separate ticket with its own content model.

## 2. Current site audit

### What exists today

| Route | Content |
| --- | --- |
| `/` | Signature logo, three prose paragraphs, three call-to-action buttons, Areas of Expertise grid, social footer |
| `/resume/` | Serif resume with PDF and print links, work experience, skills, certifications, languages |
| `/contact/` | Contact Me heading, contact grid with copy buttons, resume download section, Areas of Expertise repeated |
| `/links/` | Social link hub with branded buttons |
| `/sitemap` | Custom sitemap page |

### Structure and layout

- Every page renders `Layout`, which outputs the skip link, the `Nav` logo and the `Footer`.
- `Nav` is a single centered `signature.svg` image at 360 px wide. There are no text navigation links anywhere in the header.
- The only site-wide navigation is the logo (home) and the footer social icons.
- Content sits in a `max-w-3xl` (48 rem) shell with `px-4 sm:px-6`.
- The homepage `h1` is `sr-only`, so there is no visible page title.
- The homepage and the contact page both render `AreaExpertise`, so the same three-column block appears twice on the site.

### Typography

- Global body font is a system sans stack (Seravek, Gill Sans Nova, Ubuntu, Calibri).
- `.editorial-page` overrides prose to a serif stack (Charter, Iowan Old Style, Palatino, Georgia) and returns headings to a sans stack (Avenir Next, Segoe UI, Inter).
- `.resume-page` uses the same serif stack for the resume body.
- Headings use `text-2xl` to `text-5xl`; body copy is around 1.06 rem with 1.8 line height in editorial sections.

### Color

| Role | Value |
| --- | --- |
| Background | white |
| Primary text | `#111827` (gray-900) |
| Secondary text | gray-500 / gray-600 |
| Separators | gray-200 |
| Accent | `sky-900` `#0c4a6e`, hover `sky-700` |
| Focus ring | `#0c4a6e`, 2 px, 2 px offset |

### Calls to action

The homepage shows three buttons of near-equal weight:

1. **View Resume** (filled `sky-900`, primary)
2. **Download Resume (PDF)** (outlined, with a download icon)
3. **Contact Me** (outlined)

The contact page repeats two of them under "Resume Download", and the resume page has its own PDF and View links.

### Accessibility that already works

- Skip-to-content link with visible focus styling.
- `focus-visible` outline defined globally.
- `aria-label` on social links, `role` attributes on landmarks.
- `sr-only` heading on the homepage so the document still has an `h1`.

### Problems worth fixing

1. **No navigation.** A visitor who lands on `/resume/` from a search result cannot reach contact or projects except by clicking the logo.
2. **The logo is the whole header.** At 360 px it consumes a large share of the first mobile screen and carries no links.
3. **Three competing CTAs.** The primary hiring action is not obvious.
4. **Duplicated content.** Areas of Expertise appears on both the homepage and the contact page.
5. **No work section.** There is nothing that shows what Miguel builds, only a resume and a bio.
6. **No visible page title** on the homepage.
7. **Stale artifact.** `analysis-homepage-resume-structure.md` sits at the repository root, describing a resume restyle that has since shipped.

### What already works and should be kept

- The restrained white palette and the serif prose voice are already close to the target.
- The narrow reading measure reads well.
- Accessibility foundations (skip link, focus styles, landmarks) are in place.
- The resume page is already simplified; it does not need another restyle.

## 3. References

Access date for every entry: **2026-11-29**. Screenshots were captured at 1440x900 (desktop) and 390x844 (mobile) and are stored beside this document in `references/`.

| Reference | URL | Screenshots |
| --- | --- | --- |
| Paco Coursey | https://paco.me/ | `ref-paco-desktop.png`, `ref-paco-mobile.png` |
| Emil Kowalski | https://emilkowal.ski/ | `ref-emilkowalski-desktop.png`, `ref-emilkowalski-mobile.png` |
| Brian Lovin | https://brianlovin.com/ | `ref-brianlovin-desktop.png`, `ref-brianlovin-mobile.png` |
| Lee Robinson | https://leerob.com/ | `ref-leerob-desktop.png`, `ref-leerob-mobile.png` |
| Samuel Kraft | https://samuelkraft.com/ | `ref-samuelkraft-desktop.png`, `ref-samuelkraft-mobile.png` |
| Rauno Freiberg | https://rauno.me/ | `ref-rauno-desktop.png`, `ref-rauno-mobile.png` |

### Paco Coursey

- **Navigation:** none. The page is a single scroll of labelled sections.
- **Hierarchy:** name, one italic positioning line, then three columns headed Building, Projects and Writing, then Now and Connect.
- **Projects:** short title plus one-line description, no images.
- **Typography:** small sans body with italic emphasis; strong use of vertical space between sections.
- **Color:** white, near-black text, muted secondary text. No accent color.
- **Borrow:** the "Connect" section as a plain sentence with an email address, and the restrained three-column layout for a link list.
- **Avoid:** having no navigation at all. It works for a one-page site but not for one with a resume and a contact page.

### Emil Kowalski

- **Navigation:** none. Name and role top-left, then labelled sections.
- **Hierarchy:** Today, Projects, Writing, More.
- **Projects:** title plus one-line description, grouped in a narrow single column.
- **Typography:** single sans family, small size, very generous line spacing.
- **Color:** white, black and mid-gray only.
- **Borrow:** the title-plus-one-line project list, and the calm section rhythm.
- **Avoid:** the extreme whitespace. On a resume-oriented site it pushes the hiring action too far down.

### Brian Lovin

- **Navigation:** a hamburger menu top-left that opens the rest of the site. Header is otherwise empty.
- **Hierarchy:** avatar, name, one-line bio, social icon row, then Writing and Projects.
- **Projects:** a labelled list of short names with a one-line description each, some marked as external.
- **Typography:** one sans family, bold names against regular gray descriptions.
- **Color:** white with gray labels; a blue focus accent on links.
- **Borrow:** the compact "label then list" pattern, and the way a project list stays readable without screenshots.
- **Avoid:** hiding all navigation behind a hamburger when there are only three destinations.

### Lee Robinson

- **Navigation:** the `@leerob` wordmark acts as home; the page itself is sections.
- **Hierarchy:** Bio (with a Default/Long toggle), Notes as a two-column link list, Blogs as a dated list with hairline rules, and an illustration column.
- **Projects:** not the focus; the writing list is.
- **Typography:** serif headings over sans body, hairline separators between rows.
- **Color:** white, black, gray rules, one illustration for warmth.
- **Borrow:** the hairline-rule list for dated rows, and the two-column link list for short entries.
- **Avoid:** the toggle and the illustration column; both add complexity the portfolio does not need yet.

### Samuel Kraft

- **Navigation:** none above the fold; name, role, bio and inline links.
- **Hierarchy:** intro block, then Projects as large cards.
- **Projects:** full-width image cards, each with a bold title and a two-line description.
- **Typography:** small sans body, bold card titles.
- **Color:** white page with dark card imagery doing the visual work.
- **Borrow:** the title-plus-two-line description pattern for a future project detail view.
- **Avoid:** the large image cards. They need real screenshots per project and would dominate a page whose main job is hiring.

### Rauno Freiberg

- **Navigation:** a horizontal carousel of oversized typographic panels.
- **Hierarchy:** one statement per panel, revealed by scrolling sideways.
- **Typography:** very large sans type.
- **Color:** white panels, black type, a bright yellow circle.
- **Borrow:** nothing structural. It is a strong example of personality over clarity.
- **Avoid:** the whole approach. It hides content behind interaction and is hard to scan for hiring.

## 4. Rubric

Scored 1 (weak) to 3 (strong) against the site's goal: help a visitor understand who Miguel is and hire him.

| Criterion | Paco | Emil | Brian | Lee | Samuel | Rauno |
| --- | --- | --- | --- | --- | --- | --- |
| Hiring clarity | 2 | 2 | 3 | 2 | 2 | 1 |
| Navigation | 1 | 1 | 2 | 2 | 1 | 1 |
| Content hierarchy | 3 | 3 | 3 | 3 | 2 | 1 |
| Typography | 3 | 3 | 3 | 3 | 2 | 3 |
| Restraint | 3 | 3 | 3 | 2 | 2 | 1 |
| Project presentation | 2 | 2 | 3 | 1 | 2 | 1 |
| Mobile | 3 | 3 | 3 | 2 | 2 | 2 |
| Accessibility | 2 | 2 | 2 | 2 | 2 | 1 |
| **Total** | **19** | **19** | **22** | **17** | **15** | **11** |

Brian Lovin scores highest because it combines a real navigation affordance, an explicit hiring line and a scannable project list. Paco and Emil are the strongest on restraint and typography but have no navigation. Rauno is included as the counter-example.

The recommendation below borrows Brian's navigation and list pattern, Paco and Emil's restraint and typography, and Lee's hairline separators.

## 5. Recommended structure

### Top bar

```text
Miguel Acevedo                     Resume   Projects   Contact
```

- The wordmark replaces the 360 px signature image as the primary home link. The signature can stay as a smaller decorative element on the homepage only.
- Three text destinations, left as plain links rather than buttons.
- The PDF download stays on the resume page, not in the top bar.
- On mobile the same three labels remain visible; no hamburger is needed for three short words.

### Homepage order

```text
+--------------------------------------------------+
|  Miguel Acevedo            Resume Projects Contact |
+--------------------------------------------------+
|                                                    |
|  Miguel Acevedo                                    |
|  Cloud Architect and DevOps Engineer               |
|                                                    |
|  One paragraph: 20 years, APAC, serverless and     |
|  IoT, currently Cloud Lead and IoT at Tensor       |
|  Energy, based in Hong Kong.                       |
|                                                    |
|  [ View resume ]   [ Contact me ]                  |
|                                                    |
+--------------------------------------------------+
|  Selected work                                     |
|                                                    |
|  Project name        One-line description          |
|  Project name        One-line description          |
|                                                    |
+--------------------------------------------------+
|  Areas of expertise                                |
|                                                    |
|  Architectural design   DevOps and automation      |
|  Strategic leadership                              |
|                                                    |
+--------------------------------------------------+
|  Background                                        |
|                                                    |
|  Short prose, two or three sentences, linking to   |
|  the full resume.                                  |
|                                                    |
+--------------------------------------------------+
|  Work with me                                      |
|                                                    |
|  Consulting, backend and IoT. me@acevedomiguel.com |
|                                                    |
+--------------------------------------------------+
|  footer social icons                               |
+--------------------------------------------------+
```

Notes:

- **Selected work** is a placeholder for MIL-173. Until that section is designed, keep the heading and a short list of names only, or omit the section entirely. Do not invent projects or screenshots.
- **Areas of expertise** moves off the contact page so it appears once.
- **Background** replaces the current three long paragraphs. The full detail already lives on the resume.
- **Work with me** gives the page a clear close and a second contact path for readers who scroll.

### Navigation changes

- Add the top bar to `Layout` so it appears on every page.
- Keep the skip link and the footer as they are.
- Keep `/links/` as a separate social hub, but link to it from the footer rather than the top bar.

## 6. Visual direction

### Layout

- Centered top bar with the same `max-w-3xl` shell as the content.
- Reading measure around 65 to 75 characters for prose.
- A wider shell (up to `max-w-4xl`) only if the Selected work list later needs it. Default to the existing 48 rem.
- Section spacing larger than paragraph spacing, using the existing Tailwind scale.
- No cards, no rounded containers, no gradients, no decorative shadows.
- Hairline `border-t border-gray-200` separators between major sections, as on the resume page today.

### Typography

Two options to choose from.

**Option A: keep the current pairing (recommended)**

- Serif for prose (existing `.editorial-page` stack).
- Sans for headings, navigation, buttons and labels.
- Why: it already exists, it reads well, and it is distinctive without being decorative. It also matches the resume page.

**Option B: one sans family throughout**

- A single neutral sans for headings and body.
- Why: simpler and closer to the Emil and Brian references.
- Cost: it loses the editorial character the site already has, and it would diverge from the resume page.

Recommendation: **Option A**. Revisit only if the serif body proves hard to read at the chosen size.

### Type scale

| Element | Size | Weight |
| --- | --- | --- |
| Name (homepage) | `text-3xl sm:text-4xl` | semibold, sans |
| Section heading | `text-xl` | semibold, sans |
| Subheading | `text-base` | medium, sans |
| Body | 1.06 rem, line height 1.8 | regular, serif |
| Meta / labels | `text-sm` | regular, sans, gray-500 |

### Color

Keep the existing palette. No new accent color.

- White background, `#111827` primary text, gray-500 and gray-600 secondary.
- `sky-900` reserved for links, the primary button and focus.
- Verify WCAG AA contrast for body text, links, the primary button and the focus ring before implementing.

### Spacing

| Gap | Use |
| --- | --- |
| `mb-3` | between paragraphs in a block |
| `mb-6` | between blocks within a section |
| `mt-12 pt-8` | between major sections, with a top border |
| `py-4 sm:py-6` | page vertical padding |

Reuse these values rather than introducing a second spacing system.

## 7. Mobile and accessibility

### Mobile (390 px)

```text
+---------------------------+
| Miguel Acevedo            |
| Resume Projects Contact   |
+---------------------------+
| Miguel Acevedo            |
| Cloud Architect and       |
| DevOps Engineer           |
|                           |
| One short paragraph.      |
|                           |
| [ View resume ]           |
| [ Contact me ]            |
|                           |
| ------------------------- |
| Selected work             |
| ...                       |
+---------------------------+
```

- Top bar stays one line. If the three labels do not fit beside the wordmark, wrap the links to a second line rather than hiding them.
- Buttons stack full width, primary first.
- Minimum tap target 44x44 px.
- Heading scale drops one step: name `text-3xl`, section headings `text-lg`.
- No layout shift from the signature image or fonts.

### Accessibility checklist

- Keep the skip link and the global `focus-visible` outline.
- Restore a visible `h1` on the homepage instead of `sr-only`.
- One `h1` per page; section headings in order, no skipped levels.
- Top bar inside a `nav` with an `aria-label`.
- Icon-only links keep their `aria-label`.
- The primary button and the links meet AA contrast.
- Respect `prefers-reduced-motion` if any motion is added later.
- Keyboard order follows the visual order.

## 8. What this plan does not include

- A blog, a post index or an article template.
- The Selected work content model (that is MIL-173).
- Any change to resume data or the generated PDF.
- Any change to hosting, analytics or deployment.
- Copywriting for LinkedIn or other channels.

## 9. Decisions for Miguel

1. **Typography:** keep the serif and sans pairing (Option A) or move to one sans family (Option B)?
2. **Top bar:** do the three labels **Resume**, **Projects**, **Contact** work, or should one be renamed or dropped?
3. **Projects:** should Selected work appear on the homepage now as a names-only list, or wait for MIL-173?
4. **Primary action:** is **View resume** the primary button with **Contact me** secondary, or should they be equal?
5. **Areas of expertise:** confirm it moves to the homepage only and is removed from the contact page.
6. **Signature:** keep it as a small homepage element, or drop it in favor of the plain wordmark?
7. **`/links/`:** keep as a separate hub linked from the footer?
8. **Housekeeping:** delete the stale `analysis-homepage-resume-structure.md` at the repository root?

## 10. Suggested implementation sequence

After the decisions above, in order:

1. **Top bar.** Add a text navigation to `Layout` with the agreed labels. Keep the skip link.
2. **Homepage restructure.** Visible `h1`, one-paragraph intro, two buttons, Selected work placeholder, Areas of expertise, Background, Work with me.
3. **Contact page.** Remove the duplicated Areas of expertise block; keep the contact grid and the resume download.
4. **Spacing and type pass.** Apply the scale in section 6 across pages.
5. **Accessibility pass.** Contrast, heading order, tap targets, focus order.
6. **Housekeeping.** Remove the stale analysis file if approved.

Each step is small enough for its own pull request, and step 1 is independently shippable.

## References captured

All screenshots are in `references/`, captured 2026-11-29 at 1440x900 and 390x844:

- `current-home-desktop.png`, `current-home-mobile.png`
- `current-resume-desktop.png`, `current-resume-mobile.png`
- `current-contact-desktop.png`, `current-contact-mobile.png`
- `ref-paco-desktop.png`, `ref-paco-mobile.png`
- `ref-emilkowalski-desktop.png`, `ref-emilkowalski-mobile.png`
- `ref-brianlovin-desktop.png`, `ref-brianlovin-mobile.png`
- `ref-leerob-desktop.png`, `ref-leerob-mobile.png`
- `ref-samuelkraft-desktop.png`, `ref-samuelkraft-mobile.png`
- `ref-rauno-desktop.png`, `ref-rauno-mobile.png`
