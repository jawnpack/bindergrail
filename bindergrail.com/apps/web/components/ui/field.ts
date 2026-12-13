// Form field classes (inside a [data-surface] layout; no surface prop).
// 48px field, --line-strong boundary, turns --status-error when aria-invalid.
// The global focus ring (--focus-ring) does the rest.
export const fieldClass =
  "min-h-12 w-full rounded-2 border border-line-strong bg-surface px-4 text-ui text-fg " +
  "placeholder:text-fg-muted aria-invalid:border-status-error disabled:opacity-60";

// Label set above its field.
export const fieldLabelClass = "text-meta font-bold text-fg";

// Inline validation message, set directly under its field.
export const fieldErrorClass = "text-meta text-status-error";

// Helper line under a form (privacy note, opt-in text): the small print.
export const fieldNoteClass = "note text-fg-muted";

// Confirmation that replaces a form after a successful submit.
export const fieldSuccessClass = "text-ui text-status-ok";
