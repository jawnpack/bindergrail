---
id: YYYY-MM-DD-<surface>.design-spec
kind: design-spec
status: ready
from: frontend-design
to: copywriter
created: YYYY-MM-DD
inputs: []
surface: hub | journal | newsletter | pocket-money | origins | arcade | account
---

# Design spec: <page or system>

**Intent (one sentence):**
**Surface and tokens used:** `--<surface>-*` (list new tokens and their contrast ratios)
**Template:** <name from specs/design-system.md>
**Layout:** grid, breakpoints (375 / 768 / 1440), spacing tokens
**Components touched:** existing kit | new (one responsibility each)

## Copy slots (copywriter fills these)
| Slot id | Element | Max chars | Job |
|---|---|---|---|
| hero.title | h1 | 60 | State the promise |

## States
empty, loading, error, reduced-motion

## Verification
Commands run, viewports checked, axe or contrast results.

## Needs backend
Data, routes, schema (point at a backend-spec) or "none".
