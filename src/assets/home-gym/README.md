# Home gym photos

Drop the home gym photos into this folder. They appear on the private tour page
(`src/pages/home-gym-tour-r8m2.astro`) on the next build; no code change needed.

- Formats: `.jpg`, `.jpeg`, `.png`, `.webp` (any letter case). Phone originals are fine:
  Astro resizes and compresses them at build time.
- Order: photos are shown in filename order, so start names with a number,
  e.g. `01-squat-rack.jpg`, `02-heavy-bag.jpg`.
- Captions: the caption and alt text come from the filename. `03-cable-machine.jpg`
  becomes "Cable machine". Leave the name as a number only (`04.jpg`) for no caption.
