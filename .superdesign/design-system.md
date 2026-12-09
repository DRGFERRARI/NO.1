# Design system — Doses PS

## Product context

"Doses — PS" is a single-page clinical reference used by an emergency-room physician during shifts, on a hospital desktop PC (1366×768) and a MacBook. It has three modes:

- **Pediatria** — weight-based pediatric doses (weight + age inputs).
- **Adulto** — adult emergency and general emergency-room drugs, with a ready-to-paste conduct line ("+ Conduta") and a discharge prescription text ("+ Receita").
- **Ficha** — a chart form that assembles the text of the attendance record.

Jobs to be done: find a drug fast (search or category), read the dose at a glance, click once to add the conduct line to the chart, click once to add the item to the prescription, copy the text. Wrong-mode mistakes (pediatric vs adult) must be visually hard to make. All copy is Brazilian Portuguese. Clinical text (doses, cautions, sources) must be reproduced verbatim — never invent or shorten drug data.

## Layout structure

- Sticky top bar: product title, weight input (and age in Pediatria), search, three-way mode switch, a row of category chips.
- Main area: medication content. Right side: a text panel (prescription or chart) with Copy / Print / Clear.
- Desktop first (1366×768). No images, no logo, no icons library; simple inline glyphs only (+, ✓, ▸).

## Colour — dark theme (the product's dark scheme, chosen as default)

| Token | Value | Use |
|---|---|---|
| --bg | #0e1318 | page background |
| --card | #18212a | panels, cards, top bar |
| --card-2 | #1f2a35 | hovered rows, raised surfaces |
| --text | #e7edf3 | primary text |
| --muted | #97a6b5 | secondary text, labels |
| --line | #27323e | 1px borders, dividers |
| --accent (Adulto) | #6db3ff | active mode, selected row, key dose value, primary buttons |
| --accent-soft (Adulto) | #1a3048 | selected-row background, conduct-line preview |
| --accent (Pediatria) | #5fd4c4 | same roles, in Pediatria mode |
| --accent-soft (Pediatria) | #15322f | same roles, in Pediatria mode |
| on-accent text | #08131d | text on filled accent buttons/chips |
| --warn-bg / --warn-text | #3d3210 / #ffdf8a | warning tags and alerts |
| --danger-bg / --danger-text | #4a1c1c / #ffb3b3 | danger alerts |
| route tag VO | bg #143524, text #8fe0ac | oral |
| route tag IM / SC | bg #3d2c12, text #ffc47a | intramuscular / subcutaneous |
| route tag IV | bg #3a1f3f, text #e3a8ef | intravenous |

No gradients, no neon, no purple/pink brand colours beyond the IV tag above.

## Typography

System font stack only: `-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif`. Monospace (`Menlo, Consolas, monospace`) only inside the prescription/chart text area. Sizes: title 17–18px bold; section label 12–13px uppercase muted; drug name 16–17px bold; key dose value 17–19px bold in accent; body 14–16px; meta 11.5–13px.

## Shape, spacing, elevation

Radius: panels 12–14px, inputs and buttons 10px, chips and route tags 999px, small tags 6px. Padding: panels 12–14px, list rows 8–12px. Borders 1px `--line`. Elevation is subtle: `0 1px 2px rgba(0,0,0,.35)` at most.

## Interaction and motion

Every clickable element gives immediate visual feedback:

- **Hover:** rows and chips lift to `--card-2`; outline buttons fill with `--accent-soft`; filled buttons brighten slightly; cursor pointer.
- **Active (pressed):** scale 0.97 and a darker fill.
- **Focus (keyboard):** 2px `--accent` outline with 2px offset.
- **Selected:** list row gets `--accent-soft` background and a 3–4px accent bar on the left; toggled buttons ("✓ Na receita") are filled accent.
- **Transitions:** 120–160ms ease on background-color, border-color, color, transform and box-shadow. No decorative animation.
- Confirmation feedback: after "+ Conduta" the button briefly reads "Adicionado à conduta ✓".

## Project requirements

Plain HTML/CSS/vanilla JS in one file, no dependencies, no external fonts or images. Must work opened as a local file and in older browsers (ES2015; no flex `gap`, no `inset`).
