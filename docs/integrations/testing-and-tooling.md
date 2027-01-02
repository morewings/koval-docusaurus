---
sidebar_position: 7
title: 🧩 Testing & Ecosystem
description: Test Koval UI components in Vitest, React Testing Library, and Playwright, and connect form libraries, SVG icon packs, Markdown/CMS HTML, and AI coding tools.
---

# 🧩 Testing & Ecosystem

## Component & E2E Testing

Koval UI components rely on `<Provider>` for `--kg-*` theme variables and floating UI contexts (`Dialog`, `Drawer`, `Toast`, `Notification`). Wrap components under test in a shared `Provider` helper inside **Vitest Browser Mode**, **React Testing Library**, or **Playwright Component Testing**:

```tsx title="src/test/renderWithKoval.tsx"
import type {ReactElement, ReactNode} from 'react';
import {render, type RenderOptions} from '@testing-library/react';
import {Provider, themePodil} from 'koval-ui';
import 'koval-ui/dist/index.css';

const KovalWrapper = ({children}: {children: ReactNode}) => (
  <Provider theme={themePodil}>{children}</Provider>
);

export const renderWithKoval = (
  ui: ReactElement,
  options?: Omit<RenderOptions, 'wrapper'>
) => render(ui, {wrapper: KovalWrapper, ...options});
```

### Testing Tips

- **Prefer semantic queries, fall back to `data-testid`** — Koval components render native HTML elements (`<button>`, `<input>`, `<select>`, `<dialog>`, `<table>`), so `getByRole` and `getByLabelText` work out of the box. For extra hooks, pass `data-testid` via the [Library API](/docs/integrations/library-api).
- **Browser-mode testing for native APIs** — Components such as `Dialog` (native `<dialog>` `showModal()`), `Select` (Customizable Select), `DataTable` (`ResizeObserver` virtualization), and `InputText` (`ValidityState` constraint validation) exercise real browser APIs and test most accurately in real Chromium environments such as Vitest Browser Mode (`@vitest/browser-playwright`) or Playwright.

## Form Libraries

Koval inputs wrap native `<input>`, `<select>`, and `<textarea>` elements with `name`, `value` / `defaultValue`, `onChange`, `onBlur`, `ref` forwarding, and a `validation` state prop (`'pristine' | 'valid' | 'error' | 'inProgress'`):

- **[React Hook Form integration](/docs/inputs/react-hook-form)** — Spread `{...register('field', rules)}` directly onto Koval inputs and map `getFieldState()` to `validation`.
- **[Formik integration](/docs/inputs/formik)** — Connect `formik.values`, `formik.handleChange`, and `formik.handleBlur` with Yup or Zod schemas and `FormField` hints.
- **[Built-in sync & async validation](/docs/inputs/input-validation)** — Use native HTML constraints (`required`, `pattern`, `minLength`, `maxLength`) or async validator callbacks with zero form dependencies.
- **[Next.js & React Server Actions](/docs/integrations/nextjs#server-actions-formdata)** — Submit Koval inputs directly via native `<form action={...}>` and `FormData`.

## Icons, Rich Content & AI Tooling

- **External SVG Icon Libraries** — `icon`, `prefix`, and `suffix` props across `Button`, inputs, `NavLink`, `Breadcrumbs`, and floating `actions` accept any React component matching `SVGProps<SVGSVGElement>` that uses `currentColor` (`@phosphor-icons/react`, `lucide-react`, `react-icons`, `@heroicons/react`). See [Icons API](/docs/icons).
- **CMS, Markdown & MDX HTML** — Wrap rendered Markdown, MDX, or sanitized CMS HTML in [`<Text>`](/docs/typography/text) to apply Koval theme typography to raw `<h1>`–`<h6>`, `<p>`, `<a>`, `<ul>`, `<ol>`, `<blockquote>`, `<code>`, `<pre>`, and `<table>` elements without custom tag mappers.
- **AI Coding Assistants (MCP)** — Point your AI IDE or CLI to `https://koval.support/mcp` so it can search and fetch up-to-date Koval UI component and integration docs on demand. See [MCP Server](/docs/mcp).
