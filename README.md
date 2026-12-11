# Photo Booth Strip 300 DPI Print & Canvas Spec

Reference dimensions, print margins, and a tiny zero-dependency JavaScript helper for rendering crisp **300 DPI** classic photo booth strips (`2×6 in`) and multi-strip print sheets (`4×6 in`, `A4`, `US Letter`) in HTML5 `<canvas>`.

## Standard Dimensions (300 DPI)

| Format | Physical Size | 300 DPI Pixels | Strips / Sheet | Common Use |
|---|---|---|---:|---|
| Single Strip | 2 × 6 in (51 × 152 mm) | `600 × 1800 px` | 1 | Classic 4-frame vertical strip |
| Double Kiosk Sheet | 4 × 6 in (102 × 152 mm) | `1200 × 1800 px` | 2 | Cut down center at CVS / Walgreens / photo kiosk |
| A4 Print Sheet | 8.27 × 11.69 in (210 × 297 mm) | `2480 × 3508 px` | 4 | Home inkjet / laser printer |
| US Letter Sheet | 8.5 × 11 in (216 × 279 mm) | `2550 × 3300 px` | 4 | North America home printer |

## Quick Usage

```js
import { STRIP_SPECS, computeFrameRects } from './strip-layout.js';

const layout = computeFrameRects('2x6', { frames: 4, padding: 36, gap: 28, footer: 210 });
console.log(layout);
// { width: 600, height: 1800, rects: [ { x: 36, y: 36, w: 528, h: 360 }, ... ] }
```

## Live Browser Tools (Zero Upload, No Watermark)

- **Live webcam capture**: Try the browser-only [online photobooth](https://photostripmaker.app/online-photobooth) — snaps 4 frames locally via `getUserMedia` with 0s / 3s / 5s timer and no sign-up.
- **300 DPI print sheet generator**: Lay out double `4×6` strips or `A4` / `US Letter` sheets with dashed cut guides using [print photo strip](https://photostripmaker.app/print-photo-strip).
- **Full sizing reference**: Inches, millimeters, pixel tables, and printer DPI tips in the [photo booth strip size](https://photostripmaker.app/photo-booth-strip-size) guide.
- **Upload & collage maker**: Build classic or Korean 4-cut strips from existing photos on [PhotoStripMaker](https://photostripmaker.app/).

## License

MIT
