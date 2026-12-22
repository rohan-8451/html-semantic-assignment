# Day 4 – Mobile-First Responsive Design (`CSS Layout Learning Hub`)

## Overview
This folder contains the **Day 4** responsive web design conversion of the **CSS Layout Learning Hub** webpage inside `Week-1-Cynaris`. It converts the earlier desktop-first layout into a **mobile-first** design using relative CSS units, fluid `clamp()` typography, responsive SVG images, and progressive `min-width` media queries.

## Project Structure
```text
Day-4/
├── index.html
├── styles.css
├── README.md
├── images/
│   ├── flexbox-diagram.svg
│   ├── grid-diagram.svg
│   └── responsive-diagram.svg
└── screenshots/
```

## Key Responsive Improvements
1. **Mobile-First CSS Architecture**:
   - Base styles target **320px and above** (stacked navigation bar, single-column card grid, stacked About and Contact sections, and stacked centered footer).
   - Progressive enhancements are applied using `min-width` media queries:
     - **Tablet**: `@media (min-width: 768px)` — horizontal navbar, 2-column card grid, horizontal contact banner and footer.
     - **Desktop**: `@media (min-width: 1200px)` — widened container (`75rem`), 3-column card grid, and 3-column horizontal About row.
2. **Relative CSS Units & Fluid Typography**:
   - Uses `rem`, `em`, `%`, `vw`, `vh`, `fr`, `auto`, and `clamp()` across typography, spacing, borders, and widths.
   - Pixel values appear only in the required `@media (min-width: 768px)` and `@media (min-width: 1200px)` breakpoint queries.
3. **Responsive Images & Overflow Protection**:
   - Global `img { max-width: 100%; height: auto; display: block; }` ensures images scale cleanly without distortion.
   - `overflow-x: hidden` and `min-width: 0` on flex/grid children prevent horizontal scrolling on narrow `320px` screens.

## How to Test in Chrome DevTools
1. Open `Week-1-Cynaris/Day-4/index.html` in Google Chrome or Microsoft Edge.
2. Press `F12` (or `Ctrl + Shift + I`) and toggle **Device Toolbar** (`Ctrl + Shift + M`).
3. Test these exact viewport widths:
   - **320px** (Mobile): Verify stacked navbar, single-column cards, readable text, proportional images, and zero horizontal scrolling.
   - **768px** (Tablet): Verify horizontal navbar, 2-column card grid, and horizontal contact/footer layout.
   - **1200px** (Desktop): Verify 3-column card grid, 3-column About row, and balanced spacing.
4. *(Optional)* Save DevTools screenshots inside `Day-4/screenshots/`.
