# Day 2 – CSS Flexbox and Grid (`CSS Layout Learning Hub`)

## Overview
This project is part of the **Week-1-Cynaris** Full Stack Development Internship practical assignments. It demonstrates combining **CSS Flexbox** and **CSS Grid** with smooth hover transitions and responsive breakpoints using plain HTML5 and CSS3.

## Project Structure
```text
Day-2-CSS-Layout/
├── index.html
├── styles.css
├── README.md
└── screenshots/
```

## Implemented Features

### 1. Responsive Navigation Bar (CSS Flexbox)
- Built with `.navbar` (`display: flex; justify-content: space-between; align-items: center;`).
- Includes the website title (`CSS Layout Learning Hub`) and navigation links (`Home`, `About`, `Courses`, `Contact`).
- Stacks and wraps cleanly on mobile viewports (`max-width: 600px`).

### 2. Hero Section
- Features a gradient background, main heading, short description, and a call-to-action button (`Explore Courses`).
- Includes smooth hover animations (`transform: translateY(-3px)` and elevated shadow).

### 3. Three-Column Card Grid (CSS Grid + Flexbox)
- Uses `.cards-grid` with `display: grid; grid-template-columns: repeat(3, 1fr);` on desktop.
- Contains three educational cards:
  1. **CSS Flexbox**
  2. **CSS Grid**
  3. **Responsive Web Design**
- Each card uses `display: flex; flex-direction: column; justify-content: space-between;` internally so all **Read More** buttons align cleanly at the bottom.
- Cards include `transition` properties and hover effects (`translateY(-6px)`, deeper shadow, and accent border highlight).

### 4. Responsive Breakpoints
- **Desktop (`> 992px`)**: 3-column card grid.
- **Tablet (`<= 992px`)**: 2-column card grid (`repeat(2, 1fr)`).
- **Mobile (`<= 600px`)**: 1-column card grid (`1fr`) with a stacked navigation bar and centered footer.

### 5. Footer
- Uses Flexbox (`.footer-content`) to align copyright information and footer navigation links.

## How to Run Locally
1. Open the `Day-2-CSS-Layout` folder.
2. Double-click `index.html` or open it with any modern web browser (Chrome, Edge, Firefox).
3. To test responsiveness, open Browser Developer Tools (`F12` or `Ctrl + Shift + I`), toggle the Device Toolbar (`Ctrl + Shift + M`), and preview desktop, tablet, and mobile screen sizes.
