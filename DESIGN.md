---
name: Gabriel Belcastro portfolio
description: A résumé first, a showcase second. In the first screen a recruiter reads who Gabriel is, what he does and that he is available, and can play a real test call.
colors:
  background: "#FBFBFA"
  surface: "#FFFFFF"
  line: "#E3E5E8"
  line-strong: "#D5D8DD"
  ink: "#0E1116"
  text: "#2B3038"
  muted: "#5B616B"
  accent: "#2747E6"
  accent-hover: "#1A33B8"
  accent-soft: "#8FA3FF"
  dark: "#0E1116"
  dark-raised: "#1A1E25"
  ok-text: "#1F6B3A"
  ok-surface: "#E8F4EC"
typography:
  display:
    fontFamily: "Geist, system-ui, sans-serif"
    fontSize: "clamp(44px, 6.4vw, 76px)"
    fontWeight: 600
    letterSpacing: "-0.035em"
    lineHeight: 1.02
  headline:
    fontFamily: "Geist, system-ui, sans-serif"
    fontSize: "clamp(28px, 3.4vw, 40px)"
    fontWeight: 600
    letterSpacing: "-0.03em"
  body:
    fontFamily: "Geist, system-ui, sans-serif"
    fontSize: "16px"
    lineHeight: 1.6
  label:
    fontFamily: "Geist Mono, ui-monospace, monospace"
    fontSize: "12px"
    letterSpacing: "0.06em"
    textTransform: uppercase
radius:
  button: "10px"
  card: "14px-16px"
  pill: "999px"
---

# Design

Redone in December 2026 with Claude Design. The previous version (airport signage: black
plates, signal yellow, Barlow Condensed in every heading) read as a warning sign, not as a
résumé, and opened on the voice demo instead of on the person.

## Principles

1. **Résumé first.** The first screen answers who, what role, available or not, and how to
   reach him. The test call sits beside that, not in place of it.
2. **One accent.** Blue `#2747E6` only on the primary button, links in text and small labels.
   Everything else is ink on near-white.
3. **Dark only where it means something.** The call card (a real recording) and the contact box
   are the only dark surfaces, so the eye lands on them.
4. **Numbers in view.** Commits, projects and results sit in a stats strip under the hero, not
   inside tables.
5. **Screens carry the projects.** Each project card leads with a real screenshot; the text is
   two lines and the stack.

## Page order (index.html)

Nav · hero (name, role, pitch, buttons, location) + call card · stats strip · experience
timeline · project grid + smaller list · voice AI section (steps with real/simulated tags,
transcript) · how I work (skills in four groups) · contact · footer.

## Components

- **Buttons:** 44px high, 10px radius. Primary is accent on white text; ghost is a 1px
  `line-strong` border. On dark surfaces: light button and outline button with a transparent
  background.
- **Labels:** Geist Mono, 12px, uppercase, 0.06em tracking, muted or accent.
- **Cards and frames:** white surface, 1px `line` border, 14–16px radius, soft shadow only on
  screenshot frames.
- **Proof tags:** green `ok-text` on `ok-surface` for what is real; neutral for simulated.

## Rules kept from before

- No build step, vanilla JS. PT/EN: elements with `data-pt` hold text only; the script swaps
  `textContent` and stores `data-en`.
- The player keeps the real RMS peaks, click/drag/arrow seeking and the ARIA slider.
- `prefers-reduced-motion` turns transitions off.
- The subpages (`capturador-azul.html`, `miles-terminal.html`) use the same tokens and link
  back to `./#projetos`.
