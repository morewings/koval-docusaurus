# Picture component

The `Picture` component is a flexible wrapper around the native `HTMLPictureElement`. While an image is loading, it displays an animated skeleton placeholder that reserves the image's dimensions and prevents Cumulative Layout Shift (CLS). If loading fails, it keeps the static placeholder background with a `2px` error border without changing the component's overall dimensions. For performance, `Picture` defaults to `lazy` loading and supports art direction, resolution switching, and format switching through its `sources` prop.

:::info

See the interactive `Picture` playground and stories in [Storybook](https://morewings.github.io/koval-ui/?path=/docs/embeds-iframe-picture--docs).

:::

## Props

`Picture` also accepts standard [Component API](/docs/component-api) props (`className`, `id`, `role`, `data-*`, `aria-*`) and forwards `ref` to the underlying `HTMLPictureElement`.

### `src`

type: `string` required

Provide the default/fallback image URL rendered on the inner `<img>` element. When unconditioned, untyped `density` entries in `sources` only provide high-DPI variants (such as `'2x'` or `'3x'`) without an explicit `'1x'` candidate, `src` is automatically included as the `'1x'` candidate.

See [MDN docs](https://developer.mozilla.org/en-US/docs/Web/API/HTMLImageElement/src)

### `width`

type: `number`

Set default image width in pixels.

See [MDN docs](https://developer.mozilla.org/en-US/docs/Web/API/HTMLImageElement/width)

### `height`

type: `number`

Set default image height in pixels.

See [MDN docs](https://developer.mozilla.org/en-US/docs/Web/API/HTMLImageElement/height)

### `alt`

type: `string`

Provide alternate text for assistive technologies or when the image cannot be displayed.

See [MDN docs](https://developer.mozilla.org/en-US/docs/Web/API/HTMLImageElement/alt)

### `sources`

type: `PictureSource[]`

Provide an array of alternative source configurations for art direction, resolution switching, or MIME format switching. See [Source configuration](#source-configuration) and [Sources API](/docs/embeds/sources-api).

### `loading`

type: `'eager' | 'lazy'` (default: `'lazy'`)

Set image loading behavior.

See [MDN docs](https://developer.mozilla.org/en-US/docs/Web/API/HTMLImageElement/loading)

## Source configuration

Each item in `sources` (`PictureSource`) describes an image candidate. `PictureSource` extends the shared `MediaSource` type (`src`, `type`, `mediaCondition`) from the [Sources API](/docs/embeds/sources-api) (also used by [`Audio`](/docs/embeds/audio#provide-a-source) and [`Video`](/docs/embeds/video#provide-a-source)) and adds image-specific descriptors. `Picture` automatically compiles compatible entries into valid HTML `<source>` elements:

```ts
// import type {
//   PictureProps,
//   PictureSource,
//   MediaSource,
//   IntrinsicWidth,
//   DensityDescriptor,
// } from 'koval-ui';

type MediaSource = {
  src: string;
  type?: string;
  mediaCondition?: string;
};

type IntrinsicWidth = `${number}w`;
type DensityDescriptor = `${number}x`;

type PictureSource = MediaSource & {
  width?: number;
  height?: number;
} & (
    | {
        intrinsicWidth: IntrinsicWidth;
        slotWidth?: string;
        density?: never;
      }
    | {
        intrinsicWidth?: never;
        slotWidth?: never;
        density?: DensityDescriptor;
      }
  );
```

- **`src`** (`string`, required): Source image URL.
- **`type`** (`string`): Image MIME type (for example `'image/avif'` or `'image/webp'`), mapped to `<source type>`. See [MDN docs](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/source#type).
- **`mediaCondition`** (`string`): CSS media query (for example `'(max-width: 767px)'` or `'(orientation: portrait)'`), mapped to `<source media>`. See [MDN docs](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/source#media).
- **`width` / `height`** (`number`): Intrinsic display width and height in pixels for the `<source>` branch, allowing the browser to reserve the right aspect ratio per breakpoint.
- **`intrinsicWidth`** (`` `${number}w` ``): Width descriptor of the source file (for example `'480w'`, `'1200w'`). Mutually exclusive with `density`.
- **`slotWidth`** (`string`): Layout slot width (or comma-separated `sizes` list, such as `'(max-width: 767px) 100vw, 50vw'`) used by the browser to select among `intrinsicWidth` candidates. Only valid when `intrinsicWidth` is set; mapped to `<source sizes>`. See [MDN docs](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/source#sizes).
- **`density`** (`` `${number}x` ``, default `'1x'`): Pixel density descriptor (for example `'1x'`, `'2x'`, `'3x'`). Mutually exclusive with `intrinsicWidth` and `slotWidth`.

### How `src` and `sources` interoperate

Unlike `Audio` and `Video`, where `src` and `sources` are mutually exclusive, `Picture` always requires `src`: it is the inner `<img>` fallback, and `sources` adds candidates on top of it.

1. **Candidate grouping**: Entries in `sources` that share the same `type`, `mediaCondition`, and descriptor mode (`intrinsicWidth` vs `density`) are merged into a single `<source>` element with a combined `srcset` and deduplicated `sizes` attribute.
2. **Automatic `1x` baseline**: If unconditioned, untyped `density` sources only define `'2x'` / `'3x'` upgrades, `Picture` prepends `${src} 1x` to that `<source>` so `1x` screens still load `src`.
3. **Fallback ordering**: Specific `<source>` elements (those with `mediaCondition` or `type`) always render before unconditioned, untyped catch-all `<source>` elements so they are never shadowed.

## Single source

For basic usage, pass `src`, `alt`, `width`, and `height`. `Picture` enables `lazy` loading and renders a dimension-matched skeleton placeholder while the image downloads.

```jsx live
//import {Picture} from 'koval-ui';

function Example(props) {
  return (
    <Picture
      // loading="lazy" is set by default
      width={666}
      height={333}
      src="https://picsum.photos/id/1015/666/333"
      alt="Mountain river landscape"
    />
  );
}
```

## Multiple sources

### Art direction (`mediaCondition`)

Use `mediaCondition` (along with optional per-source `width` and `height`) to serve different crops or aspect ratios across viewport breakpoints, falling back to `src` when no media query matches.

```jsx live
//import {Picture} from 'koval-ui';

function Example(props) {
  return (
    <Picture
      src="https://picsum.photos/id/1015/800/360"
      width={800}
      height={360}
      alt="Responsive art-directed image"
      sources={[
        {
          src: 'https://picsum.photos/id/1025/320/420',
          mediaCondition: '(max-width: 767px)',
          width: 320,
          height: 420,
        },
        {
          src: 'https://picsum.photos/id/1043/640/380',
          mediaCondition: '(max-width: 1199px)',
          width: 640,
          height: 380,
        },
      ]}
    />
  );
}
```

### Resolution switching (`intrinsicWidth` & `slotWidth`)

Provide multiple `intrinsicWidth` candidates alongside `slotWidth` so `Picture` compiles them into a single `<source srcset="..." sizes="...">` and the browser downloads the optimal resolution for the rendered slot size and screen DPI.

```jsx live
//import {Picture} from 'koval-ui';

function Example(props) {
  const slotWidth = '(max-width: 767px) 100vw, (max-width: 1199px) 50vw, 640px';

  return (
    <Picture
      src="https://picsum.photos/id/1018/640/400"
      alt="Resolution-switched landscape"
      sources={[
        {
          src: 'https://picsum.photos/id/1018/320/200',
          intrinsicWidth: '320w',
          slotWidth,
        },
        {
          src: 'https://picsum.photos/id/1018/640/400',
          intrinsicWidth: '640w',
          slotWidth,
        },
        {
          src: 'https://picsum.photos/id/1018/1280/800',
          intrinsicWidth: '1280w',
          slotWidth,
        },
      ]}
    />
  );
}
```

### Combining art direction and slot width

Combine `mediaCondition`, `intrinsicWidth`, and `slotWidth` to switch image crops across breakpoints while still offering multiple resolution candidates for each branch.

```jsx live
//import {Picture} from 'koval-ui';

function Example(props) {
  return (
    <Picture
      src="https://picsum.photos/id/1015/800/400"
      width={800}
      height={400}
      alt="Art direction with slot width resolution switching"
      sources={[
        {
          src: 'https://picsum.photos/id/1025/300/420',
          mediaCondition: '(max-width: 767px)',
          intrinsicWidth: '300w',
          slotWidth: '100vw',
          width: 300,
          height: 420,
        },
        {
          src: 'https://picsum.photos/id/1025/600/840',
          mediaCondition: '(max-width: 767px)',
          intrinsicWidth: '600w',
          slotWidth: '100vw',
        },
        {
          src: 'https://picsum.photos/id/1015/800/400',
          mediaCondition: '(min-width: 768px)',
          intrinsicWidth: '800w',
          slotWidth: '(max-width: 1199px) 80vw, 800px',
          width: 800,
          height: 400,
        },
        {
          src: 'https://picsum.photos/id/1015/1600/800',
          mediaCondition: '(min-width: 768px)',
          intrinsicWidth: '1600w',
          slotWidth: '(max-width: 1199px) 80vw, 800px',
        },
      ]}
    />
  );
}
```

### Pixel density & format switching (`density` & `type`)

Use `type` and `density` to serve modern formats (such as WebP or AVIF) and high-DPI (`2x`, `3x`) assets while keeping `src` as the `1x` fallback.

```jsx live
//import {Picture} from 'koval-ui';

function Example(props) {
  return (
    <Picture
      src="https://picsum.photos/id/1069/320/200.jpg"
      width={320}
      height={200}
      alt="High-DPI and WebP format switching"
      sources={[
        {
          src: 'https://picsum.photos/id/1069/320/200.webp',
          type: 'image/webp',
          density: '1x',
        },
        {
          src: 'https://picsum.photos/id/1069/640/400.webp',
          type: 'image/webp',
          density: '2x',
        },
        {
          src: 'https://picsum.photos/id/1069/640/400.jpg',
          density: '2x',
        },
      ]}
    />
  );
}
```

## Loading & error states

While an image is downloading, `Picture` renders an animated skeleton matching `width` and `height`. If the image fails to load, the shimmer stops and the placeholder background remains visible with a `2px` error border (`box-sizing: border-box`) so surrounding layout dimensions do not shift.

```jsx live
//import {Picture} from 'koval-ui';

function Example(props) {
  return (
    <Picture
      src="data:image/png;base64,invalid"
      width={400}
      height={240}
      loading="eager"
      alt="Failed image example"
    />
  );
}
```

## Types

```ts
import type {
  PictureProps,
  PictureSource,
  MediaSource,
  IntrinsicWidth,
  DensityDescriptor,
} from 'koval-ui';
```
