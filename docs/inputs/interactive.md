---
sidebar_position: 5
description: Interactive Koval UI input components — InputCheckbox, InputRadio, Select, InputDate, InputTime, InputRange, InputColor, and InputFile.
---

# Interactive inputs

Interactive inputs capture choices, ranges, files, colors, dates, and times through pointer, touch, keyboard selection, and native browser pickers. All components on this page integrate with [`Form`](/docs/inputs/form), [`FormField`](/docs/inputs/form-field), [input validation](/docs/inputs/input-validation), and the shared [Component API](/docs/component-api).

## `InputCheckbox`

`InputCheckbox` is a drop-in replacement for `<input type="checkbox">` used for boolean toggles or multi-select options (standalone or inside [`InputGroup`](/docs/inputs/input-group)). It supports an inline `label`, a visual and DOM `indeterminate` state, `checked` / `defaultChecked` [interactive capture](/docs/inputs/input-capture#interactive-capture-api), and `required` or custom validation.

:::info[Storybook]
See the [`InputCheckbox` story](https://morewings.github.io/koval-ui/?path=/docs/inputs-checkbox--docs).
:::

```jsx live
//import {InputCheckbox} from 'koval-ui';

function Example(props) {
  return <InputCheckbox defaultChecked={true} label="Subscribe to release notes" />;
}
```

## `InputRadio`

`InputRadio` is a drop-in replacement for `<input type="radio">` that lets users pick a single option within a shared `name` group. Each radio accepts `label`, `value`, and `checked` / `defaultChecked`; wrap multiple radios in [`InputGroup`](/docs/inputs/input-group) to apply a shared `name`, group `label`, `hint`, `required`, and `disabled` state.

:::info[Storybook]
See the [`InputRadio` story](https://morewings.github.io/koval-ui/?path=/docs/inputs-radio--docs).
:::

```jsx live
//import {InputGroup, InputRadio} from 'koval-ui';

function Example(props) {
  return (
    <InputGroup name="theme-preset" label="Select theme">
      <InputRadio value="podil" label="Podil" defaultChecked={true} />
      <InputRadio value="dnipro" label="Dnipro" />
      <InputRadio value="dovzhenko" label="Dovzhenko" />
    </InputGroup>
  );
}
```

## `Select`

`Select` is a drop-in replacement for `HTMLSelectElement` that accepts standard `<option>` and `<optgroup>` children. On supporting browsers it uses CSS Customizable Select (`appearance: base-select`) for a themed dropdown menu with zero extra JavaScript, falling back cleanly to native `<select>` rendering. It also supports `multiple` selection, `size` (width in characters), and an optional `prefix` icon.

:::info[Storybook]
See the [`Select` story](https://morewings.github.io/koval-ui/?path=/docs/inputs-select--docs).
:::

```jsx live
//import {Select} from 'koval-ui';

function Example(props) {
  return (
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
      </optgroup>
    </Select>
  );
}
```

## `InputDate`

`InputDate` is a drop-in replacement for `<input type="date">`. Clicking or focusing the calendar toggle opens the browser's native date picker (`showPicker()`) and displays the selected date in `YYYY-MM-DD` format (or `placeholder` when empty). Use `min` and `max` (`YYYY-MM-DD`) to constrain selectable dates.

:::info[Storybook]
See the [`InputDate` story](https://morewings.github.io/koval-ui/?path=/docs/inputs-date--docs).
:::

```jsx live
//import {InputDate} from 'koval-ui';

function Example(props) {
  return <InputDate defaultValue="2027-07-22" min="2027-01-01" max="2027-12-31" />;
}
```

## `InputTime`

`InputTime` is a drop-in replacement for `<input type="time">` pairing direct `HH:MM` keyboard entry with a clock icon button that opens the browser's native time picker (`showPicker()`). It accepts `min` and `max` bounds in `HH:MM` format along with native and custom validation.

:::info[Storybook]
See the [`InputTime` story](https://morewings.github.io/koval-ui/?path=/docs/inputs-time--docs).
:::

```jsx live
//import {InputTime} from 'koval-ui';

function Example(props) {
  return <InputTime defaultValue="14:30" min="08:00" max="20:00" />;
}
```

## `InputRange`

`InputRange` is a drop-in replacement for `<input type="range">` that pairs a slider with a live localized numeric readout and optional `<datalist>` scale ticks. Configure range bounds and tick marks with `min`, `max`, `step`, `displayScale`, `bars`, `scaleUnit`, and an optional `prefix` icon.

:::info[Storybook]
See the [`InputRange` story](https://morewings.github.io/koval-ui/?path=/docs/inputs-range--docs).
:::

```jsx live
//import {InputRange} from 'koval-ui';

function Example(props) {
  return (
    <InputRange
      defaultValue={60}
      min={0}
      max={100}
      bars={4}
      scaleUnit="%"
      displayScale={true}
    />
  );
}
```

## `InputColor`

`InputColor` is a drop-in replacement for `<input type="color">` featuring a swatch trigger that opens the native system color picker and a HEX badge that automatically adjusts text contrast against the selected color. Pass `predefinedColors` (HEX strings such as `'#2B6CB0'`) to populate suggested swatches in supporting browsers.

:::info[Storybook]
See the [`InputColor` story](https://morewings.github.io/koval-ui/?path=/docs/inputs-color--docs).
:::

```jsx live
//import {InputColor} from 'koval-ui';

function Example(props) {
  return (
    <InputColor
      defaultValue="#2B6CB0"
      predefinedColors={['#2B6CB0', '#D97706', '#059669', '#DC2626']}
    />
  );
}
```

## `InputFile`

`InputFile` is a drop-in replacement for `<input type="file">` with a file icon button and a filename box showing the selected file (or `placeholder` before selection). Use `accept` to filter allowed MIME types or file extensions, `multiple` to permit multi-file selection, and `size` to adjust the readout width in characters.

:::info[Storybook]
See the [`InputFile` story](https://morewings.github.io/koval-ui/?path=/docs/inputs-file--docs).
:::

```jsx live
//import {InputFile} from 'koval-ui';

function Example(props) {
  return (
    <div style={{width: 'fit-content'}}>
      <InputFile placeholder="Choose an image..." accept="image/*" />
    </div>
  );
}
```
