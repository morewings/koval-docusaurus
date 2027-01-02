---
slug: customizable-select
title: Modern Customizable Select Without a Single Line of Extra JS
authors: [morewings]
tags: [component]
---

✨ For years, styling a `<select>` dropdown meant choosing between an unstyled OS widget or shipping a heavy JavaScript reimplementation. Not anymore.

Koval UI's `Select` since [0.23.2](https://github.com/morewings/koval-ui/releases/tag/v0.23.2) uses the modern [Customizable Select](https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Forms/Customizable_select) CSS standard (`appearance: base-select`) to render a fully themed dropdown—modeled after `MenuActions`—with **zero extra JavaScript** and full native accessibility.

![Koval UI Select component open with grouped options and styled picker](/img/select.png)

{/* truncate */}

## Native browser power, Koval UI look

Because `Select` stays a real HTML `<select>` element under the hood, you keep native keyboard navigation, form serialization, validation, and screen-reader semantics for free—while the browser handles top-layer popover rendering and anchor positioning natively.

- **Styled picker (`::picker(select)`)** — Matches Koval UI's bordered `MenuActions` surface, border, shadow, spacing, and smooth `@starting-style` open/close transitions (with `prefers-reduced-motion` respected).
- **Rich states out of the box** — Distinct hover, keyboard `:focus-visible`, active, `:disabled`, and selected `:checked` styles—complete with a custom `::checkmark` arrow indicator (`⬅︎`) that adapts automatically to every Koval theme (`Podil`, `Dnipro`, `Dovzhenko`).
- **Groups and dividers** — Built-in styling for `<optgroup>`, `<legend>`, `<hr>`, and optional inline icons inside `<option>`.
- **Progressive enhancement** — Everything is scoped behind `@supports (appearance: base-select)` and `:not([multiple])`, so `multiple` listboxes and browsers without `base-select` support fall back cleanly to the native `<select>` UI.

## Zero API changes

Just write standard `<Select>`, `<optgroup>`, and `<option>` markup—no new props or portal wrappers required:

```tsx
import {Select} from 'koval-ui';

<Select defaultValue="miami-peach">
  <optgroup label="Sour Route">
    <option value="royal-hawaiian">Royal Hawaiian</option>
    <option value="miami-peach">Miami Peach</option>
    <option value="guadelupe" disabled>
      Guadelupe (unavailable)
    </option>
  </optgroup>
  <optgroup label="Highball Route">
    <option value="rosarita">Rosarita</option>
    <option value="morning-glory">Morning Glory</option>
    <option value="sherry-cobbler">Sherry Cobbler</option>
  </optgroup>
</Select>;
```

Explore the component in the [Select story](https://morewings.github.io/koval-ui/?path=/docs/inputs-select--docs).
