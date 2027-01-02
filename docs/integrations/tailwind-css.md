---
sidebar_position: 3
title: 🧩 Tailwind CSS
description: Configure CSS Cascade Layer ordering between Koval UI and Tailwind CSS v4 or v3, and map --kg-* theme variables to Tailwind utilities.
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# 🧩 Tailwind CSS

Both Koval UI and Tailwind CSS rely on [CSS Cascade Layers](/docs/theme/css#css-layers) (`@layer`). Declaring an explicit layer order at the top of your global stylesheet prevents reset conflicts and lets Tailwind utility classes override Koval components cleanly.

## Cascade Layer Ordering

Placing Koval UI's `koval-reset` and `koval-components` layers **after** Tailwind's base reset and **before** Tailwind's `components` and `utilities` layers guarantees two things:

1. **Tailwind Preflight (`base`) does not strip Koval UI styles** — `koval-components` wins over Preflight, keeping button, input, select, and table styles intact.
2. **Tailwind utilities win without `!important`** — `utilities` comes after `koval-components`, so utility classes passed via `className` always take precedence.

<Tabs groupId="tailwind-version">
<TabItem value="tailwind-v4" label="Tailwind CSS v4">

In Tailwind CSS v4, `@import 'tailwindcss'` emits `@layer theme, base, components, utilities`. Insert Koval UI's layers between `base` and `components`:

```css title="src/globals.css"
@layer theme, base, koval-reset, koval-components, components, utilities;

@import 'koval-ui/dist/index.css';
@import 'tailwindcss';
```

</TabItem>
<TabItem value="tailwind-v3" label="Tailwind CSS v3">

In Tailwind CSS v3, bare `@tailwind base;` emits unlayered Preflight rules that would override `@layer koval-components`. Wrap the `@tailwind` directives in named layers:

```css title="src/index.css"
@layer tailwind-base, koval-reset, koval-components, tailwind-components, tailwind-utilities;

@import 'koval-ui/dist/index.css';

@layer tailwind-base {
  @tailwind base;
}

@layer tailwind-components {
  @tailwind components;
}

@layer tailwind-utilities {
  @tailwind utilities;
}
```

</TabItem>
</Tabs>

## Applying Utilities to Koval Components

With layer ordering configured, pass Tailwind classes directly via `className`:

```tsx
import {Button, Card, H3, P} from 'koval-ui';

export const PromoCard = () => (
  <Card className="mx-auto max-w-md p-6 shadow-xl">
    <H3 className="mb-2">Team Workspace</H3>
    <P className="mb-6 opacity-80">Collaborate across projects with shared themes.</P>
    <Button className="w-full justify-center">Get started</Button>
  </Card>
);
```

## Mapping `--kg-*` Theme Tokens to Tailwind

Inside `<Provider>`, Koval UI exposes [all theme tokens as `--kg-*` CSS variables](/docs/theme/css#css-variables). Mapping them into Tailwind's theme generates utilities (`bg-koval-do`, `text-koval-action`, `rounded-koval`, `shadow-koval`) that automatically react when `<Provider theme={...}>` switches between `themePodil`, `themeDnipro`, `themeDovzhenko`, or a custom theme:

<Tabs groupId="tailwind-version">
<TabItem value="tailwind-v4" label="Tailwind CSS v4">

```css title="src/globals.css"
@layer theme, base, koval-reset, koval-components, components, utilities;

@import 'koval-ui/dist/index.css';
@import 'tailwindcss';

@theme inline {
  --font-koval: var(--kg-font-family);
  --font-koval-mono: var(--kg-font-family-monospace);

  --color-koval-text: var(--kg-text-color);
  --color-koval-bg: var(--kg-background-000);
  --color-koval-surface: var(--kg-background-100);

  --color-koval-do: var(--kg-color-do);
  --color-koval-re: var(--kg-color-re);
  --color-koval-mi: var(--kg-color-mi);
  --color-koval-fa: var(--kg-color-fa);
  --color-koval-sol: var(--kg-color-sol);
  --color-koval-la: var(--kg-color-la);

  --color-koval-action: var(--kg-color-action);
  --color-koval-success: var(--kg-color-success);
  --color-koval-warning: var(--kg-color-warning);
  --color-koval-error: var(--kg-color-error);

  --radius-koval: var(--kg-border-radius-300);
  --shadow-koval: var(--kg-shadow-100);
}
```

</TabItem>
<TabItem value="tailwind-v3" label="Tailwind CSS v3">

```js title="tailwind.config.js"
/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        koval: 'var(--kg-font-family)',
        'koval-mono': 'var(--kg-font-family-monospace)',
      },
      colors: {
        koval: {
          text: 'var(--kg-text-color)',
          bg: 'var(--kg-background-000)',
          surface: 'var(--kg-background-100)',
          do: 'var(--kg-color-do)',
          re: 'var(--kg-color-re)',
          mi: 'var(--kg-color-mi)',
          fa: 'var(--kg-color-fa)',
          sol: 'var(--kg-color-sol)',
          la: 'var(--kg-color-la)',
          action: 'var(--kg-color-action)',
          success: 'var(--kg-color-success)',
          warning: 'var(--kg-color-warning)',
          error: 'var(--kg-color-error)',
        },
      },
      borderRadius: {
        koval: 'var(--kg-border-radius-300)',
      },
      boxShadow: {
        koval: 'var(--kg-shadow-100)',
      },
    },
  },
};
```

</TabItem>
</Tabs>
