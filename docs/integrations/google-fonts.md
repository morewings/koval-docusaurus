---
sidebar_position: 3
title: 🧩 Google Fonts
description: Configure custom primary and monospace Google Fonts in Koval UI themes using next/font/google, Fontsource, or the Google Fonts CDN.
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# 🧩 Google Fonts

Koval UI applies typography through two properties on your [theme object](/docs/theme/create-theme#typography):

- **`fontFamily`** (`--kg-font-family`) — Applied to `.koval-provider` and inherited across all components. Default themes `themePodil` and `themeDnipro` use `'Rubik Variable', sans-serif`; `themeDovzhenko` uses `'system-ui'`.
- **`fontFamilyMonospace`** (`--kg-font-family-monospace`) — Used by `Code` and `Pre`.

:::tip[Font weights]

When loading a static (non-variable) Google Font, include weights matching your theme's `fontWeightNormal` (`400`), `fontWeightBolder` (`500`), and `fontWeightBold` (`600`) so headings, labels, and buttons render with accurate emphasis.

:::

## Loading Strategies

<Tabs groupId="google-fonts">
<TabItem value="next-font" label="Next.js (next/font/google)">

`next/font/google` self-hosts Google Fonts at build time with zero layout shift. Expose the fonts as CSS custom properties on `<html>` and reference them in your `ThemeType` object — because the values are plain strings, the root layout remains a Server Component:

```tsx title="app/layout.tsx"
import type {ReactNode} from 'react';
import {Plus_Jakarta_Sans, JetBrains_Mono} from 'next/font/google';
import {Provider, themePodil, type ThemeType} from 'koval-ui';
import 'koval-ui/dist/index.css';

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-sans',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
});

const customTheme = {
  ...themePodil,
  fontFamily: 'var(--font-sans), sans-serif',
  fontFamilyMonospace: 'var(--font-mono), monospace',
} satisfies ThemeType;

export default function RootLayout({children}: {children: ReactNode}) {
  return (
    <html lang="en" className={`${jakarta.variable} ${jetbrainsMono.variable}`}>
      <body>
        <Provider theme={customTheme}>{children}</Provider>
      </body>
    </html>
  );
}
```

If you keep the default `themePodil` or `themeDnipro` design and simply prefer `next/font/google` over `@fontsource-variable/rubik`, load `Rubik({subsets: ['latin'], variable: '--font-rubik'})` and set `fontFamily: 'var(--font-rubik), sans-serif'`.

</TabItem>
<TabItem value="fontsource" label="Fontsource (Vite & Bundlers)">

[Fontsource](https://fontsource.org/) distributes Google Fonts as versioned npm packages for offline-friendly, self-hosted bundler builds:

```bash npm2yarn
npm i @fontsource-variable/plus-jakarta-sans @fontsource-variable/jetbrains-mono
```

```tsx title="src/App.tsx"
import {Provider, themePodil, type ThemeType} from 'koval-ui';
import '@fontsource-variable/plus-jakarta-sans/wght.css';
import '@fontsource-variable/jetbrains-mono/wght.css';
import 'koval-ui/dist/index.css';

const customTheme = {
  ...themePodil,
  fontFamily: "'Plus Jakarta Sans Variable', sans-serif",
  fontFamilyMonospace: "'JetBrains Mono Variable', monospace",
} satisfies ThemeType;

export const App = () => <Provider theme={customTheme}>{/* App content */}</Provider>;
```

</TabItem>
<TabItem value="cdn" label="Google Fonts CDN">

Include the Google Fonts stylesheet links in `index.html` and pass the family names in your theme object:

```html title="index.html"
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link
  href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;600&family=Plus+Jakarta+Sans:wght@400;500;600&display=swap"
  rel="stylesheet" />
```

```tsx title="src/App.tsx"
import {Provider, themePodil, type ThemeType} from 'koval-ui';
import 'koval-ui/dist/index.css';

const customTheme = {
  ...themePodil,
  fontFamily: "'Plus Jakarta Sans', sans-serif",
  fontFamilyMonospace: "'JetBrains Mono', monospace",
} satisfies ThemeType;

export const App = () => <Provider theme={customTheme}>{/* App content */}</Provider>;
```

</TabItem>
</Tabs>
