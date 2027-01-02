---
sidebar_position: 6
description: Synthetic Koval UI input components without a direct single native HTML equivalent, starting with InputDateTime.
---

# Synthetic inputs

Synthetic inputs are composite form controls built for input patterns that do not have an exact single native HTML double. Instead of reimplementing browser primitives from scratch, synthetic inputs compose Koval UI's native-backed controls and synchronize them with an underlying form input so [`Form`](/docs/inputs/form) serialization, [`FormField`](/docs/inputs/form-field) labeling, and [input validation](/docs/inputs/input-validation) continue to work uniformly.

:::note[Future development]
This chapter is dedicated to ongoing and future development of higher-level composite inputs that go beyond 1-to-1 native HTML elements.
:::

## `InputDateTime`

`InputDateTime` combines [`InputDate`](/docs/inputs/interactive#inputdate) and [`InputTime`](/docs/inputs/interactive#inputtime) into a single date-and-time control without relying on inconsistent browser `datetime-local` widgets. Changes to either picker update a synchronized `YYYY-MM-DDTHH:MM` value and emit native `change` events for form state and validation.

:::info[Storybook]
See the [`InputDateTime` story](https://morewings.github.io/koval-ui/?path=/docs/inputs-datetime--docs).
:::

```jsx live
//import {InputDateTime} from 'koval-ui';

function Example(props) {
  return (
    <div style={{width: 'fit-content'}}>
      <InputDateTime name="appointment" />
    </div>
  );
}
```
