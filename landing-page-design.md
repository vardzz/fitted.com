# Fitted — Landing Page Design System

A visual and content direction for a consistent, minimalist Fitted landing page.

---

## 1. Brand Direction

Fitted helps people turn an existing CV into a focused, one-page resume tailored to a target job. The landing page should communicate **precision, relevance, clarity, and confidence**.

The design should feel like a polished product website: **modern, calm, typography-led, and deliberately simple**. It should not look like a clothing brand, a fashion editorial, a document editor, or a generic AI-generated SaaS template.

### Core Design Principles

- **Precision over decoration**: Use a small number of intentional visual details.
- **Typography leads**: Strong type hierarchy should do most of the visual work.
- **Whitespace is part of the design**: Give each section room to breathe.
- **Show the product honestly**: Use real interface screens and real before/after examples where available.
- **One clear action**: Keep the primary conversion action consistent throughout the page.
- **No fabricated proof**: Do not invent user counts, testimonials, company logos, interview outcomes, or product capabilities.

### Brand Message

> **Primary Headline:**  
> **Cut to Fit.**  
> *(or "Your CV, cut to fit the role.")*

**Supporting message:**
> *"Upload your CV, choose your target role, and get a tailored, one-page resume that highlights what matters. No fluff, no fiction."*

The writing should be direct, useful, and human. Avoid exaggerated claims such as *"land your dream job,"* *"guaranteed interviews,"* or *"beat every ATS."*

---

## 2. Visual Language

### Overall Look

- Light, near-white canvas.
- Near-black typography.
- Muted gray supporting text.
- Subtle borders and restrained shadows.
- Large, confident headlines.
- Rounded buttons, but not overly rounded typography.
- Minimal use of accent color, reserved for small moments that help communicate the product.

The page should feel visually connected from top to bottom. Do not give every section a different visual style or introduce unrelated gradients, illustrations, icon sets, or card treatments.

### Color Palette

Keep this palette consistent across all landing sections:

| Token | Value | Usage |
| :--- | :--- | :--- |
| **Page background** | `#F8F8F7` | Main page canvas |
| **Surface** | `#FFFFFF` | Product previews and elevated surfaces |
| **Primary text** | `#111111` | Headlines, important labels |
| **Secondary text** | `#66666B` | Paragraphs and supporting copy |
| **Muted text** | `#929297` | Captions, metadata |
| **Border** | `#E5E5E5` | Dividers, outlines, input boundaries |
| **Accent blue** | `#1677F8` | Small emphasis, progress, selected states |
| **Dark button** | `#111111` | Primary CTA background |
| **Button text** | `#FFFFFF` | Primary CTA label |

> [!NOTE]
> Use the blue accent sparingly. It can signal a selected role, a relevant match, or a small product highlight. It should never become a large decorative background color.

### Typography

Use a clean contemporary sans-serif family (such as **Manrope**, **Inter**, or **Geist**). Choose one primary family and use it consistently.

| Element | Specification |
| :--- | :--- |
| **Hero headline** | Large, bold, tight tracking, approximately `64px – 88px` on desktop |
| **Section heading** | Bold, approximately `40px – 52px` on desktop |
| **Body copy** | Regular/Medium, `16px – 18px` with comfortable line height (`1.55 – 1.6`) |
| **Supporting label** | `12px – 14px`, medium weight |
| **Buttons** | `14px – 16px`, medium or semibold |

Avoid bubbly, cartoon-like, or excessively rounded display fonts. The headline should feel confident and distinctive through its composition, weight, and spacing rather than novelty lettering.

### Headline Treatment: "Cut to Fit."

Treat the headline as a small brand signature, not ordinary page text.

- Keep the letterforms sharp and modern.
- Use a strong weight contrast or subtle typographic distinction between "Cut to" and "Fit."
- "Fit." may be slightly heavier or subtly italicized to emphasize the outcome.
- A fine, controlled line or motion detail may pass through or near the phrase, suggesting a precise adjustment (such as a paper or razor slice).
- Keep any detail restrained. Do **not** use clothing imagery, measuring tapes, scissors, sewing needles, tailoring patterns, editor selection handles, or sticker-style bubble outlines.
- Do not use a thick cartoon outline, exaggerated 3D extrusion, or large drop shadow.
- Preserve legibility at mobile sizes.
- **The visual idea is a CV being refined to match a role, not clothing being altered.**

### Shape and Component Style

- **Buttons**: Pill-shaped or softly rounded, consistent height (`42px – 48px`).
- **Cards**: Modest corner radius (`12px – 16px`), thin border (`#E5E5E5`), little or no shadow.
- **Product preview**: Clean white surface with a subtle border.
- **Dividers**: Thin and low contrast.
- **Icons**: Simple line icons only when they clarify meaning (e.g., Lucide React).
- Avoid excessive floating cards, decorative blobs, and ornamental icon clusters.

---

## 3. Layout and Spacing

### Page Structure

- Use a centered content container.
- Suggested maximum content width: `1120px – 1200px`.
- Use generous horizontal padding on desktop and consistent side gutters on mobile.
- Align section headings, body copy, and content grids to a shared layout system.
- Keep vertical spacing consistent between sections.

### Spacing Scale

Use a consistent spacing scale rather than choosing arbitrary values per component:

| Token | Value |
| :--- | :--- |
| `space-1` | `4px` |
| `space-2` | `8px` |
| `space-3` | `12px` |
| `space-4` | `16px` |
| `space-6` | `24px` |
| `space-8` | `32px` |
| `space-12` | `48px` |
| `space-16` | `64px` |
| `space-20` | `80px` |
| `space-24` | `96px` |
| `space-28` | `112px` |

Use approximately **`88px – 120px`** of vertical section spacing on desktop, adjusting based on content density. On mobile, reduce this while retaining clear separation.

### Responsive Behavior

- **Desktop**: Use wide whitespace and multi-column layouts where they make comparison easier.
- **Tablet**: Reduce headline size and grid columns without compressing text.
- **Mobile**: Stack columns, make CTAs easy to tap, and keep the headline within the viewport.
- Do not shrink desktop layouts proportionally if that makes text or product previews difficult to read.
- Keep the primary CTA visible and prominent on every screen size.

---

## 4. Landing Page Sections

All sections must use the same typography, palette, container width, border treatment, and spacing rules. Vary the layout only when it helps explain the content.

### 01 — Hero

- **Purpose**: Explain the value of Fitted immediately and give visitors one clear next step.
- **Content**:
  - **Headline**: `Cut to Fit.`
  - **Supporting line**: *"Upload your CV, choose your target role, and get a tailored, one-page resume that highlights what matters. No fluff, no fiction."*
  - **Primary CTA**: `Try Fitted for Free`
  - **Secondary CTA**: `Learn More`
- **Visual direction**:
  - Keep the headline centered and typography-led.
  - Place a real product preview near or below the copy if a suitable screen is available. The preview should demonstrate the transformation from a general CV to a role-focused resume.
  - Use a subtle entrance animation or small movement in the product preview if needed. Avoid distracting background animations.
- **Do not**:
  - Add several competing CTAs.
  - Use a generic AI robot illustration.
  - Use fabricated resume output or fake product screens.
  - Make the headline look like a clothing or fashion brand.

### 02 — Proof It Works

- **Purpose**: Build trust through evidence, not marketing claims.
- If verified usage data, genuine testimonials, or approved customer logos exist, present a small amount of evidence in a restrained layout.
- If Fitted is new and does not have verified user proof yet, use a **before-and-after example** instead.
- **Suggested content**:
  - A real sample CV excerpt.
  - The target role selected for that sample.
  - The resulting tailored resume excerpt.
  - A short explanation of what changed and why.
- Label sample or illustrative data honestly. Do not present a sample as a real customer's result.
- **Visual direction**:
  - Use a clean two-column comparison on desktop.
  - Label the columns *"Original CV"* and *"Tailored for [Role]"*.
  - Highlight only a few meaningful changes.
  - Use subtle accent color to identify relevant skills or experience.
  - Stack the comparison vertically on mobile.

### 03 — How It Works

- **Purpose**: Make the process feel simple and predictable.
- **Show exactly three steps**:
  1. **Upload your CV** — Start with the experience and information you already have.
  2. **Choose your target role** — Tell Fitted which job you want your resume to focus on.
  3. **Get your one-page resume** — Review and download a concise, role-focused version.
- **Visual direction**:
  - Use a clear three-step sequence.
  - Numbered steps are appropriate because the process has a real order.
  - Keep each step concise.
  - Use small interface previews or simple line icons only if they add clarity.
  - Avoid oversized illustrations that compete with the instructions.

### 04 — Benefits

- **Purpose**: Explain what visitors gain, not how the software is implemented.
- **Use two to four benefit statements**:
  - *Stop rewriting your CV for every application.* Start with one CV and tailor it toward the role you want.
  - *Put relevant experience first.* Make the qualifications that matter to the target role easier to notice.
  - *Keep it focused.* Get a concise, one-page resume without unnecessary filler.
  - *Stay truthful.* Fitted should refine how experience is presented, not invent skills, credentials, or work history.
- **Visual direction**:
  - Use a simple two-column or compact grid.
  - Keep descriptions short.
  - Avoid a wall of feature cards.
  - Do not describe internal AI models or technical architecture here.

### 05 — Example or Demo

- **Purpose**: Let visitors inspect the output before they sign up.
- This should be one of the strongest product sections because a resume tool is easier to understand when people can see the result.
- **Suggested content**:
  - Show a genuine sample input CV and its tailored output.
  - State the target role used for the example.
  - Make the output readable at normal viewing size.
  - Explain a few specific changes (e.g., prioritizing relevant experience, tightening wording, reorganizing information).
  - Clearly identify fictional sample data if the example is not from a real user.
- **Visual direction**:
  - Use a large, clean document preview.
  - Keep the original and tailored versions visually related.
  - Use a restrained toggle, side-by-side comparison, or before/after slider only if it is easy to use.
  - Do not fabricate an ATS score, match percentage, or hiring outcome.

### 06 — Pricing

- **Purpose**: Make the cost and free-trial terms easy to understand.
- State clearly whether Fitted is free to use, free to try, or offers paid plans. Do not imply that a feature is included unless it is actually available.
- **Content to confirm before publishing**:
  - What the free experience includes.
  - Whether there are usage limits.
  - What paid plans cost, if applicable.
  - Whether billing is monthly, yearly, or one-time.
  - How users can cancel, if subscriptions are offered.
- **Visual direction**:
  - Keep pricing simple and easy to compare.
  - Use one clear recommended plan only if there is a genuine reason.
  - Avoid fake countdowns, artificial discounts, and pressure-based messaging.
  - If pricing is not finalized, do not publish invented prices. Use an honest *"Free to try"* explanation only if that is currently true.

### 07 — FAQ

- **Purpose**: Address the concerns that could stop someone from uploading a personal document.
- Use concise questions and direct answers. Confirm actual product behavior before publishing answers.
- **Suggested questions**:
  - **Is my CV stored?** Explain what information is stored, for how long, and how users can delete it. Do not promise that files are deleted or never stored unless the product guarantees it.
  - **Does Fitted make up experience or skills?** Explain the safeguards that keep the resume grounded in the user's original information. Do not promise perfect accuracy.
  - **What file types can I upload?** List only formats the product currently supports.
  - **Can I choose a specific job role?** Explain how role selection works in the current product.
  - **Can I review the resume before downloading it?** Describe the actual review and editing experience.
  - **Is Fitted free?** Explain the current free offering and any limits or paid options.
- **Visual direction**:
  - Use a simple accordion or stacked question list.
  - Keep borders subtle (`#E5E5E5`).
  - Make questions easy to scan.
  - Avoid long, defensive paragraphs.

### 08 — Final Call to Action

- **Purpose**: Give visitors who have read the page a clear next step.
- **Headline**: `Make your next application count.`
- **Supporting line**: *"Start with your CV. Leave with a resume built around the role you want."*
- **Primary CTA**: `Try Fitted for Free`
- **Visual direction**:
  - Reuse the hero's typography and button treatment.
  - Use a slightly differentiated light surface or subtle border to give the section a clear ending.
  - Keep the copy short.
  - Do not introduce a new visual theme at the bottom of the page.

### 09 — Footer

- **Purpose**: Provide essential links without competing with the page content.
- **Include**:
  - Fitted wordmark / logo.
  - Contact link (`vardz.dev@gmail.com`).
  - Privacy Policy.
  - Terms of Service.
  - App link (`/app`).
  - Copyright notice.
- **Visual direction**:
  - Small type (`12px – 13px`).
  - Minimal layout.
  - Thin top divider (`#E5E5E5`).
  - Muted text and generous spacing.
  - Avoid a large multi-column sitemap unless the product genuinely needs one.

---

## 5. Buttons and Interactions

### Primary Button

- Near-black background (`#111111`).
- White text (`#FFFFFF`).
- Pill-shaped (`border-radius: 9999px`).
- Medium or semibold label (`14px – 15px`).
- Lucide React right-arrow icon (`<ArrowRight size={15} />`).
- Subtle hover state: small brightness change or slight arrow translateX movement (`translateX(3px)`).
- Use the same primary button style for *"Try Fitted for Free"* throughout the page.

### Secondary Button

- White or transparent background.
- Thin light-gray border (`1px solid #E5E5E5`).
- Dark text (`#111111`).
- Same height and corner radius as the primary button.
- Use *"Learn More"* or other secondary navigation actions consistently.

### Motion

Motion should make the interface feel responsive, not busy.

- **Appropriate examples**:
  - Gentle fade and upward movement when sections enter view.
  - Small arrow movement on button hover.
  - Subtle transitions for accordions and tabs.
  - Restrained reveal of the before-and-after resume preview.
- **Avoid**:
  - Constant floating elements.
  - Fast or bouncing animations.
  - Large parallax effects.
  - Animations that delay access to the main content.
  - Motion that makes text hard to read.
- Respect `prefers-reduced-motion` media queries.

---

## 6. Content and Trust Rules

Fitted's promise is that a resume is tailored without fiction. The landing page must follow the same standard:

1. **Never invent testimonials, customer counts, company logos, interview results, or success rates.**
2. **Do not imply guaranteed interviews or employment.**
3. **Do not claim ATS compatibility or a specific ATS score without reliable product evidence.**
4. **Do not claim a file is private, encrypted, deleted, or never stored unless the implementation supports that statement.**
5. **Use genuine product screenshots where possible.**
6. **Clearly label demo data and illustrative examples.**
7. **Describe current functionality, not planned features, as if they already exist.**
8. **Keep claims specific, direct, and understandable.**

---

## 7. Consistency Checklist

Before adding or revising a section, verify that it adheres to this system:

- [ ] Uses the same light background (`#F8F8F7`) and neutral palette.
- [ ] Uses the same font family (**Manrope**) and type scale.
- [ ] Aligns to the shared page container (`1120px – 1200px`).
- [ ] Uses consistent vertical section spacing (`88px – 120px`).
- [ ] Uses the established button styles (Primary dark pill with Lucide arrow, Secondary white/bordered pill).
- [ ] Uses subtle borders (`#E5E5E5`) and restrained shadows.
- [ ] Keeps accent blue (`#1677F8`) limited and purposeful.
- [ ] Has one clear message and a clear visual hierarchy.
- [ ] Uses real product visuals or clearly labeled sample data.
- [ ] Works cleanly on desktop, tablet, and mobile.
- [ ] Does not add decorative elements without a clear purpose.
- [ ] Makes no unverified product, privacy, or performance claims.

---

## 8. The Overall Feeling

The finished Fitted landing page should feel **quietly confident, precise, and useful**.

It should not try to impress visitors with visual effects or exaggerated AI language. It should make the value obvious, show how the product works, demonstrate the quality of the result, and earn trust through honest information.

> **Design North Star:** A clean, modern product experience that helps people see how their existing CV can become a focused resume for the job they actually want.
