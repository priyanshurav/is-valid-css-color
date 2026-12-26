# is-valid-css-color

[![CI](https://github.com/priyanshurav/is-valid-css-color/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/priyanshurav/is-valid-css-color/actions)
[![codecov](https://codecov.io/gh/priyanshurav/is-valid-css-color/graph/badge.svg)](https://codecov.io/gh/priyanshurav/is-valid-css-color)
[![npm version](https://badgen.net/npm/v/is-valid-css-color)](https://www.npmjs.com/package/is-valid-css-color)
[![Bundle Size](https://deno.bundlejs.com/badge?q=is-valid-css-color)](https://bundlejs.com/?q=is-valid-css-color)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](/LICENSE)

> A fast, lightweight validator for modern CSS color strings.

- **Broad format coverage:** hex, color keywords, `rgb()`, `hsl()`, `hwb()`, `lab()`, `lch()`, `oklab()`, `oklch()`, and `color()`
- **Legacy + modern syntax:** `rgb()` and `hsl()` accept both comma-separated legacy and space-separated modern forms, including `none` channels and `/`-delimited alpha
- **Dual package:** ships both ESM and CommonJS builds, so you can use `import` or `require()`
- **Per-format exports:** each validator is individually exported and tree-shakeable, so you only import what you need
- **Safe by default:** non-string input returns `false` without throwing
- **ReDoS-safe:** verified against catastrophic backtracking using [recheck](https://github.com/makenowjust-labs/recheck)
- **Zero dependencies**

## Install

```sh
npm install is-valid-css-color
# or
pnpm add is-valid-css-color
# or
yarn add is-valid-css-color
# or
bun add is-valid-css-color
```

Upgrading from v2? See the [v3 migration guide](https://github.com/priyanshurav/is-valid-css-color/releases/tag/v3.0.0).

## Usage

### ESM

```ts
import { isValidCssColor } from 'is-valid-css-color';

isValidCssColor('rebeccapurple'); // true
isValidCssColor('#ff0000ff'); // true
isValidCssColor('rgb(255 0 0 / 50%)'); // true
isValidCssColor('not-a-color'); // false
```

### CommonJS

```js
const { isValidCssColor } = require('is-valid-css-color');
```

## API

### `isValidCssColor(color: string): boolean`

Returns `true` if `color` is a valid CSS color string in any supported format, and `false` otherwise, including for non-string input.

### Per-format validators

Each format is also exported individually, under the same names in ESM and CommonJS. See the [table](#supported-formats) below for the full list.

```ts
import { isValidHex, isValidOklch } from 'is-valid-css-color';

console.log(isValidHex('#ff00aa')); // true
console.log(isValidOklch('rgb(0, 0, 0)')); // false
```

All validators accept a `string` and return a `boolean`.

## Supported formats

| Format             | Validator              | Example                                      |
| ------------------ | ---------------------- | -------------------------------------------- |
| Color keywords     | `isValidColorKeyword`  | `red`, `currentColor`, `CanvasText`          |
| Hex                | `isValidHex`           | `#f00`, `#f00f`, `#ff0000`, `#ff0000ff`      |
| `rgb()` / `rgba()` | `isValidRgb`           | `rgb(255, 0, 0)`, `rgb(255 0 0 / 50%)`       |
| `hsl()` / `hsla()` | `isValidHsl`           | `hsl(0, 100%, 50%)`, `hsl(0 100% 50% / 0.5)` |
| `hwb()`            | `isValidHwb`           | `hwb(270 0% 0%)`                             |
| `lab()`            | `isValidLab`           | `lab(50 -20 30)`                             |
| `lch()`            | `isValidLch`           | `lch(50 30 270deg)`                          |
| `oklab()`          | `isValidOklab`         | `oklab(0.5 -0.1 0.1)`                        |
| `oklch()`          | `isValidOklch`         | `oklch(0.63 0.26 29)`                        |
| `color()`          | `isValidColorNotation` | `color(display-p3 1 0 0)`                    |

> **Note:** `isValidColorKeyword` (and therefore `isValidCssColor`) also accepts `transparent`, `currentColor`, and system colors like `CanvasText`, because they are valid color keywords in the CSS spec.

### Legacy vs modern syntax

Only `rgb()`/`rgba()` and `hsl()`/`hsla()` accept the legacy comma-separated syntax, which doesn't allow `none`. All other functions use the modern space-separated syntax.

### `color()` color spaces

Supported: `srgb`, `srgb-linear`, `display-p3`, `display-p3-linear`, `a98-rgb`, `prophoto-rgb`, `rec2020`, `xyz`, `xyz-d50`, `xyz-d65`.

```ts
isValidCssColor('color(srgb 1 0 0)');
isValidCssColor('color(prophoto-rgb 0.9 0.1 0.1 / 80%)');
```

## Scope

This library validates static, literal color strings. Out-of-scope features include:

- Dynamic constructs (`var()`, `env()`)
- CSS math functions (`calc()`, `min()`, `max()`)
- Color manipulation (`color-mix()`, `light-dark()`, relative color syntax)
- CSS-wide keywords (`inherit`, `unset`, `initial`)
- Strings containing inline CSS comments (e.g., `rgb(255 /* red */ 0 0)`)
- CSS escape sequences (e.g., `\72 gb(255 0 0)`)
- Custom color spaces

## Why not `CSS.supports()`?

`CSS.supports('color', value)` asks whether a browser would accept the value for the `color` property, which is looser than asking whether it's a valid color string. It returns `true` for:

- **CSS-wide keywords** like `inherit`, `unset`, `initial`, which every property accepts
- **Variables** like `var(--brand)`, which are only resolved later, at computed-value time
- **Comments** like `rgb(255 /* red */ 0 0)`, which the parser strips
- **Unclosed parentheses** like `rgb(1 2 3`, which the parser closes at end of input

This library rejects all of these. `CSS.supports()` also varies by browser and isn't available in Node, while this library returns the same result in any runtime.

## License

This software is licensed under the MIT License. See the [LICENSE](/LICENSE) for more info.
