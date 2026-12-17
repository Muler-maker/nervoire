# Nervoire — Brandbook / 02 Core visual identity
Status: APPROVED by Dan Amit, 2026-12-17. Visual direction and usage rules approved. Production website font verification and final print proofs remain open. This document defines identity; it does not authorize website redesign or code changes.

## Identity and protected artwork
Name: Nervoire. Wordmark: lowercase nervoire. Slogan: From signals to action. Maintain the organic convergence mark—three blue incoming signals converge into navy, one outgoing terracotta endpoint—plus navy wordmark, terracotta i dot and slate slogan. Use the original SVG masters, never an approximation or retyped wordmark.
- Full lockup: src/assets/nervoire-full.svg; primary introductions, covers, proposals.
- Compact lockup: src/assets/nervoire-header.svg; navigation, headers, correspondence.
- Small-format mark: public/favicon.svg; favicons, avatars and small icons. Existing PNG favicon and Apple icon variants remain assets.
- Proposed digital minimums approved as guidance: full lockup 300 px wide; compact 160 px wide; use small-format mark below. Tested raster previews of the existing art at full, 200 px and compact 140 px; slogan readability decreases at smaller widths. Verify real applications and print sizes separately.
- Clear space: at least one outgoing endpoint diameter on every side. Preserve proportions and artwork colors. Use light grounds (Porcelain or white); reverse artwork requires separate approval. Do not stretch, recolor, add effects, reconstruct, detach arbitrary parts or use low-contrast/busy grounds. Additional logo variants require approval.
- Inherited logo-specific blue shades and gradient are confined to the existing artwork; do not automatically expand the general palette.

## Core palette
| Token | Hex | Role |
|---|---|---|
| Ink Navy | #172C3A | Authority, primary text, focal headers and controls |
| Porcelain | #F7F6F2 | Primary warm background, clarity |
| Slate Blue | #527D91 | Connections, secondary structure and large graphics; use accessible darker text treatment where required |
| Glacier | #DCE8EC | Supporting surfaces, grouping, separators |
| Terracotta | #DE8067 | Restrained focus, emphasis, outgoing signal |
| Risk | #A2412A | Functional exception or issue |
| Success | #3B6257 | Confirmed functional success; approved replacement for #2F6249 |

The success color decision in 02-APPROVED-PALETTE-DECISION.md supersedes the old green. Risk and success are functional, not general marketing accents. Never convey status with color alone. Illustrative editorial distribution: Porcelain 65%, Ink 20%, Glacier 8%, Slate 5%, Terracotta 2%; not mandatory or applicable to product UI. Use emphasis sparingly.

## Accessible color usage
WCAG AA minimum normal-text contrast 4.5:1; qualifying large text 3:1; meaningful non-text UI/graphic contrast generally 3:1 per applicable criteria. Calculate actual combinations and test focus, state, and adjacent surfaces in context. Selected calculated ratios:
- Ink on Porcelain 13.32:1; Ink on Terracotta 5.07:1.
- Slate on Porcelain 4.13:1 (fails ordinary text); use Ink or an accessible derived darker slate.
- Terracotta on Porcelain 2.63:1 (fails ordinary and large text and standalone required non-text cues); use decoratively or with accessible text/boundary and other cues.
- Risk on Porcelain 5.84:1.
- Success on Porcelain 6.32:1; Glacier 5.47:1; white 6.84:1.
- Glacier and Porcelain cannot serve as sole essential UI boundaries. Preserve the palette and fix usage rather than changing brand colors.
Reference: W3C WCAG 2.2 Understanding SC 1.4.3 and 1.4.11.

## Typography
Intended, visually approved: Clash Display Medium 500 for editorial display; Satoshi Regular 400, Medium 500 and Bold 700 for body, interface, labels and controls. The actual Fontshare face files were obtained for a standalone visual specimen, not committed or installed in production. Font files absent in repository at review; current fallback Familjen Grotesk / Figtree. Verify appropriate license terms and loaded font faces, weights, sizing, wrapping and layout across actual browser breakpoints before final brandbook sign-off. Do not redistribute font binaries without applicable permission.
Guidance (digital): hero 40–76px; section heading 32–56px; editorial subheading 24–40px (Clash Display 500). Intro 17–20px; body 16–18px; labels/navigation 14–16px (500); buttons 14–16px (700); secondary information 12–14px (400/500) where legible (Satoshi). Display tracking about -0.025em and line-height typically 1.10–1.15. Body line-height 1.45–1.60. Responsive adjustments based on content and actual loaded faces. Use Satoshi in functional interfaces; prioritize readability and tabular information. Do not force editorial headlines into operational screens.

## Visual character
Architectural precision (proportion, alignment), materiality (subtle purposeful depth), restraint (one meaningful emphasis), confidence (strong composition without spectacle). A single unified identity supports marketing/editorial and functional product systems; their detailed layout rules belong to Stages 03/04.
Correct: legible Ink text on Porcelain, restrained Terracotta, purposeful grouping. Incorrect: small Terracotta/Slate text on Porcelain, excess accent, white text on Terracotta, gratuitous gradients/depth or decorative filler. The original logo gradients are an approved artwork exception.

## Approval and validation record
2026-12-17 — Dan approved the alternate green #3B6257, then the remainder of Stage 02. Stage 01 foundations preserved. Logo artworks and palette otherwise unchanged. The standalone identity specimen used existing logo and real typefaces; its original green swatch has been superseded. No live site or browser typography test completed, no website code or assets changed. Print, production typography and application-specific accessibility still require verification. Stage 03 may now be developed for independent approval.
