import { isDark, AMBER_TEXT, MUTED, type Surface } from "./surface";

// Text inputs: 44px tall, ui step, hairline border that turns amber on hover;
// the global amber focus ring does the rest.
const BASE =
  "min-h-11 w-full rounded-sm border px-4 text-ui transition-colors duration-(--dur-fast) hover:border-amber disabled:opacity-60";

export function inputClass(surface: Surface) {
  return `${BASE} ${
    surface === "forest"
      ? "border-forest-hairline bg-forest-raised text-on-forest placeholder:text-on-forest-muted"
      : isDark(surface)
        ? "border-ink-hairline bg-ink-raised text-on-ink placeholder:text-on-ink-muted"
        : "border-cream-hairline bg-cream text-on-cream placeholder:text-on-cream-muted"
  }`;
}

// Status lines under a form.
export const noteClass = (surface: Surface) => `text-meta ${MUTED[surface]}`;
export const successClass = (surface: Surface) => `text-meta font-medium ${AMBER_TEXT[surface]}`;
export const errorClass = (surface: Surface) =>
  `text-meta font-medium ${isDark(surface) ? "text-on-ink" : "text-on-cream"}`;

// ─── v2 (inside a [data-surface] layout; no surface prop) ───────────
// 44px field, --line-strong boundary (>= 4.09:1), turns --status-error when
// aria-invalid. The global focus ring (--focus-ring) does the rest.
export const fieldClass =
  "min-h-11 w-full rounded-2 border border-line-strong bg-bg px-4 text-ui text-fg " +
  "placeholder:text-fg-muted aria-invalid:border-status-error disabled:opacity-60";

// Mono caps label set above its field.
export const fieldLabelClass = "font-mono text-caps uppercase text-fg-muted";

// Inline validation message, set directly under its field.
export const fieldErrorClass = "text-meta text-status-error";
