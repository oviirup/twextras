# twextras [![](https://img.shields.io/npm/v/twextras)](https://www.npmjs.com/package/twextras) ![](https://img.shields.io/badge/WIP-gold)

A small collection of regularly used tailwind plugins and utilities that enhance your development workflow. Built specifically for [tailwind v4](https://tailwindcss.com/) and [shadcn](https://ui.shadcn.com/) components.

It also adds utilities for modern [Baseline](https://web.dev/baseline) CSS that tailwind does not cover yet, such as anchor positioning and scroll-driven animations.

## Install

```sh
bun add twextras
```

```css
@import "tailwindcss";
@import "twextras";
```

To load a single plugin, import its entry instead, e.g. `@import "twextras/anchor";`

## Plugins

| Entry               | Adds                                                                       |
| ------------------- | -------------------------------------------------------------------------- |
| `twextras/anchor`   | Anchor positioning for menus, tooltips and popovers                        |
| `twextras/animate`  | Enter and exit animations, accordion, collapsible and caret blink          |
| `twextras/drag`     | `-webkit-user-drag` utilities                                              |
| `twextras/render`   | `content-visibility`, intrinsic size, scroll anchoring and print color     |
| `twextras/slot`     | `slot-*` variant to target `data-slot` elements                            |
| `twextras/svg`      | Stroke width, caps, joins, dashes and baseline shift                       |
| `twextras/text`     | Text box trim, stable wrapping, underline inset and hyphenation limits     |
| `twextras/timeline` | Scroll-driven animations                                                   |
| `twextras/variants` | `hocus`, `pressed`, `pseudo`, `modal`, media state and data state variants |

See [AGENTS.md](./AGENTS.md) for every class and what it produces.

## Examples

```html
<!-- fade in while scrolling into view -->
<div
  class="motion-safe:animate-in motion-safe:fade-in-0 motion-safe:fill-mode-both motion-safe:timeline-view motion-safe:animation-range-entry"
></div>

<!-- trim the extra space above and below the text -->
<button class="trim-both text-box-edge-cap px-4 py-3">Save</button>
```

The `anchor`, `render`, `text` and `timeline` plugins use recent CSS that older browsers ignore. Use `supports-[...]:` for anything your layout depends on.

## Class merging

If you use [`cn`](https://www.npmjs.com/package/cn), add the config so conflicting classes merge correctly.

```ts
import { createCn } from "cn/config";
import { cnConfigExtension } from "twextras/cn.config";

export const cn = createCn(cnConfigExtension);
```
