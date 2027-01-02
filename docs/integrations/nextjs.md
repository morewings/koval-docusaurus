---
sidebar_position: 2
title: 🧩 Next.js
description: Use Koval UI with Next.js App Router, Pages Router, Server-Side Rendering (SSR), next/link, Server Actions, and locale hydration.
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# 🧩 Next.js

Koval UI works out of the box with Next.js **App Router** (React Server Components) and **Pages Router**.

## Server-Side Rendering & App Router Setup

- **Pre-configured `'use client'` boundaries** — `koval-ui` ships with `preserveModules: true` and `'use client';` module directives. You can import `Provider`, layout primitives (`Page`, `Grid`, `Row`, `Col`, `Header`, `Main`, `Sidebar`, `Footer`), typography (`Text`, `H1`–`H6`, `P`), and presentational components directly inside **Server Components** (`app/layout.tsx`, `app/page.tsx`) without creating manual client wrapper files.
- **Interactive hooks & callbacks** — Add `'use client';` only to your own files that call React hooks (`useDialogState`, `useToastState`, `useDrawerState`, `useNotificationState`, `useFormActions`) or pass event handlers and validator functions (`onClick`, `onChange`, `validation`).
- **Zero-FOUC SSR theming** — `<Provider>` renders all `--kg-*` theme variables inline on the `.koval-provider` container during server rendering using React's deterministic `useId()`, so themed styles arrive in the initial HTML payload without a client-side flash. Browser-only features (`Portal` overlays, `<dialog>` modals, media queries, and resize observers) mount safely after hydration.

<Tabs groupId="nextjs-router">
<TabItem value="app-router" label="App Router (app/layout.tsx)">

```tsx title="app/layout.tsx"
import type {ReactNode} from 'react';
import {Provider, themePodil} from 'koval-ui';
import '@fontsource-variable/rubik/wght.css';
import 'koval-ui/dist/index.css';

export default function RootLayout({children}: {children: ReactNode}) {
  return (
    <html lang="en">
      <body>
        <Provider theme={themePodil}>{children}</Provider>
      </body>
    </html>
  );
}
```

</TabItem>
<TabItem value="pages-router" label="Pages Router (pages/_app.tsx)">

```tsx title="pages/_app.tsx"
import type {AppProps} from 'next/app';
import {Provider, themePodil} from 'koval-ui';
import '@fontsource-variable/rubik/wght.css';
import 'koval-ui/dist/index.css';

export default function App({Component, pageProps}: AppProps) {
  return (
    <Provider theme={themePodil}>
      <Component {...pageProps} />
    </Provider>
  );
}
```

</TabItem>
</Tabs>

:::tip[Using `next/font/google`]

To load Rubik or custom fonts with `next/font/google` instead of `@fontsource-variable/rubik`, see [Google Fonts](/docs/integrations/google-fonts).

:::

## Next.js `Link` Component

Use `next/link` across Koval UI navigation, breadcrumbs, and typography components for client-side route prefetching and transitions.

### `NavLink` and `Breadcrumbs`

Pass Next.js `Link` to `NavLink` via the `as` prop and to `Breadcrumbs` via the `linkComponent` prop:

```tsx title="app/components/AppHeader.tsx"
'use client';

import Link from 'next/link';
import {usePathname} from 'next/navigation';
import {Breadcrumbs, Header, NavLink, NavPanel} from 'koval-ui';

export const AppHeader = () => {
  const pathname = usePathname();

  return (
    <Header sticky>
      <NavPanel name="Koval Next">
        <NavLink
          as={Link}
          href="/dashboard"
          title="Dashboard"
          isCurrent={pathname === '/dashboard'}
        />
        <NavLink
          as={Link}
          href="/settings"
          title="Settings"
          isCurrent={pathname === '/settings'}
        />
      </NavPanel>
      <Breadcrumbs
        linkComponent={Link}
        items={[
          {name: 'Home', url: '/'},
          {name: 'Dashboard', url: '/dashboard'},
        ]}
      />
    </Header>
  );
};
```

### Inline Typography Links (`Text` vs. `A`)

Next.js `<Link>` renders its own `<a>` element. Inside a Koval [`<Text>`](/docs/typography/text) container, place `<Link>` directly — `<Text>` automatically styles descendant `<a>` elements with Koval's link color, underline border, and hover transition:

```tsx
import Link from 'next/link';
import {Text} from 'koval-ui';

export const ArticleIntro = () => (
  <Text>
    <p>
      Read the <Link href="/docs/quickstart">quickstart guide</Link> to configure your
      theme.
    </p>
  </Text>
);
```

:::warning[Avoid nesting `<A>` inside Next.js `<Link>`]

Both Koval's `<A>` component and Next.js `<Link>` render an HTML `<a>` tag. Nesting `<Link href="..."><A>...</A></Link>` produces invalid `<a><a>...</a></a>` markup and triggers a React hydration error. Outside `<Text>`, style `<Link>` directly with Koval CSS variables (`color: var(--kg-color-action)` and `border-bottom: var(--kg-border-width-100) solid var(--kg-color-action)`).

:::

### Programmatic Navigation in Buttons and Actions

`Button` and [Actions API](/docs/floating/actions) items (`Dialog`, `Toast`, `MenuActions`) render `<button>` elements. Trigger client-side navigation inside `onClick` with `useRouter` from `next/navigation`:

```tsx
'use client';

import {useRouter} from 'next/navigation';
import {Button} from 'koval-ui';

export const UpgradeButton = () => {
  const router = useRouter();

  return <Button onClick={() => router.push('/billing')}>Manage billing</Button>;
};
```

## Server Actions (`FormData`)

Every Koval input serializes its value through the native DOM `name` attribute, so you can place Koval inputs and `<Button type="submit">` inside a standard `<form action={...}>` element to work with `useActionState` and Next.js Server Actions:

```tsx title="app/newsletter/SubscribeForm.tsx"
'use client';

import {useActionState} from 'react';
import {Button, FormField, InputText} from 'koval-ui';
import {subscribeAction} from './actions';

export const SubscribeForm = () => {
  const [state, formAction, isPending] = useActionState(subscribeAction, {error: ''});

  return (
    <form action={formAction}>
      <FormField label="Email address" hint={state.error || 'Weekly release notes.'}>
        <InputText
          name="email"
          type="email"
          required
          disabled={isPending}
          validation={state.error ? 'error' : 'pristine'}
          errorMessage={state.error || undefined}
          placeholder="you@example.com"
        />
      </FormField>
      <Button type="submit" disabled={isPending}>
        {isPending ? 'Subscribing...' : 'Subscribe'}
      </Button>
    </form>
  );
};
```

:::note

Koval's [`<Form>`](/docs/inputs/form) component calls `event.preventDefault()` to pass a parsed `formState` dictionary to `onSubmit(event, formState)`. Use a native `<form action={...}>` when binding a React `action` prop directly, or call your Server Action inside Koval `<Form onSubmit={(_event, formState) => ...}>`.

:::

## Locale & Timezone Hydration

[Locale-aware formatting](/docs/category/locale-aware-formatting) components (`DateTime`, `NumberDecimal`, `NumberCurrency`, `NumberPercent`, `NumberUnit`, `NameRegion`, `NameCurrency`, `NameLanguage`, `NameTime`) render with `'en-US'` during SSR when `locale` is omitted and sync to `navigator.language` after mount.

When the active locale is known on the server (for example, from route params), pass explicit `locale` — and `timeZone` on `DateTime` — so the initial server HTML matches the client immediately:

```tsx
import {DateTime, NumberCurrency} from 'koval-ui';

export const OrderSummary = ({locale}: {locale: string}) => (
  <>
    <DateTime
      value="2027-01-02T12:00:00.000Z"
      locale={locale}
      timeZone="UTC"
      year="numeric"
      month="short"
      day="numeric"
    />
    <NumberCurrency value={149.99} currency="EUR" locale={locale} />
  </>
);
```
