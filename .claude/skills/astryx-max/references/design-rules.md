# Design rules — build so it doesn't look generic

These are the positive rules that prevent the specific failures Astryx builds
fall into. They're phrased as "do this," but each exists to avoid a concrete
tell. Read before composing layout.

## Layout & grid

- **Never let items wrap unintentionally.** A card dropping to its own line
  below a row is the #1 tell. Use Astryx's grid/stack components with an
  explicit column count and `min-width` that math out — don't rely on flex-wrap
  and hope. Verify at desktop *and* mobile width in the browser (you can't see
  wrapping in source).
- **Center what should be centered.** Product rows, feature grids, and hero
  content that sit off-center read as broken. Constrain content to a max-width
  container and center it.
- **Consistent spacing rhythm.** Astryx components ship with built-in spacing —
  use the system's spacing scale, don't sprinkle arbitrary pixel margins.
  Uneven gaps are a tell.

## Depth & hierarchy

- **Deliberate elevation.** Flat-everything or drop-shadow-on-everything both
  read as generic. Use elevation to signal what's interactive/important; most
  surfaces stay flat, a few lift.
- **Real type hierarchy.** One clear h1, then a genuine step down — not three
  headings at nearly the same size. Size, weight, and color should make the
  scan order obvious.

## Color & theme

- **Wire a real theme; never accept the default blue/black.** The single
  biggest slop signal is the stock "trustworthy blue + near-black" palette
  every model reaches for. Pick an Astryx theme that suits the product, or
  customize `astryx.theme`. If in doubt, a restrained neutral palette with one
  confident accent beats blue-on-white.
- **Limit the palette.** A background, a surface, text at two weights, one
  accent. More colors = less designed.

## Content & copy

- **Cut clichéd wording.** "Unlock the power of…", "Seamlessly…", "Take your X
  to the next level", "Empower your…" — these scream generated. Write specific,
  concrete copy about the actual thing.
- **No fake logo clouds or placeholder testimonials** unless the user asked for
  them. Empty social proof is a demo tell, not a product.

## Why this lives here (not as rigid MUSTs)

Astryx's own principle is "guidance over enforcement." These rules are here so
you understand *what generic looks like and why*, then apply judgment — a
deliberate exception (a genuinely centered single hero, an intentional
monochrome) is fine. The goal is a page that looks decided-upon, not one that
looks like it fell out of a template.
