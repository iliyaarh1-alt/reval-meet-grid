import { test } from 'node:test';
import assert from 'node:assert/strict';
import { layout } from './layout.mjs';

test('a single tile fills the stage', () => {
  assert.deepEqual(layout(1, 320, 640), [{ x: 0, y: 0, width: 320, height: 640 }]);
});

for (const [width, height] of [[1280, 720], [390, 844]]) {
  test(`one to twenty tiles fit without overlap at ${width} × ${height}`, () => {
    const epsilon = 1e-8;
    for (let count = 1; count <= 20; count++) {
      const tiles = layout(count, width, height);
      assert.equal(tiles.length, count);
      for (const [index, a] of tiles.entries()) {
        assert(a.width > 0 && a.height > 0);
        assert(a.x >= 0 && a.y >= 0);
        assert(a.x + a.width <= width + epsilon);
        assert(a.y + a.height <= height + epsilon);
        for (const b of tiles.slice(index + 1)) {
          assert(a.x + a.width <= b.x + epsilon || b.x + b.width <= a.x + epsilon ||
                 a.y + a.height <= b.y + epsilon || b.y + b.height <= a.y + epsilon);
        }
      }
    }
  });
}
