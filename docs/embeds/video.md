# Video player

`Video` component plays a video file using `HTMLVideoElement`. It renders a custom overlay with play, seek, volume, Picture-in-Picture, fullscreen, and download controls.

:::info

See the interactive `Video` playground and stories in [Storybook](https://morewings.github.io/koval-ui/?path=/docs/embeds-iframe-video--docs).

:::

## Demo

```jsx live
//import {Video} from 'koval-ui';

function Example(props) {
  return (
    <Video
      title="Sons of AI: Koval in the Code"
      width={720}
      height={405}
      src="/img/dub.webm"
      poster="/img/video-poster.png"
    />
  );
}
```

## Provide a source

`Video` uses the shared [Sources API](/docs/embeds/sources-api). Provide **either** `src` **or** `sources` — the props are mutually exclusive, and one of them is required. TypeScript reports an error when both or neither are passed.

- `src` sets a single video file URL.
- `sources` accepts an array of `MediaSource` objects rendered as `<source>` children of `<video>`. The browser plays the first entry it supports.

```ts
// import type {MediaSource} from 'koval-ui';

type MediaSource = {
  /** Media resource URL */
  src: string;
  /** MIME type, optionally with codecs, e.g. 'video/webm; codecs="vp9"' */
  type?: string;
  /** CSS media query, mapped to `<source media>` */
  mediaCondition?: string;
};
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

A typical multi-format setup:

```ts
import type {MediaSource} from 'koval-ui';

const sources: MediaSource[] = [
  {src: '/video/clip.webm', type: 'video/webm'},
  {src: '/video/clip.mp4', type: 'video/mp4'},
];
```

:::tip

Put more efficient formats first and include `type` on each entry. The browser can then skip formats it cannot play without downloading them.

:::

`mediaCondition` is evaluated when the browser picks a source (on first load, or after `src`/`sources` change). It is not re-evaluated when the viewport is resized, so it suits choices like serving a smaller file to narrow screens rather than live switching.

When `src` or `sources` change at runtime, `Video` reloads the media and resets playback state (play mode, current time, duration, ready state).

## Props

`Video` also accepts standard [Component API](/docs/component-api) props (`className`, `id`, `role`, `data-*`, `aria-*`), which are applied to the `<video>` element. `ref` is forwarded to the underlying `HTMLVideoElement`.

### `src`

type: `string`

Provide the video file URL. Mutually exclusive with `sources`.

See [MDN docs](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/video#src)

### `sources`

type: `MediaSource[]`

Provide an array of video source configs. Mutually exclusive with `src`. See [Provide a source](#provide-a-source) and [Sources API](/docs/embeds/sources-api).

See [MDN docs](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/source)

### `width`

type: `number | '100%'` (default: `'100%'`)

Set the width of the video player. Combined with `height` to define the aspect ratio; scales down to fit narrower containers.

### `height`

type: `number`

Set the height of the video player in pixels.

### `poster`

type: `string`

A URL for an image shown before playback starts or while the video is downloading.

See [MDN docs](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/video#poster)

### `title`

type: `string`

Provide a title for the video. Defaults to the file name of the active source (`currentSrc`, falling back to `src` or the first `sources` entry before playback loads).

### `showTitle`

type: `boolean` (default: `true`)

Show the video title bar.

### `loop`

type: `boolean` (default: `false`)

Automatically seek back to the start upon reaching the end of the video.

See [MDN docs](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/video#loop)

### `muted`

type: `boolean` (default: `false`)

Silence audio during playback.

See [MDN docs](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/video#muted)

### `preload`

type: `'none' | 'metadata' | 'auto'` (default: `'auto'`)

Select loading mode:

- `none` – video should not be preloaded.
- `metadata` – only video metadata (for example, duration) is fetched.
- `auto` – the whole video file can be downloaded.

See [MDN docs](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/video#preload)

### `autoPlay`

type: `boolean` (default: `false`)

Play video automatically when it loads.

See [MDN docs](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/video#autoplay)

### `enablePictureInPicture`

type: `boolean` (default: `true`)

Enable Picture-in-Picture mode and show its button.

See [MDN docs](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/video#disablepictureinpicture)

### `showDownload`

type: `boolean` (default: `true`)

Display the download video button in the title overlay.

### `enableFullscreen`

type: `boolean` (default: `true`)

Show the fullscreen mode button.

### `showControls`

type: `boolean` (default: `true`)

Show video playback controls.

### `onReady`

type: `(event: SyntheticEvent<HTMLVideoElement>) => void`

Callback invoked when the video is buffered enough to play.

### `onError`

type: `(event: SyntheticEvent<HTMLVideoElement>) => void`

Callback invoked on video loading or playback errors.

### `onPlay`

type: `(event: SyntheticEvent<HTMLVideoElement>) => void`

Callback invoked when the user starts playback.

### `onPause`

type: `(event: SyntheticEvent<HTMLVideoElement>) => void`

Callback invoked when the user pauses playback.

## Types

```ts
import type {VideoProps, MediaSource} from 'koval-ui';
```
