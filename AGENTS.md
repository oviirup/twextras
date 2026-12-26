# twextras

Tailwind CSS v4 plugin pack. Adds animations, variants, `data-slot` targeting, SVG and drag utilities, `cn` merge groups, and Baseline CSS that Tailwind has no utilities for: anchor positioning, scroll-driven animations, text, and rendering.

## Install

```sh
bun add twextras
```

```css
@import "tailwindcss";
@import "twextras";
```

Load one entry only: `twextras/anchor`, `twextras/animate`, `twextras/drag`, `twextras/render`, `twextras/slot`, `twextras/svg`, `twextras/text`, `twextras/timeline`, `twextras/variants`. `twextras/cn.config` is JavaScript, not CSS.

## animate

Adapted from `tw-animate-css`. Emits animation tokens, keyframes, `@property` defaults, and these utilities.

**Entrances and exits**

Use with `animate-in` or `animate-out`:

- `fade-in`, `fade-in-<n>` — enter opacity; `n` is percent, so `fade-in-50` gives `0.5`.
- `fade-out`, `fade-out-<n>` — exit opacity.
- `zoom-in`, `zoom-in-<n>` — enter scale; number is percent, ratio is fraction, theme percentage also works. `-zoom-in-*` negates.
- `zoom-out`, `zoom-out-<n>` — exit scale. `-zoom-out-*` negates.
- `spin-in`, `spin-in-<n>` — enter rotation; number is degrees, ratio is fraction of `360deg`. `-spin-in*` negates.
- `spin-out`, `spin-out-<n>` — exit rotation. `-spin-out*` negates.
- `blur-in`, `blur-in-<n>` — enter blur; number is px, theme blur also works.
- `blur-out`, `blur-out-<n>` — exit blur.
- `slide-in-from-{top,bottom,left,right,start,end}`, plus `-<n>` — enter translation. Number uses spacing, percent, ratio, or length works.
- `slide-out-to-{top,bottom,left,right,start,end}`, plus `-<n>` — exit translation. `start`/`end` follow `dir`.

**Timing and state**

- `animation-duration-<n>` — animation duration in ms. Core `duration-*` also feeds animations through `--tw-duration`.
- `delay-<n>` — animation delay in ms. This does not set `transition-delay`.
- `repeat-{0,1,infinite}`, `repeat-<n>` — iteration count.
- `direction-{normal,reverse,alternate,alternate-reverse}` — direction.
- `fill-mode-{none,forwards,backwards,both}` — fill mode.
- `running`, `paused`, `play-state-*` — play state.

**Built-in animations**

- `animate-accordion-down`, `animate-accordion-up` — need `--accordion-panel-height`.
- `animate-collapsible-down`, `animate-collapsible-up` — need `--collapsible-panel-height`.
- `animate-caret-blink` — blinking caret.

```html
<div class="animate-in fade-in-0 zoom-in-95 slide-in-from-bottom-4 duration-300"></div>
<div class="animate-out fade-out-0 zoom-out-95 slide-out-to-top-4 duration-200"></div>

<div
  class="animate-accordion-down"
  style="--accordion-panel-height: var(--radix-accordion-content-height)"
></div>
```

## variants

| Class                                                                 | Produces                                             |
| --------------------------------------------------------------------- | ---------------------------------------------------- |
| `hocus:`                                                              | `&:is(:hover, :focus-visible)`                       |
| `pressed:`                                                            | `&:is(:active:hover)`                                |
| `pseudo:`                                                             | `&::after, &::before`                                |
| `data-open:`                                                          | matches `[data-open]` unless value is `"false"`      |
| `data-closed:`                                                        | matches `[data-closed]` unless value is `"false"`    |
| `data-checked:`                                                       | matches `[data-checked]` unless value is `"false"`   |
| `data-unchecked:`                                                     | matches `[data-unchecked]` unless value is `"false"` |
| `data-selected:`                                                      | matches `[data-selected]` unless value is `"false"`  |
| `data-disabled:`                                                      | matches `[data-disabled]` unless value is `"false"`  |
| `data-active:`                                                        | matches `[data-active]` unless value is `"false"`    |
| `data-orientation-horizontal:`                                        | matches `[data-orientation="horizontal"]`            |
| `data-orientation-vertical:`                                          | matches `[data-orientation="vertical"]`              |
| `modal:`                                                              | `&:modal`                                            |
| `playing:`, `paused:`, `seeking:`, `buffering:`, `stalled:`, `muted:` | matching media pseudo-class on `<video>` / `<audio>` |

```html
<button class="hocus:ring-2 pressed:scale-95 data-disabled:opacity-50"></button>
<div data-closed class="data-closed:hidden"></div>
<div class="pseudo:content-[''] pseudo:bg-current"></div>
```

## slot

`slot-<value>` targets the element itself when it has `data-slot="<value>"`. The output selector is `&[data-slot="<value>"]`. Any string works, including `slot-[card-header]`.

```html
<div data-slot="card" class="slot-card:rounded-xl">
  <div data-slot="card-header" class="*:slot-card-header:pt-4"></div>
</div>
```

`*:slot-*` targets direct children. `**:slot-*` targets all descendants.

## svg

| Class                                                              | Produces            |
| ------------------------------------------------------------------ | ------------------- |
| `stroke-<number>`, `stroke-[<length>]`                             | `stroke-width`      |
| `stroke-miter-<number>`, `stroke-miter-[<value>]`                  | `stroke-miterlimit` |
| `stroke-linecap-{round,butt,square}`, `stroke-linecap-[<value>]`   | `stroke-linecap`    |
| `stroke-linejoin-{round,bevel,miter}`, `stroke-linejoin-[<value>]` | `stroke-linejoin`   |
| `stroke-dasharray-[<value>]`                                       | `stroke-dasharray`  |
| `stroke-dashoffset-[<value>]`                                      | `stroke-dashoffset` |
| `baseline-shift-{sub,super}`, `baseline-shift-[<value>]`           | `baseline-shift`    |

```html
<svg class="stroke-2 stroke-linecap-round stroke-linejoin-bevel">
  <path class="stroke-dasharray-[4_2] stroke-dashoffset-[1]" />
</svg>
```

## drag

| Class            | Produces                     |
| ---------------- | ---------------------------- |
| `drag-none`      | `-webkit-user-drag: none`    |
| `drag-element`   | `-webkit-user-drag: element` |
| `drag-auto`      | `-webkit-user-drag: auto`    |
| `drag-[<value>]` | `-webkit-user-drag: <value>` |

```html
<img class="drag-none select-none" />
```

## Baseline CSS

The sections below cover Baseline Newly available CSS (2024 to 2026). Older browsers ignore it, so gate anything the layout depends on with `supports-[...]:`.

Custom names are dashed idents and need square brackets: `anchor-name-[--menu]`. Do not write `anchor-name-(--menu)`; Tailwind turns that into `var(--menu)`.

## anchor

| Class                                                                                           | Produces                                                                  |
| ----------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------- |
| `anchor-name-none`, `anchor-name-[--x]`                                                         | `anchor-name`                                                             |
| `anchor-scope-{none,all}`, `anchor-scope-[--x]`                                                 | `anchor-scope`                                                            |
| `position-anchor-{auto,none,normal}`, `position-anchor-[--x]`                                   | `position-anchor`                                                         |
| `position-area-{none,top,bottom,left,right,center,start,end}`, `position-area-[<value>]`        | `position-area`                                                           |
| `position-try-{none,flip-block,flip-inline,flip-start,flip-x,flip-y}`, `position-try-[<value>]` | `position-try-fallbacks`                                                  |
| `position-try-flip-all`                                                                         | `position-try-fallbacks: flip-block, flip-inline, flip-block flip-inline` |
| `position-try-order-{normal,most-width,most-height,most-block-size,most-inline-size}`           | `position-try-order`                                                      |
| `position-visibility-{always,anchor-valid,anchor-visible,no-overflow}`                          | `position-visibility`                                                     |
| `{self,justify-self}-anchor-center`                                                             | `anchor-center` alignment                                                 |

`anchor()` and `anchor-size()` already work in core arbitrary values: `top-[anchor(bottom)]`, `w-[anchor-size(width)]`.

```html
<button class="anchor-name-[--menu]" popovertarget="menu">Menu</button>
<div
  id="menu"
  popover
  class="supports-[position-area:bottom]:inset-auto supports-[position-area:bottom]:m-0 position-anchor-[--menu] position-area-[bottom_span-right] position-try-flip-all"
></div>
```

Anchor names must be unique per trigger, or limited with `anchor-scope-*` on a shared parent.

## timeline

| Class                                                                                                         | Produces                                    |
| ------------------------------------------------------------------------------------------------------------- | ------------------------------------------- |
| `timeline-view`, `timeline-view-x`                                                                            | `animation-timeline: view()`, `view(x)`     |
| `timeline-scroll`, `timeline-scroll-x`                                                                        | `animation-timeline: scroll()`, `scroll(x)` |
| `timeline-{auto,none}`, `timeline-[<value>]`                                                                  | `animation-timeline`                        |
| `timeline-scope-none`, `timeline-scope-[--x]`                                                                 | `timeline-scope`                            |
| `animation-range-{normal,cover,contain,entry,exit,entry-crossing,exit-crossing}`, `animation-range-[<value>]` | `animation-range`                           |
| `scroll-timeline-name-[--x]`, `scroll-timeline-axis-{block,inline,x,y}`                                       | named scroll timeline                       |
| `view-timeline-name-[--x]`, `view-timeline-axis-{block,inline,x,y}`                                           | named view timeline                         |
| `view-timeline-inset-<n>`, `view-timeline-inset-auto`, `view-timeline-inset-[<value>]`                        | `view-timeline-inset`; number uses spacing  |

```html
<div
  class="motion-safe:animate-in motion-safe:fade-in-0 motion-safe:slide-in-from-bottom-8 motion-safe:fill-mode-both motion-safe:ease-linear motion-safe:timeline-view motion-safe:animation-range-entry"
></div>
```

Put the same variants on `animate-*`, `timeline-*`, and `animation-range-*`. The `animation` shorthand resets the timeline and range, so `motion-safe:animate-in timeline-view` loses the timeline.

## text

| Class                                                                         | Produces                                     |
| ----------------------------------------------------------------------------- | -------------------------------------------- |
| `trim-{none,both,start,end}`                                                  | `text-box-trim`                              |
| `text-box-edge-{auto,text}`, `text-box-edge-[<value>]`                        | `text-box-edge`                              |
| `text-box-edge-cap`, `text-box-edge-ex`                                       | `cap alphabetic`, `ex alphabetic`            |
| `text-stable`                                                                 | `text-wrap: stable`                          |
| `text-autospace-{normal,no-autospace}`                                        | `text-autospace`                             |
| `decoration-inset-<n>`, `decoration-inset-auto`, `decoration-inset-[<value>]` | `text-decoration-inset`; number uses spacing |
| `hyphenate-limit-<n>`, `hyphenate-limit-auto`, `hyphenate-limit-[6_3_2]`      | `hyphenate-limit-chars`                      |
| `font-size-adjust-<n>`, `font-size-adjust-{none,from-font}`                   | `font-size-adjust`                           |

```html
<button class="trim-both text-box-edge-cap px-4 py-3">Optically centered</button>
```

## render

| Class                                                                   | Produces                                      |
| ----------------------------------------------------------------------- | --------------------------------------------- |
| `content-visibility-{auto,hidden,visible}`                              | `content-visibility`                          |
| `intrinsic-size-<n>`, `intrinsic-size-none`, `intrinsic-size-[<value>]` | `contain-intrinsic-size`; number uses spacing |
| `intrinsic-size-auto-<n>`, `intrinsic-size-auto-[<length>]`             | `contain-intrinsic-size: auto <size>`         |
| `overflow-anchor-{auto,none}`                                           | `overflow-anchor`                             |
| `print-color-adjust-{exact,economy}`                                    | `print-color-adjust`                          |

```html
<section class="content-visibility-auto intrinsic-size-auto-125"></section>
```

## cn config

Adds merge groups for the `drag`, `svg`, `anchor`, `timeline`, `text`, and `render` utilities. Use only if the project uses `cn`.

```ts
import { createCn } from "cn/config";
import { cnConfigExtension } from "twextras/cn.config";

export const cn = createCn(cnConfigExtension);
```
