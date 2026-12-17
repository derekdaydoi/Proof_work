# Design system

Proofwork uses PEDS 2.0 in the Targit variant: a quiet, monochrome interface where the content (dashboards, tables, numbers) carries the colour. Tokens are in `css/tokens.css`; nothing else defines raw values.

## Rules

- No gradients, glassmorphism, glow, emoji icons or decorative illustrations.
- Black primary actions, hairline borders, generous whitespace.
- Pills only for buttons and filter chips; tags are small squared labels.
- One accent per generated cover; covers are data-shaped (bars, funnel, flow…), never abstract blobs.
- Motion is short (120–240 ms) and switched off under `prefers-reduced-motion`.

## Type

Inter, weights 400/500/600. Scale from `--type-display` down to `--type-caption`, each a full `font` shorthand. Reading column is 720 px (`--reading`).

## Space and shape

4 px grid (`--space-1` … `--space-16`). Radius 8 / 12 / 16 / 24 (`--radius-sm` … `--radius-xl`), plus `--radius-full` for pills. Touch targets at least 44 px (`--size-touch`).

## Colour

Neutral surfaces (`--surface-canvas`, `--surface-secondary`, `--surface-tertiary`, `--surface-elevated`, `--surface-inverse`), text (`--text-primary`, `--text-secondary`, `--text-inverse`), borders (`--border-subtle`, `--border-default`, `--border-strong`, `--border-focus`), action (`--action-primary`, `--action-selected`), and status (`--status-info`, `--status-success`, `--status-error`, each with a `-surface` tint) used only in notices. Cover accents `--c1`–`--c8`. All text pairs meet WCAG 2.2 AA contrast.

## Components (`css/components.css`)

Buttons (`.btn` primary, ghost, danger, small; `.icon-btn`), fields, selects, search, tag input, chips (`aria-pressed`), tabs, label tags, skills, avatars, project cards, featured card, person cards, menus, native `<dialog>`, toasts, notices, empty states, stepper.

## Layouts (`css/layouts.css`)

Top bar, home (hero, reading path, project rows, skills → projects), approach page, case-study page (facts grid, reading-path chips, cover, sticky table of contents + article, previous/next), content blocks including code with "why" notes and the hypotheses list. Code highlighting uses only text colours plus the status colours, so it stays inside the PEDS palette.

## Responsive (`css/responsive.css`)

| Width | Change |
|---|---|
| ≤ 1280 | 3-column grid |
| ≤ 1024 | Table of contents hidden, featured card stacks |
| ≤ 860 | Search moves behind a toggle |
| ≤ 767 | Compact top navigation, single-column project rows, stacked facts |
| ≤ 520 | 1 column, process blocks stack, compact stepper |

Tested at 1440, 1280, 1024, 768, 390 and 320 px with no horizontal page scroll. Wide tables, trees and code scroll inside their own box.

## Accessibility

Skip link, landmarks, one `h1` per view, visible focus rings, labelled controls, `aria-live` result counts, keyboard menus (arrows, Escape, focus return), native modal dialogs with focus restore, tabs with arrow keys, required alt text on uploaded images, no colour-only meaning.
