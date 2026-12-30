# Reval Meet Grid

A dependency-free JavaScript layout function for arranging video tiles across a stage. Extracted from the Reval Meet multi-guest stage.

```js
import { layout } from './layout.mjs';

const tiles = layout(6, 1280, 720, 12);
```

Pass a tile count, the stage width and height in CSS pixels, and an optional gap. The function returns an ordered array of rectangles with `x`, `y`, `width`, and `height`. It evaluates row and column layouts to balance tile sizes. The caller handles rendering.

Run the included geometry checks with `node --test layout.test.mjs`.
