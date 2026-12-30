# Iframe embed

Koval UI provides a utility component `Iframe` which adds improvements on top of `HTMLIFrameElement`.

## Features

- **Responsive**. `Iframe` respects its parent element's size and collapses if needed while keeping its aspect ratio. Provide `width` and `height` props to define the dimensions of the `HTMLIFrameElement`.
- **Loading placeholder**. A skeleton is shown until the embedded document fires `load`, and resets whenever `src` or `srcDoc` changes.
- **Flexible permissions config**. Use `sandboxConfig` and `permissionsConfig` objects for cleaner configuration than raw `sandbox` and `allow` HTML attributes. See below.

## Demo

```jsx live
//import {Iframe} from 'koval-ui';

function Example(props) {
  const permissionsConfig = {
    accelerometer: true,
    autoplay: true,
    'clipboard-write': true,
    'encrypted-media': true,
    gyroscope: true,
    'picture-in-picture': true,
    'web-share': true,
  };
  const sandboxConfig = {
    'allow-downloads': true,
    'allow-downloads-without-user-activation': true,
    'allow-forms': true,
    'allow-modals': true,
    'allow-orientation-lock': true,
    'allow-pointer-lock': true,
    'allow-popups': true,
    'allow-popups-to-escape-sandbox': true,
    'allow-presentation': true,
    'allow-same-origin': true,
    'allow-scripts': true,
    'allow-storage-access-by-user-activation': true,
    'allow-top-navigation': true,
    'allow-top-navigation-by-user-activation': true,
    'allow-top-navigation-to-custom-protocols': true,
  };
  return (
    <Iframe
      src="https://www.youtube.com/embed/dQw4w9WgXcQ?si=dFPV1emazW5GQntR"
      width={560}
      height={315}
      referrerPolicy="strict-origin-when-cross-origin"
      allowFullScreen={true}
      name="rickroll"
      title="YouTube video player"
      sandboxConfig={sandboxConfig}
      permissionsConfig={permissionsConfig}
    />
  );
}
```

:::info

See the `Iframe` playground and full props description on the [Storybook page](https://morewings.github.io/koval-ui/?path=/docs/embeds-iframe-iframe--docs).

:::

## Provide a source

An `<iframe>` loads a single document, so `Iframe` does not accept a `sources` array (see [Sources API](/docs/embeds/sources-api)). Use one of:

- `src` – URL of the page to embed.
- `srcDoc` – inline HTML to render. When both are set, browsers render `srcDoc`.

```jsx live
//import {Iframe} from 'koval-ui';

function Example(props) {
  return (
    <Iframe
      srcDoc="<p style='font-family: sans-serif'>Hello from srcDoc</p>"
      width={320}
      height={180}
      title="Inline document"
    />
  );
}
```

## Props

`Iframe` also accepts standard [Component API](/docs/component-api) props (`className`, `id`, `role`, `data-*`, `aria-*`), which are applied to the `<iframe>` element. `ref` is forwarded to the underlying `HTMLIFrameElement`.

### `src`

type: `string`

Provide the URL of the embedded page.

See [MDN docs](https://developer.mozilla.org/en-US/docs/Web/API/HTMLIFrameElement/src)

### `srcDoc`

type: `string`

Provide inline HTML for the iframe.

See [MDN docs](https://developer.mozilla.org/en-US/docs/Web/API/HTMLIFrameElement/srcdoc)

### `width`

type: `number` required

Set the width of the iframe in pixels. Used together with `height` to keep the aspect ratio when the container is narrower.

### `height`

type: `number` required

Set the height of the iframe in pixels.

### `title`

type: `string`

Provide an accessible title for the embedded content.

### `name`

type: `string`

Provide a unique name for the iframe, usable as a link or form `target`.

See [MDN docs](https://developer.mozilla.org/en-US/docs/Web/API/HTMLIFrameElement/name)

### `loading`

type: `'eager' | 'lazy'`

Set iframe loading behavior.

See [MDN docs](https://developer.mozilla.org/en-US/docs/Web/API/HTMLIFrameElement/loading)

### `referrerPolicy`

type: `HTMLAttributeReferrerPolicy`

Define which referrer is sent when fetching the resource.

See [MDN docs](https://developer.mozilla.org/en-US/docs/Web/API/HTMLIFrameElement/referrerPolicy)

### `allowFullScreen`

type: `boolean`

Allow the iframe's contents to call `requestFullscreen()`.

See [MDN docs](https://developer.mozilla.org/en-US/docs/Web/API/HTMLIFrameElement/allowFullscreen)

### `sandboxConfig`

type: `SandboxConfig`

Provide sandbox restrictions as a config object. See [`sandbox` permissions](#sandbox-permissions).

### `permissionsConfig`

type: `PermissionsConfig`

Provide the permissions policy as a config object. See [`allow` permissions](#allow-permissions).

### `onLoad`

type: `(event: SyntheticEvent<HTMLIFrameElement>) => void`

Callback invoked when the embedded document has loaded.

### `children`

type: `ReactNode`

Optional fallback content rendered inside the `<iframe>` element.

## `sandbox` permissions

`sandboxConfig` manages [iframe sandbox permissions](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/iframe#sandbox). Instead of a flat space-separated string, Koval uses a typed config object.

### Basic Permissions

#### Downloads

- `'allow-downloads'`: Enables downloading files via `a` or `area` elements with the `download` attribute, including programmatic downloads initiated without user interaction.
- `'allow-downloads-without-user-activation'`: Allows downloads to occur without requiring any user gesture (click, tap, etc.).

#### Forms

- `'allow-forms'`: Permits form submissions and validation processes to function normally. Without this, forms will appear but not submit data or trigger validations.

#### Modals

- `'allow-modals'`: Enables the use of modal dialogs via `alert()`, `confirm()`, `print()`, and `prompt()`. Also allows receiving `BeforeUnloadEvent` events.

### Navigation Control

- `'allow-orientation-lock'`: Grants permission to lock screen orientation (portrait/landscape).
- `'allow-pointer-lock'`: Enables the Pointer Lock API for more immersive experiences.
- `'allow-popups'`: Allows opening pop-up windows via `window.open()`, `target="_blank"`, etc. Without this, popup attempts will silently fail.
- `'allow-popups-to-escape-sandbox'`: Permits pop-ups to open outside the sandbox restrictions, useful for third-party content like ads linking to external sites.

### Security Features

- `'allow-same-origin'`: If omitted, the resource is treated as cross-origin by default (more secure). Including this allows access to same-domain resources.
- `'allow-scripts'`: Enables JavaScript execution within the iframe (required for interactive content). Without this, scripts will be blocked.
- `'allow-storage-access-by-user-activation'`: Allows requesting access to unpartitioned cookies via the Storage Access API after user interaction.

### Advanced Options

- `'allow-presentation'`: Grants control over whether the iframe can initiate presentation sessions (like slideshows).
- `'allow-top-navigation'`: Permits navigating the top-level browsing context (the main browser tab/window). Use with caution as this weakens security.
- `'allow-top-navigation-by-user-activation'`: Allows navigation to the top level only when initiated by a user action (more secure than full `allow-top-navigation`).
- `'allow-top-navigation-to-custom-protocols'`: Enables navigating to non-HTTP protocols registered with the browser.

## `allow` permissions

`permissionsConfig` manages the [permissions policy of the iframe](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Permissions_Policy) using a config object.

It replaces the default `allow` attribute, which expects a flat string where keywords are wrapped in single quotes, URLs are unquoted, and directives are separated by semicolons.

### HTML attribute

```html
<iframe
  allow="geolocation 'self' https://a.example.com https://b.example.com; accelerometer *"></iframe>
```

### Koval config

Koval UI makes this config more JSX-friendly and easier to read.

Each [permission](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Permissions-Policy) is a config property with its own name. Developers can provide one or many values for each property.

:::info

See the `Iframe` playground with all supported permissions [in Storybook](https://morewings.github.io/koval-ui/?path=/story/embeds-iframe-iframe--with-full-permissions).

:::

```typescript
type Permission = `https://${string}` | 'self' | '*' | 'src' | 'none' | boolean;

export type PermissionsConfig = {
  /**
   * Controls whether the iframe is allowed
   * to gather information about the acceleration of the device through the Accelerometer interface.
   * @see https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Permissions-Policy/accelerometer
   */
  accelerometer?: Permission | Permission[];
  //...
};
```

You can also pass a boolean value: `true` serializes to `'src'` (allowing the iframe's own origin, equivalent to `<iframe allow="accelerometer" />`), while `false` omits the directive.

```tsx
<Iframe
  src="https://example.com"
  width={560}
  height={315}
  permissionsConfig={{accelerometer: true}}
/>
```

## Types

```ts
import type {IframeProps, PermissionsConfig, SandboxConfig} from 'koval-ui';
```
