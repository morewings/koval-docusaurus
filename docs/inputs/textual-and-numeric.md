---
sidebar_position: 4
description: Textual and numeric Koval UI input components — InputText, InputPassword, Textarea, InputNumber, and InputNumeric.
---

# Textual and Numeric inputs

Textual and numeric inputs capture keyboard entry for plain text, passwords, multi-line content, and numbers. All components on this page support controlled and uncontrolled [input capture](/docs/inputs/input-capture), native and custom [input validation](/docs/inputs/input-validation), and the shared [Component API](/docs/component-api).

## `InputText`

`InputText` is a drop-in replacement for text-based `HTMLInputElement` controls. In addition to standard textual attributes (`placeholder`, `minLength`, `maxLength`, `pattern`, `inputMode`, `autoComplete`), it accepts `type` (`'text' | 'email' | 'password' | 'search' | 'tel' | 'url'`), `size` (width in characters), and an optional `prefix` icon ([Icons API](/docs/icons)). When `readOnly` is enabled, focusing or selecting the input highlights the entire value for quick copying.

:::info[Storybook]
See the [`InputText` story](https://morewings.github.io/koval-ui/?path=/docs/inputs-text--docs).
:::

```jsx live
//import {InputText} from 'koval-ui';

function Example(props) {
  return <InputText defaultValue="Kurazh Bazaar" placeholder="Enter text" />;
}
```

## `InputPassword`

`InputPassword` is a drop-in replacement for `<input type="password">` with a built-in lock icon button that toggles visibility between masked (`password`) and plain text (`text`). It supports all textual validation and capture props, including `minLength`, `maxLength`, `pattern`, `size`, and `readOnly`.

:::info[Storybook]
See the [`InputPassword` story](https://morewings.github.io/koval-ui/?path=/docs/inputs-password--docs).
:::

```jsx live
//import {InputPassword} from 'koval-ui';

function Example(props) {
  return (
    <InputPassword defaultValue="correct-horse-battery" placeholder="Enter password" />
  );
}
```

## `Textarea`

`Textarea` is a drop-in replacement for `HTMLTextAreaElement` designed for multi-line plain-text entry. It supports `rows`, `cols`, `resize` (`'horizontal' | 'vertical' | 'both' | 'none'`), `wrap`, `spellCheck`, an optional `prefix` icon, and textual validation (`required`, `minLength`, `maxLength`, `validation`).

:::info[Storybook]
See the [`Textarea` story](https://morewings.github.io/koval-ui/?path=/docs/inputs-textarea--docs).
:::

```jsx live
//import {Textarea} from 'koval-ui';

function Example(props) {
  return (
    <Textarea
      rows={3}
      cols={32}
      placeholder="Write a short bio..."
      defaultValue="Minimalistic, browser-first React components."
    />
  );
}
```

## `InputNumber`

`InputNumber` is a drop-in replacement for `<input type="number">` with built-in spinner controls for incrementing and decrementing the value by `step`. It supports `min`, `max`, `step`, and `size`, and integrates directly with native numeric constraint validation.

:::info[Storybook]
See the [`InputNumber` story](https://morewings.github.io/koval-ui/?path=/docs/inputs-number--docs).
:::

```jsx live
//import {InputNumber} from 'koval-ui';

function Example(props) {
  return <InputNumber defaultValue={42} min={0} max={100} step={2} />;
}
```

## `InputNumeric`

`InputNumeric` is an enhanced numeric input built over `<input type="text" inputMode="decimal">` as a flexible alternative to `InputNumber`. Set `mode` to enforce built-in format validation for `'natural'` (default), `'integer'`, `'floating'`, or `'scientific'` numbers. Pressing `ArrowUp` or `ArrowDown` increments or decrements the value by `step` (except in `'scientific'` mode).

:::info[Storybook]
See the [`InputNumeric` story](https://morewings.github.io/koval-ui/?path=/docs/inputs-numeric--docs).
:::

```jsx live
//import {InputNumeric} from 'koval-ui';

function Example(props) {
  return (
    <InputNumeric
      mode="floating"
      step={0.5}
      defaultValue="3.14"
      placeholder="Enter decimal"
    />
  );
}
```
