# Audio player

`Audio` component plays an audio file using `HTMLAudioElement`. It renders custom play, seek, and volume controls, a title bar with a download link, and an optional poster image.

:::info

See the interactive `Audio` playground and stories in [Storybook](https://morewings.github.io/koval-ui/?path=/docs/embeds-iframe-audio--docs).

:::

## Demo

```jsx live
//import {Audio} from 'koval-ui';

function Example(props) {
  return (
    <Audio
      title="Sons of AI - Koval Revolution"
      src="/img/sample.mp3"
      poster="/img/audio-poster.jpeg"
    />
  );
}
```

## Provide a source

`Audio` uses the shared [Sources API](/docs/embeds/sources-api). Provide **either** `src` **or** `sources` — the props are mutually exclusive, and one of them is required. TypeScript reports an error when both or neither are passed.

- `src` sets a single audio file URL.
- `sources` accepts an array of `MediaSource` objects rendered as `<source>` children of `<audio>`. The browser plays the first entry it supports.

```ts
// import type {MediaSource} from 'koval-ui';

type MediaSource = {
  /** Media resource URL */
  src: string;
  /** MIME type, optionally with codecs, e.g. 'audio/ogg; codecs=opus' */
  type?: string;
  /** CSS media query, mapped to `<source media>` */
  mediaCondition?: string;
};
```

```jsx live
//import {Audio} from 'koval-ui';

function Example(props) {
  return (
    <Audio
      title="Sons of AI - Koval Revolution"
      sources={[
        {
          src: '/img/sample.mp3',
          type: 'audio/mpeg',
        },
      ]}
    />
  );
}
```

:::tip

Put more efficient formats first and include `type` on each entry. The browser can then skip formats it cannot play without downloading them.

:::

`mediaCondition` is evaluated when the browser picks a source (on first load, or after `src`/`sources` change). It is not re-evaluated when the viewport is resized.

When `src` or `sources` change at runtime, `Audio` reloads the media and resets playback state (play mode, current time, duration, ready state).

## Props

`Audio` also accepts standard [Component API](/docs/component-api) props (`className`, `id`, `role`, `data-*`, `aria-*`), which are applied to the wrapper element. `ref` is forwarded to the underlying `HTMLAudioElement`.

### `src`

type: `string`

Provide the audio file URL. Mutually exclusive with `sources`.

See [MDN docs](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/audio#src)

### `sources`

type: `MediaSource[]`

Provide an array of audio source configs. Mutually exclusive with `src`. See [Provide a source](#provide-a-source) and [Sources API](/docs/embeds/sources-api).

See [MDN docs](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/source)

### `title`

type: `string`

Provide a title for the audio. Defaults to the file name of the active source (`currentSrc`, falling back to `src` or the first `sources` entry before playback loads).

### `poster`

type: `string`

Provide an image URL. It is shown as a thumbnail next to the controls (on viewports from the `sm` breakpoint up) and as the player background. Accepts a single URL only.

### `children`

type: `ReactNode`

Optional fallback content rendered inside the `<audio>` element.

### `onReady`

type: `(event: SyntheticEvent<HTMLAudioElement>) => void`

Callback when audio is buffered enough to play.

### `onError`

type: `(event: SyntheticEvent<HTMLAudioElement>) => void`

Callback for audio loading and playback errors.

### `onPlay`

type: `(event: SyntheticEvent<HTMLAudioElement>) => void`

Callback when playback starts.

### `onPause`

type: `(event: SyntheticEvent<HTMLAudioElement>) => void`

Callback when playback pauses.

## Types

```ts
import type {AudioProps, MediaSource} from 'koval-ui';
```
