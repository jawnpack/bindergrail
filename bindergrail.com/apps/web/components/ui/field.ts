// Form field classes (inside a [data-surface] layout; no surface prop).
// 44px field, --line-strong boundary (>= 4.09:1), turns --status-error when
// aria-invalid. The global focus ring (--focus-ring) does the rest.
export const fieldClass =
  "min-h-11 w-full rounded-2 border border-line-strong bg-bg px-4 text-ui text-fg " +
  "placeholder:text-fg-muted aria-invalid:border-status-error disabled:opacity-60";

// Mono caps label set above its field.
export const fieldLabelClass = "font-mono text-caps uppercase text-fg-muted";

// Inline validation message, set directly under its field.
export const fieldErrorClass = "text-meta text-status-error";

// Helper line under a form (privacy note, opt-in text).
export const fieldNoteClass = "text-meta text-fg-muted";

// Confirmation that replaces a form after a successful submit.
export const fieldSuccessClass = "text-ui text-status-ok";
