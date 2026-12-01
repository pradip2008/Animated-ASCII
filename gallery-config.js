/*
 * Static, owner-controlled gallery configuration.
 *
 * To add a photo:
 *   1. Place the image file in assets/gallery/ (e.g., assets/gallery/my-photo.jpg).
 *   2. Add an entry to the `items` array below with a relative `src` path and `title`.
 *   3. Commit and push both the image file and this config file to GitHub.
 *
 * This configuration is frozen at runtime so visitors cannot modify the gallery list.
 */
(function () {
  "use strict";

  function deepFreeze(obj) {
    if (!obj || typeof obj !== "object") return obj;
    Object.freeze(obj);
    for (const key of Object.keys(obj)) {
      deepFreeze(obj[key]);
    }
    return obj;
  }

  window.GALLERY_CONFIG = deepFreeze({
    title: "Curated Portrait Gallery",
    subtitle: "Owner-curated read-only collection. Select any photograph to preview or animate in ASCII.",
    items: [
      {
        id: "studio-portrait",
        title: "Studio Portrait",
        src: "assets/gallery/studio-portrait.png",
        alt: "Studio Portrait monochrome demonstration",
        caption: "4:5 portrait framing with balanced key light.",
        settings: {
          eyes: [
            { x: 0.425, y: 0.39, w: 0.072, h: 0.036 },
            { x: 0.575, y: 0.39, w: 0.072, h: 0.036 }
          ],
          face: { x: 0.5, y: 0.44, w: 0.17, h: 0.25 },
          wind: { x: 1, y: -0.2 }
        }
      },
      {
        id: "dramatic-noir",
        title: "Dramatic Noir",
        src: "assets/gallery/dramatic-noir.png",
        alt: "Dramatic Noir side-lit demonstration portrait",
        caption: "3:4 high-contrast side lighting for bold ASCII density.",
        settings: {
          eyes: [
            { x: 0.425, y: 0.39, w: 0.072, h: 0.036 },
            { x: 0.575, y: 0.39, w: 0.072, h: 0.036 }
          ],
          face: { x: 0.5, y: 0.44, w: 0.16, h: 0.24 },
          wind: { x: -1, y: -0.15 }
        }
      },
      {
        id: "soft-daylight",
        title: "Soft Daylight",
        src: "assets/gallery/soft-daylight.png",
        alt: "Soft Daylight square demonstration portrait",
        caption: "1:1 square composition with gentle front illumination.",
        settings: {
          eyes: [
            { x: 0.425, y: 0.39, w: 0.072, h: 0.036 },
            { x: 0.575, y: 0.39, w: 0.072, h: 0.036 }
          ],
          face: { x: 0.5, y: 0.44, w: 0.18, h: 0.25 },
          wind: { x: 0.7, y: -0.2 }
        }
      }
    ]
  });
})();
