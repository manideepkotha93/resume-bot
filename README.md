# LangChain Design System

A design system for **LangChain** — the company that builds open-source frameworks and the engineering platform that developers use to build, test, ship and observe reliable AI agents.

> ⚠️ **Source caveat:** the GitHub repo provided (`manideepkotha93/projects`) was empty (a 10-byte placeholder README). This system is therefore reconstructed from LangChain's public brand presence (langchain.com, smith.langchain.com, the LangChain/LangGraph docs sites, and the recent Play SF rebrand documented at bpando.org). **Treat tokens here as a faithful but unofficial recreation — please replace logos, exact hexes, and font files with the official brand kit if you have access to it.**

## Index

| File | What's in it |
|---|---|
| `README.md` | This file. Brand context + content + visual fundamentals + iconography. |
| `colors_and_type.css` | All design tokens (color, type, spacing, radius, shadow) as CSS custom properties + base element styles. |
| `fonts/` | Webfonts (PP Neue Montreal substitute + JetBrains Mono). |
| `assets/` | Logos, wordmarks, product marks, brand illustrations. |
| `preview/` | Small HTML cards that render in the Design System tab — palettes, type specimens, components, etc. |
| `ui_kits/langsmith/` | LangSmith app UI kit (sidebar, traces, runs, datasets, eval results). |
| `ui_kits/marketing/` | langchain.com marketing site UI kit (hero, product cards, nav, footer). |
| `SKILL.md` | Cross-compatible skill manifest so you can use this as a Claude Code skill. |

---

## Company / product context

LangChain (the company, founded by Harrison Chase) ships three things developers actually touch:

1. **LangChain** — the open-source Python/JS framework. Composable abstractions for LLMs, retrieval, tools, memory. The original product, still the wide top of the funnel.
2. **LangGraph** — a lower-level graph-based orchestration library for building stateful, multi-actor agents. Sits *under* LangChain or stands alone.
3. **LangSmith** — the closed-source SaaS engineering platform: tracing, debugging, evals, prompt playground, datasets, monitoring, deployments. The commercial product.

These ship as one brand family with shared identity but small per-product accents (e.g. LangSmith leans into its trace-tree iconography; LangGraph uses node/edge motifs).

The audience has moved from hobbyists to **AI engineers and platform teams at startups and enterprises**. Tone, density and depth of content all reflect that.

### Sources used

| Source | What it gave us |
|---|---|
| `manideepkotha93/projects` (provided) | Empty — placeholder README only. |
| langchain.com (public) | Wordmark, hero typography, product cards, navigation pattern. |
| smith.langchain.com (public, app) | LangSmith UI structure: sidebar, project list, trace tree, run detail. |
| LangChain & LangGraph docs sites | Code blocks, monospace usage, callout style, navigation. |
| bpando.org / Play SF case study | The 2024 rebrand — geometric bird mark, brand strategy, "iteration engine" theme. |
| Lobehub icons (`@lobehub/icons`) | Reference for the standalone bird/parrot mark. |

---

## CONTENT FUNDAMENTALS

LangChain writes for **AI engineers** — the copy assumes you know what an LLM is, what a token is, and what an agent loop looks like. Tone is clear, declarative and slightly understated. They never sell with hype.

### Voice characteristics

- **Direct and operational.** Short sentences. Concrete verbs. "Build", "ship", "trace", "evaluate", "deploy" — never "leverage", "unlock", "supercharge".
- **Second-person, sparing.** Headlines drop the subject ("Build reliable agents.") or use "you" only when giving an instruction ("Trace every run."). They almost never say "we".
- **Sentence case for almost everything.** Headlines, page titles, button labels — all sentence case. Title Case is reserved for product names (LangSmith, LangGraph) and proper nouns. `UPPERCASE` is used as a typographic accent for tiny labels, eyebrows and category tags only.
- **Numbers earn their place.** Stats appear in case studies and homepage proof bars, never as decorative slop. ("70% reduction in time-to-debug" — only with a real source.)
- **No emoji in product UI or marketing.** Emoji do appear in the docs occasionally (✅ ❌ in a table) and in social posts. They never appear in headlines, buttons or empty states.
- **Code is a first-class typographic citizen.** A monospace inline span (`like this`) shows up in headlines, body and navigation. Snippets are full-bleed and syntax-highlighted with the same care as imagery.

### Specific examples (paraphrased from the live products)

| Surface | Style |
|---|---|
| Hero headline | "Build reliable agents." (Short. Period. No subhead bravado.) |
| Subhead | One sentence. Names a job, not a feeling. "Trace, evaluate and monitor every step of your LLM app." |
| Button label | `Get started` · `Read the docs` · `Sign in` (sentence case, verb-first) |
| Empty state | "No traces yet. Run your app with `LANGCHAIN_TRACING_V2=true` to start." (instructional, code inline) |
| Section eyebrow | `OBSERVABILITY` · `EVALS` · `DEPLOYMENTS` (uppercase, mono, tracked) |
| Doc page title | "Build a simple LLM application" (sentence case, gerund) |
| Error / warning | "This run errored. See the failed step below." (no exclamation marks) |

### Things to avoid

- ❌ "Supercharge", "unleash", "revolutionize", "AI-powered" as a value prop
- ❌ Title Case headlines
- ❌ Emoji in product chrome
- ❌ Exclamation marks (anywhere serious)
- ❌ "We're excited to announce" — they just announce
- ❌ Marketing-speak around the open source ("free forever!" — they trust you to read the license)

---

## VISUAL FOUNDATIONS

LangChain's current visual system (post-rebrand) is **quiet, technical, paper-feeling** with one or two saturated accents per page. It rejects the gradient-cube AI-startup aesthetic outright.

### Color

- **Foundation is monochrome:** off-white paper background, near-black ink, a stack of warm neutrals.
- **One brand accent per surface.** Historically teal/emerald (parrot era); the rebrand introduced a warmer family — `pollen` yellow, `fern` green, `sky` blue, `rust` orange — used **one at a time** as a heroic block of color, never together as a rainbow.
- **No gradients in chrome.** Gradients exist only inside brand illustrations.
- Diff red and lint amber appear in app surfaces (LangSmith eval results) but are dialled down — closer to ink tints than alarm colors.

### Type

- **Display/UI:** PP Neue Montreal (the Play SF rebrand spec). Geometric grotesque, sharp corners, slightly compressed. **Substitute on this system: Geist** (close metrics, free, Google Fonts).
- **Body:** the same family at smaller sizes. No serif.
- **Mono:** JetBrains Mono. Used for code, eyebrow labels, ticker numbers, occasional accents in headlines.
- **Hierarchy is built with size and weight, not color.** Heading colors are the same ink as body 90% of the time.
- **Tight, optical letter-spacing on display sizes** (-0.02em to -0.04em); **positive tracking on uppercase mono labels** (+0.08em).

### Spacing

- 4px base unit, 8px rhythm. Generous outer margins; comfortable inner padding.
- Marketing uses big vertical white space (160–200px section padding on desktop). App is denser (24–32px section padding).

### Backgrounds

- **Paper.** Off-white `#F7F5F0` warm neutral, never pure white. App can flip to a slightly cooler `#FAFAF8`.
- **Full-bleed brand illustrations** (the bird mark scaled huge, geometric line art) appear as section dividers — never as a hero background behind text.
- **No noise/grain.** No repeating patterns. No subtle gradient meshes.
- Dark mode uses warm near-black `#0E0E0C`, not pure black.

### Animation

- **Restrained.** 200–300ms ease-out on most things. No spring bounce in chrome.
- **Custom easing on the bird mark** when it's animated — slow drift, never bouncy.
- Page transitions: cross-fade only.
- Hover is the most-animated surface. Nothing scroll-jacks.

### Hover & press states

- **Hover:** background shifts +6–8% darker on neutrals; accent buttons gain a subtle inner highlight (no shadow lift).
- **Press:** scale(0.98) on buttons; background drops one more step. No ripple effects.
- **Links:** underline on hover, never always-on.
- Focus ring: 2px outer ring in the page accent color, 2px offset.

### Borders

- 1px hairlines in `--border` (warm grey at ~12% ink). Used on cards, table rows, input fields. Almost never thicker.
- Buttons have no border (filled) or a 1px border (ghost).

### Shadows

- **Mostly none.** The system relies on hairlines and color steps for elevation, not shadow.
- One soft shadow exists for popovers and modals: `0 12px 32px -8px rgba(20,20,16,0.12)`. Never a hard drop shadow.

### Cards

- Hairline border, 12px radius, off-paper fill (`--surface`), no shadow at rest.
- Padding 24–32px desktop, 16–20px mobile.
- Hover: border darkens slightly, no lift.

### Corner radii

- `--radius-sm` 6px (inputs, badges)
- `--radius-md` 12px (cards, modals)
- `--radius-lg` 20px (hero blocks, large illustrative containers)
- `--radius-pill` 999px (status chips, filter pills)

### Transparency & blur

- Used sparingly. The sticky nav uses a `backdrop-filter: blur(12px)` over a translucent paper layer. Modal backdrops are a flat 50% ink dim — no blur.
- Code-block "copy" overlay uses 60% surface, no blur.

### Imagery

- **Studio-tone, slightly desaturated, warm.** When photography appears (case studies, team) it's color-graded toward warm neutrals — never saturated.
- Brand illustrations use thick geometric outlines and one accent fill. Always on paper.
- No 3D renders. No isometric slop. No abstract glowing orbs.

### Layout rules

- Marketing: 1280px content max, 1440px outer, 24px gutter.
- App: full width with a fixed 240px sidebar, content max 1280px inside.
- Vertical rhythm follows the spacing scale; no off-grid placement.

---

## ICONOGRAPHY

LangChain's icon system is **Lucide** (the open-source fork of Feather Icons), used at a consistent stroke and size across product surfaces. The marketing site occasionally uses bespoke geometric illustrations drawn in the same vocabulary as the bird mark.

- **Library:** [Lucide](https://lucide.dev) — 1.5px stroke, 20px or 24px box. Linked from CDN in this system; substitute with the official asset if you have it.
- **Stroke weight:** consistent 1.5px. Never mix weights on a page.
- **Color:** inherit from text color (`currentColor`) by default. Accent color only for the single CTA icon in a hero.
- **Bespoke product marks:** each product has a small monogram (LC, LG, LS) inside a rounded square — see `assets/product-marks.svg`.
- **Logo / wordmark:** the geometric bird (post-rebrand) plus the LangChain wordmark. Monochrome, used in a single ink color per surface. Recreated SVG in `assets/`.
- **No emoji** in product or marketing chrome. The docs occasionally use ✅ / ❌ in tables — that is the only emoji usage.
- **No unicode-as-icon.** Arrows in copy (→ ←) are unicode but treated as type, not icons.

> ⚠️ **Substitution flag:** The bird mark in `assets/` is a faithful geometric recreation, not the official Play SF artwork. Replace with the real SVG if you have it.

---

## Font substitution flag

We don't have the official **PP Neue Montreal** font files (commercial license required). This system substitutes **Geist** from Google Fonts — same geometric grotesque feel, very similar metrics, free to ship. If you have the licensed PP Neue Montreal files, drop them into `fonts/` and update the `@font-face` block at the top of `colors_and_type.css`.
