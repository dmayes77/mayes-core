# WP-05 Forms

Status: development (develop/core-3-wp02). Not released.

Core forms are built from the Webflow form components (Input, Textarea, Select,
Checkbox, Radio Button, Radio Group). Each field is configured through component
properties that write `data-core-*` attributes; `javascript/components/core-form.js`
reads those attributes and keeps native submission, autofill and keyboard access.

## One name per question

Radio buttons that answer one question share one Field Name. Each question gets
its own name.

## Error summary (opt-in)

Place an element with `data-core-error-summary` inside a form.

- After a failed send it lists every invalid field as a link to that field and
  moves focus to the list. The browser's own message bubble is suppressed only
  when a summary exists.
- Title text: `data-core-error-summary-title` on the summary, or the default
  "Please fix this before sending" / "Please fix these before sending".
- The list updates as fields change, and hides on reset and on load.
- Styling: `css/core-v3-extensions.css` (error border, background and text tokens).

Reference instance: Style Guide QA form (`data-core-qa-form`).

## Select all (opt-in)

Set the Checkbox component's **Select All** property on one checkbox. It writes
`data-core-select-all="true"` and controls the other enabled checkboxes in its
closest `[data-core-choice-group]`, `fieldset` or `.form-field.is-group`.

- States: none, mixed (indeterminate) and all, mirrored in `data-core-select-state`.
- Ticking the master changes the others and dispatches `change` on each.

Reference instance: Components page, Checkbox demo, "Select All Group".
