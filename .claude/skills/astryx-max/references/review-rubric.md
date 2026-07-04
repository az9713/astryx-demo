# Visual review rubric + evals

Used in SKILL.md step 5 (grade the screenshot) and step 7 (final verify).

## How to review

Look at the full-page screenshot (desktop) and a mobile-width one. Grade each
dimension pass/fail with a concrete note. Any fail → fix and re-render. Don't
grade on vibes — cite the element and the problem.

| Dimension | Passes when | Common fail |
|-----------|-------------|-------------|
| **Alignment** | Grids line up; nothing wraps unintentionally; rows are centered where intended | A card wrapped below its row; a section sits off-center |
| **Spacing** | Consistent rhythm from the system's scale; sections breathe | Cramped or wildly uneven gaps |
| **Hierarchy** | One clear h1, real steps down; scan order is obvious | Headings all near-same size; no focal point |
| **Depth** | Elevation used deliberately to signal importance | Shadow on everything, or dead flat |
| **Palette** | Non-default, limited, one confident accent | Stock blue/black; gradient hero; too many colors |
| **Copy** | Specific and concrete | Clichéd benefit-speak (see slop-patterns.md) |
| **Responsive** | Holds together at mobile width | Overflow, overlap, or collapse on narrow screens |

Cross-check against `slop-patterns.md`. If the page trips several tells, the
overall verdict is "looks generated" even if each dimension is individually
borderline — say so.

## Before you grade: wait for entrance animations

Recharts (Astryx's chart lib) animates series in on mount via an expanding
clip-path — a screenshot taken during that ~1.5s window shows an **empty chart
with axes but no lines**, which looks exactly like a real "chart broken" bug.
Before grading a page with charts, either wait ~2s after load, or set
`isAnimationActive={false}` on the chart series. Don't report an empty-plot
finding until you've confirmed it persists after the animation settles.

## Evals — the final automatic checks (step 7)

These are objective; verify each before declaring done:

- [ ] **No console errors.** `list_console_messages` is clean (errors mean the
      build is broken — a screenshot of a broken page grades nothing).
- [ ] **Non-default palette in use.** The rendered accent/background is not the
      stock blue/near-black. (Eyeball the screenshot, or check computed styles.)
- [ ] **Heading hierarchy exists.** Exactly one h1; h2s are visibly smaller than
      the h1. (Check via `take_snapshot`/DOM, not just the picture.)
- [ ] **No unintended wrap/overflow** at desktop and at a mobile width.
- [ ] **A non-placeholder theme is wired** (`package.json` → `astryx.theme` or
      an `astryx.config`), not left on defaults.

<!-- ponytail: these run as manual checks via the browser MCP. If you build
     Astryx sites often, bundle a scripts/evals.mjs that reads computed styles
     and console output and asserts the above — until then, YAGNI. -->
