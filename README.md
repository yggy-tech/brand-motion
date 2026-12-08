# @yggy-tech/brand-motion

Axonometric brand motion for yggy surfaces, as React and SVG. No WebGL and no canvas: the motion is CSS, so it costs nothing while idle and stops for people who prefer reduced motion.

This package replaces `@yggy-tech/brand-lava`.

## Install

```sh
bun add @yggy-tech/brand-motion
```

## Use

```tsx
import { BrandPathSpinner, BrandTreeField } from "@yggy-tech/brand-motion";
import "@yggy-tech/brand-motion/styles.css";

export function LoginPanel() {
  return (
    <div style={{ position: "relative", height: "100vh" }}>
      <BrandTreeField />
    </div>
  );
}

export function Saving() {
  return <BrandPathSpinner size={20} label="Saving" />;
}
```

### `BrandTreeField`

A graph that grows as a tree: edges draw upward from the root, a node lands at each end, the crown links up, and pulses run from the root to the leaves. Then the loop starts again. It fills its parent and is decorative, so it is hidden from assistive technology.

| Prop | Default | |
|---|---|---|
| `seed` | `11` | Crown layout. The same seed always gives the same tree. |
| `speed` | `1` | Pace of the loop. `0` shows the grown tree without motion. |
| `className`, `style` | | Passed to the `<svg>`. |

### `BrandPathSpinner`

A loading mark: a pulse that runs around one axonometric tile.

| Prop | Default | |
|---|---|---|
| `size` | `24` | Width and height. A number is CSS pixels. |
| `label` | `"Loading"` | Accessible name. Pass `""` when a visible label sits next to it. |
| `className`, `style` | | Passed to the `<svg>`. |

## Colours

Both components read the host theme tokens (`--foreground`, `--card`, `--muted`, `--muted-foreground`, `--background`, `--border`, `--secondary`) and work in light and dark themes. To change a colour, set the matching variable on the component or an ancestor:

```css
.login-panel {
  --brand-motion-accent: #f87103;
}
```

Variables: `--brand-motion-ink`, `--brand-motion-surface`, `--brand-motion-shade`, `--brand-motion-ground`, `--brand-motion-line`, `--brand-motion-track`, `--brand-motion-accent`.

## Moving from brand-lava

| Before | Now |
|---|---|
| `<BrandLavaField />` | `<BrandTreeField />` |
| `speed={0}` | `speed={0}` |
| `seed` | `seed` |
| `colors`, `outline`, `fill`, `background`, `resolutionScale`, `maxFps` and the other WebGL props | removed; use the `--brand-motion-*` variables |
| `--brand-lava-*` variables | removed |

## Development

```sh
bun install
bun run check
```

Releases are published from `v*` tags to npm with trusted publishing.
