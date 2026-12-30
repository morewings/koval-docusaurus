---
sidebar_position: 1
---

# ⚙️ Sources API

Media components in Koval UI (`Picture`, `Video`, `Audio`) share one way to describe what to load: a single `src` URL, or a `sources` array of source objects. They map directly to native HTML `src` and `<source>` elements, so the browser decides which file to download.

`Iframe` follows the same idea with `src` (or `srcDoc`) only, because an `<iframe>` loads a single document.

## Overview

| Component                         | `src`                      | `sources`                 | Source item type |
| --------------------------------- | -------------------------- | ------------------------- | ---------------- |
| [`Picture`](/docs/embeds/picture) | required, fallback image   | optional, adds candidates | `PictureSource`  |
| [`Video`](/docs/embeds/video)     | one of `src` / `sources`   | one of `src` / `sources`  | `MediaSource`    |
| [`Audio`](/docs/embeds/audio)     | one of `src` / `sources`   | one of `src` / `sources`  | `MediaSource`    |
| [`Iframe`](/docs/embeds/iframe)   | page URL (or use `srcDoc`) | not supported             | —                |

## `MediaSource`

`MediaSource` is the base source object used by `Video` and `Audio`, and extended by `PictureSource`. Each entry maps to a native HTML `<source>` element.

```ts
// import type {MediaSource} from 'koval-ui';

type MediaSource = {
  /** Resource URL, mapped to `<source src>` */
  src: string;
  /** MIME type, optionally with codecs, mapped to `<source type>` */
  type?: string;
  /** CSS media query, mapped to `<source media>` */
  mediaCondition?: string;
};
```

- **`src`** (`string`, required): URL of the file.
- **`type`** (`string`): MIME type such as `'video/webm'`, `'audio/ogg; codecs=opus'`, or `'image/avif'`. The browser skips entries whose type it cannot play without downloading them. See [MDN docs](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/source#type).
- **`mediaCondition`** (`string`): CSS media query such as `'(max-width: 767px)'`. The entry is only used when the query matches. See [MDN docs](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/source#media).

Koval trims `type` and `mediaCondition`. Empty or whitespace-only strings are omitted from the rendered `<source>` element.

## Single source vs. sources list

### `Video` and `Audio`: `src` or `sources`

For `Video` and `Audio`, `src` and `sources` are **mutually exclusive**, and one of them is required. This mirrors how native media elements work: when a `<video>` or `<audio>` has a `src` attribute, the browser ignores its `<source>` children. The props are typed so passing both or neither fails at compile time:

```tsx
<Video src="/video/clip.webm" />; // ✅
<Video sources={[{src: '/video/clip.webm', type: 'video/webm'}]} />; // ✅

<Video src="/video/clip.webm" sources={[{src: '/video/clip.mp4'}]} />; // ❌ type error
<Video />; // ❌ type error
```

```jsx live
//import {Video} from 'koval-ui';

function Example(props) {
  return (
    <Video
      title="Sons of AI: Koval in the Code"
      width={720}
      height={405}
      poster="/img/video-poster.png"
      sources={[
        {
          src: '/img/dub.webm',
          type: 'video/webm',
        },
      ]}
    />
  );
}
```

### `Picture`: `src` plus `sources`

`Picture` works differently. `src` is **always required**: it sets the inner `<img>` and acts as the final fallback. `sources` adds responsive or format candidates on top of it. This mirrors the native `<picture>` element, which always requires an `<img>` child.

```jsx live
//import {Picture} from 'koval-ui';

function Example(props) {
  return (
    <Picture
      src="https://picsum.photos/id/1015/800/360"
      width={800}
      height={360}
      alt="Landscape on wide screens, portrait crop on small screens"
      sources={[
        {
          src: 'https://picsum.photos/id/1025/320/420',
          mediaCondition: '(max-width: 767px)',
          width: 320,
          height: 420,
        },
      ]}
    />
  );
}
```

### `Iframe`: `src` or `srcDoc`

`Iframe` has no `sources` array because an `<iframe>` embeds one document at a time. Pass a URL via `src` or inline HTML via `srcDoc` (when both are set, browsers render `srcDoc`). See [`Iframe`](/docs/embeds/iframe#provide-a-source) for details.

## How the browser picks a source

1. Entries are checked **in order**. The first `<source>` whose `type` is supported and whose `mediaCondition` matches wins. (`Video` and `Audio` preserve your exact array order; `Picture` groups matching candidates and always places entries with `type` or `mediaCondition` before unconditioned, untyped catch-all entries so they are never shadowed.)
2. If no entry matches, `Picture` falls back to `src`. `Video` and `Audio` fail to load and invoke `onError`.
3. Put the most efficient formats first and always set `type`, so browsers do not download files just to discover they cannot play them.

```ts
import type {MediaSource} from 'koval-ui';

const sources: MediaSource[] = [
  {src: '/video/clip.av1.mp4', type: 'video/mp4; codecs="av01.0.05M.08"'},
  {src: '/video/clip.webm', type: 'video/webm'},
  {src: '/video/clip.mp4', type: 'video/mp4'},
];
```

### `mediaCondition` timing

- **`Picture`**: the browser re-evaluates media queries whenever the viewport changes, so art direction switches live.
- **`Video` / `Audio`**: the query is evaluated only when the browser selects a source (on initial load, or after `src` / `sources` change). Resizing the window does not switch streams during playback. Use it for initial selection such as serving a smaller file to narrow screens.

## `PictureSource`

`PictureSource` extends `MediaSource` with image-only options for resolution switching and aspect-ratio hints:

```ts
// import type {PictureSource, MediaSource, IntrinsicWidth, DensityDescriptor} from 'koval-ui';

type PictureSource = MediaSource & {
  width?: number;
  height?: number;
} & (
    | {intrinsicWidth: IntrinsicWidth; slotWidth?: string; density?: never}
    | {intrinsicWidth?: never; slotWidth?: never; density?: DensityDescriptor}
  );
```

- **`intrinsicWidth`** (`` `${number}w` ``) with optional **`slotWidth`** describe width-based candidates (`srcset` + `sizes`).
- **`density`** (`` `${number}x` ``) describes pixel-density candidates. It cannot be combined with `intrinsicWidth` or `slotWidth`.
- **`width` / `height`** reserve the aspect ratio for each `<source>`.

`Picture` merges entries that share the same `type`, `mediaCondition`, and descriptor mode into one `<source>` element. See the [`Picture` page](/docs/embeds/picture#source-configuration) for the full compilation rules.

## Updating sources at runtime

All embed components react when you change `src` or `sources` after mount. Source arrays are compared by their values (not by array reference), so inline array literals do not trigger unnecessary reloads:

- **`Video` / `Audio`**: call `load()` on the media element so the browser runs resource selection again, and reset playback state (play mode, current time, duration, ready state).
- **`Picture`**: show the loading skeleton again until the new image loads.
- **`Iframe`**: show the loading skeleton again when `src` or `srcDoc` changes.

`Video` and `Audio` do not call `load()` on initial mount, so `preload="none"` is respected.

## Current source

`Video` and `Audio` display a title bar and a download link. When `title` is omitted, the title defaults to the file name of the source the browser actually selected (`currentSrc`). Before the browser reports `currentSrc`, they fall back to `src` or the first entry in `sources`. The download link uses the same URL.

## Single-URL props

Some props across Koval UI accept a single image URL rather than a `sources` array:

| Component                                     | Prop             | Rendered as                               |
| --------------------------------------------- | ---------------- | ----------------------------------------- |
| [`Video`](/docs/embeds/video)                 | `poster`         | native `<video poster>`                   |
| [`Audio`](/docs/embeds/audio)                 | `poster`         | `Picture` thumbnail and player background |
| [`Card`](/docs/content/card)                  | `headerImageUrl` | `Picture` in the card header              |
| [`Notification`](/docs/floating/notification) | `icon`           | native Web `Notification` icon            |

For responsive or multi-format images inside containers such as `Card`, `Figure`, or `Carousel`, render a `Picture` component directly as children.

## Types

```ts
import type {
  MediaSource,
  PictureSource,
  IntrinsicWidth,
  DensityDescriptor,
  PictureProps,
  VideoProps,
  AudioProps,
  IframeProps,
} from 'koval-ui';
```
