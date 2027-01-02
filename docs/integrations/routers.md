---
sidebar_position: 5
title: 🧩 Client-Side Routers
description: Connect Koval UI NavLink, Breadcrumbs, Text, and action buttons with React Router, Remix, and TanStack Router.
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# 🧩 Client-Side Routers

`NavLink` (`as`) and `Breadcrumbs` (`linkComponent`) delegate link rendering by passing `href`, `className`, `title`, and `children` to your custom component.

:::info[Using Next.js?]

Next.js `next/link` accepts `href` directly (`<NavLink as={Link} ... />` and `<Breadcrumbs linkComponent={Link} ... />`). See the dedicated [Next.js integration guide](/docs/integrations/nextjs#nextjs-link-component).

:::

## Link Adapter for `to`-Based Routers

Routers such as **React Router** (v6 / v7 / Remix) and **TanStack Router** expect a `to` prop instead of `href`. Create a small `forwardRef` adapter once and reuse it across `NavLink` and `Breadcrumbs`:

<Tabs groupId="client-router">
<TabItem value="react-router" label="React Router / Remix">

```tsx title="src/components/RouterLinkAdapter.tsx"
import {forwardRef, type AnchorHTMLAttributes} from 'react';
import {Link as RouterLink} from 'react-router';

export const RouterLinkAdapter = forwardRef<
  HTMLAnchorElement,
  AnchorHTMLAttributes<HTMLAnchorElement> & {href: string}
>(({href, ...props}, ref) => <RouterLink ref={ref} to={href} {...props} />);

RouterLinkAdapter.displayName = 'RouterLinkAdapter';
```

</TabItem>
<TabItem value="tanstack-router" label="TanStack Router">

```tsx title="src/components/RouterLinkAdapter.tsx"
import {forwardRef, type AnchorHTMLAttributes} from 'react';
import {Link as TanStackLink} from '@tanstack/react-router';

export const RouterLinkAdapter = forwardRef<
  HTMLAnchorElement,
  AnchorHTMLAttributes<HTMLAnchorElement> & {href: string}
>(({href, ...props}, ref) => <TanStackLink ref={ref} to={href} {...props} />);

RouterLinkAdapter.displayName = 'RouterLinkAdapter';
```

</TabItem>
</Tabs>

## Using the Adapter with `NavLink` and `Breadcrumbs`

```tsx title="src/components/Navigation.tsx"
import {useLocation} from 'react-router';
import {Breadcrumbs, NavLink, NavPanel} from 'koval-ui';
import {RouterLinkAdapter} from './RouterLinkAdapter';

export const Navigation = () => {
  const {pathname} = useLocation();

  return (
    <>
      <NavPanel name="Portal">
        <NavLink
          as={RouterLinkAdapter}
          href="/projects"
          title="Projects"
          isCurrent={pathname.startsWith('/projects')}
        />
        <NavLink
          as={RouterLinkAdapter}
          href="/members"
          title="Members"
          isCurrent={pathname.startsWith('/members')}
        />
      </NavPanel>
      <Breadcrumbs
        linkComponent={RouterLinkAdapter}
        items={[
          {name: 'Home', url: '/'},
          {name: 'Projects', url: '/projects'},
        ]}
      />
    </>
  );
};
```

## Inline Prose Links & Programmatic Actions

- **Inside [`<Text>`](/docs/typography/text)** — Render your router's `<Link to="/about">About</Link>` directly inside `<Text>`. Because `<Link>` outputs a native `<a>` element, `<Text>` styles it automatically without extra wrappers. Avoid nesting Koval's `<A>` inside `<Link>` to prevent invalid `<a><a>` markup.
- **Buttons & floating `actions`** — Call your router's imperative navigation hook (`useNavigate()` in React Router or TanStack Router) inside `Button` or [Actions API](/docs/floating/actions) `onClick` handlers.
