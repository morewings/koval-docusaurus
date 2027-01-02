---
sidebar_position: 5
title: 🧩 styled-components & CSS Modules
description: Style and extend Koval UI components with styled-components, Emotion, or CSS Modules using CSS layers and --kg-* variables.
---

# 🧩 styled-components & CSS Modules

Because every Koval UI component forwards `className` and scopes its built-in styles inside `@layer koval-components`, unlayered styles from **styled-components**, **@emotion/styled**, and **CSS Modules** automatically win the cascade without `&&` specificity hacks or `!important`.

## styled-components & Emotion

Wrap any Koval UI component with `styled(Component)` and reference Koval's live [`--kg-*` CSS variables](/docs/theme/css#css-variables) so both extended Koval components and custom styled elements react automatically to `<Provider theme={...}>` changes:

```tsx
import {styled} from 'styled-components';
import {Button, Card, H3, P} from 'koval-ui';

const FeatureCard = styled(Card)`
  border: var(--kg-border-width-200) solid var(--kg-color-do);
  border-radius: var(--kg-border-radius-400);
  padding: calc(var(--kg-size-unit) * 4);
  box-shadow: var(--kg-shadow-100);
`;

const AccentButton = styled(Button)`
  background-color: var(--kg-color-fa);
  color: var(--kg-background-000);

  &:hover {
    background-color: var(--kg-color-sol);
  }
`;

const Badge = styled.span`
  display: inline-block;
  font-size: var(--kg-font-size-small);
  font-weight: var(--kg-font-weight-bolder);
  background-color: var(--kg-color-mi);
  color: var(--kg-color-re);
  border-radius: var(--kg-border-radius-200);
  padding: calc(var(--kg-size-unit) * 0.5) calc(var(--kg-size-unit) * 1.5);
`;

export const PlanFeature = () => (
  <FeatureCard>
    <Badge>New</Badge>
    <H3>Custom Styling</H3>
    <P>Powered by CSS layers and Koval global theme tokens.</P>
    <AccentButton>Explore</AccentButton>
  </FeatureCard>
);
```

:::tip[Best practices with CSS-in-JS]

- `styled(Component)` works best on layout, typography, card, and button primitives. On complex multi-element widgets such as `DataTable`, `Carousel`, or composite inputs, `className` targets only the outer wrapper container (see [Library API](/docs/integrations/library-api#single-element-vs-composite-components)).
- When combining `styled-components` with [Next.js App Router](/docs/integrations/nextjs), wrap Koval's `<Provider>` inside your `StyledComponentsRegistry` (`useServerInsertedHTML`) so server-extracted styles cover all rendered components.

:::

## CSS Modules

Standard `*.module.css` files in Vite, Next.js, or Webpack compile to unlayered scoped rules. Passing a CSS Module class via `className` overrides `@layer koval-components` cleanly while preserving full access to `--kg-*` design tokens:

```css title="HeroBanner.module.css"
.banner {
  background-color: var(--kg-color-mi);
  border-radius: var(--kg-border-radius-400);
  display: flex;
  flex-direction: column;
  gap: calc(var(--kg-size-unit) * 2);
  padding: calc(var(--kg-size-unit) * 5);
}
```

```tsx title="HeroBanner.tsx"
import {Card, H2, P} from 'koval-ui';
import styles from './HeroBanner.module.css';

export const HeroBanner = () => (
  <Card className={styles.banner}>
    <H2>Welcome back</H2>
    <P>Scoped CSS Modules work seamlessly with Koval CSS layers and variables.</P>
  </Card>
);
```

See [Use Koval Theme inside CSS](/docs/theme/css) for custom `@layer` orchestration and available `--kg-*` sizing and border-radius tokens.
