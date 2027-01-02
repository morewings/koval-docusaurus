---
sidebar_position: 1
title: ⚙️ Library API
description: Use Koval UI's shared Library API (className, ref, data-*, id, role, aria-*, and polymorphic props) to connect third-party tools.
---

# ⚙️ Library API

Every public component in `koval-ui` implements a shared [Component API](/docs/component-api) contract (`LibraryProps & DataAttributes` combined with `forwardRef`). Because Koval UI wraps native HTML elements without runtime style injection or proprietary DOM wrappers, third-party tools interact directly with standard DOM nodes.

## Integration Props Overview

- **`className` forwarding** — Custom classes are merged with Koval UI's internal CSS Module classes. Because Koval UI wraps all component styles inside `@layer koval-components`, any unlayered class you pass (CSS Modules, global CSS, [styled-components](/docs/integrations/styled-components), Emotion, or layered [Tailwind CSS](/docs/integrations/tailwind-css) utilities) overrides Koval defaults without `!important`.
- **`ref` forwarding** — Components use `forwardRef` to expose their underlying native HTML element (`HTMLButtonElement`, `HTMLInputElement`, `HTMLDialogElement`, `HTMLVideoElement`, etc.) to both `useRef` objects and callback refs. Use refs to integrate focus management, `IntersectionObserver` / `ResizeObserver`, animation libraries (Motion, GSAP), or form `register()` callbacks.
- **`data-*` attributes** — Any `data-${string}` attribute (with a `string` value) is forwarded to the rendered DOM node for E2E test selectors (`data-testid`, `data-cy`), analytics hooks (`data-track`), or CSS attribute selectors.
- **`id`, `role`, and `aria-*` attributes** — Full WAI-ARIA attributes pass straight through to the HTML element so you can wire Koval components to external widgets (`aria-controls`, `aria-describedby`, `aria-labelledby`, `aria-live`).
- **Polymorphic props (`as` and `linkComponent`)** — Layout containers ([`Grid`, `Row`, `Col`](/docs/layout/grid)) accept `as` to render semantic HTML landmarks (`main`, `section`, `article`, `nav`), while `NavLink` (`as`) and `Breadcrumbs` (`linkComponent`) accept framework router link components (see [Next.js](/docs/integrations/nextjs#nextjs-link-component) and [Client-Side Routers](/docs/integrations/routers)).

## Example

```tsx
import {useEffect, useRef} from 'react';
import {Button, Grid, InputText} from 'koval-ui';

export const SearchSection = () => {
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    // Imperative access to the native HTMLInputElement
    inputRef.current?.focus();
  }, []);

  return (
    <Grid as="section" aria-labelledby="search-heading" data-testid="search-section">
      <InputText
        ref={inputRef}
        id="global-search"
        name="q"
        type="search"
        placeholder="Search documentation..."
        aria-label="Search documentation"
        data-track="global-search-input"
        className="search-input-wrapper"
      />
      <Button type="submit" data-testid="search-submit">
        Search
      </Button>
    </Grid>
  );
};
```

## Single-Element vs. Composite Components

Understanding which DOM node receives each prop avoids surprises when attaching styles or refs:

| Component Kind                                                               | `className` Target      | `ref`, `id`, `data-*`, `aria-*` Target                   |
| ---------------------------------------------------------------------------- | ----------------------- | -------------------------------------------------------- |
| **Single-element** (`Button`, `Card`, `P`, `H1`–`H6`, `A`, `Grid`, `Dialog`) | Root HTML element       | Same root HTML element                                   |
| **Composite inputs** (`InputText`, `InputPassword`, `InputNumber`, etc.)     | Outer wrapper `<div>`   | Inner interactive `<input>` / `<select>` / `<textarea>`  |
| **Composite media & widgets** (`Audio`, `DataTable`, `Carousel`)             | Outer wrapper container | Underlying media/table element (`<audio>`, `<table>`, …) |
