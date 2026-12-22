# Week 1 Full Stack Development Internship

This repository contains my completed **Week 1** frontend web development practical assignments (Days 1–5), organized cleanly by day inside the `Week-1/` directory while preserving the original Day 1 submission files at the repository root.

## Project Folder Structure

```text
html-semantic-assignment/
├── index.html                                # Original Day 1 root submission
├── Screenshot 2026-12-15 100728.png          # Original Day 1 W3C screenshot
├── README.md
└── Week-1/
    ├── Day-1-HTML5-Semantics/
    │   ├── index.html
    │   ├── README.md
    │   └── screenshots/
    │       └── Screenshot 2026-12-15 100728.png
    ├── Day-2-CSS-Flexbox-Grid/
    │   ├── index.html
    │   ├── styles.css
    │   └── README.md
    ├── Day-3-JavaScript-ES6/
    │   ├── index.html
    │   ├── styles.css
    │   ├── script.js
    │   └── README.md
    ├── Day-4-Responsive-Design/
    │   ├── index.html
    │   ├── styles.css
    │   ├── README.md
    │   └── images/
    │       ├── flexbox-diagram.svg
    │       ├── grid-diagram.svg
    │       └── responsive-diagram.svg
    └── Day-5-Git-GitHub/
        ├── README.md
        ├── git-workflow-demo.md
        └── merge-conflict-guide.md
```

---

## Daily Assignments & Deliverables

### Day 1: HTML5 Structure & Semantics (`Week-1/Day-1-HTML5-Semantics/`)
- Built the **HTML5 Semantic Learning Hub** using pure semantic HTML5 (`<header>`, `<nav>`, `<main>`, `<article>`, `<section>`, `<aside>`, and `<footer>`).
- Added ARIA accessibility attributes (`aria-label`, `aria-labelledby`, and `role="note"`).
- Configured SEO metadata (`UTF-8` charset, responsive `viewport`, `<title>`, and `<meta name="description">`).
- Validated with the W3C Markup Validation Service (zero errors) and included the validation screenshot inside `screenshots/`.

### Day 2: CSS Fundamentals — Flexbox & Grid (`Week-1/Day-2-CSS-Flexbox-Grid/`)
- Built the **CSS Layout Learning Hub** combining CSS Flexbox and CSS Grid without external frameworks.
- Implemented a responsive Flexbox navigation bar (`Home`, `About`, `Courses`, `Contact`), Hero section, and Flexbox footer.
- Created a three-column educational card grid (`CSS Flexbox`, `CSS Grid`, `Responsive Web Design`) with hover elevation effects and smooth CSS transitions.

### Day 3: JavaScript ES6+ Basics (`Week-1/Day-3-JavaScript-ES6/`)
- Built the interactive **JavaScript ES6+ Student Dashboard** (`script.js`, `index.html`, `styles.css`).
- Refactored traditional ES5 code (`var`, `function`, `+` concatenation) to ES6+ (`let`, `const`, arrow functions, template literals, and default parameters).
- Implemented array methods (`filter()`, `map()`, `reduce()`), object destructuring, and array destructuring on a 9-student dataset.
- Added live DOM interactivity using `input` (name search), `change` (course and marks filters), and `click` (Top Scorers & Reset Filters) event listeners.

### Day 4: Responsive Design & Media Queries (`Week-1/Day-4-Responsive-Design/`)
- Converted the **CSS Layout Learning Hub** into a **mobile-first** responsive webpage starting from `320px` base styles.
- Configured exact progressive breakpoints at `@media (min-width: 768px)` (tablet) and `@media (min-width: 1200px)` (desktop).
- Replaced fixed pixel dimensions/typography with relative CSS units (`rem`, `em`, `%`, `vh`, `fr`, `auto`) and fluid `clamp()` typography.
- Added local responsive SVG diagrams (`max-width: 100%; height: auto;`) and overflow guards to prevent horizontal scrolling.

### Day 5: Git & GitHub Workflow (`Week-1/Day-5-Git-GitHub/`)
- Documented repository root inspection, remote verification (`origin`), feature branching (`week-1-all-days`), semantic commit messages, Pull Request workflow, and merge conflict resolution (`README.md`, `git-workflow-demo.md`, `merge-conflict-guide.md`).
- Preserved all original `main` branch history and commits while organizing all five Week 1 deliverables for review via Pull Request.

---

## Technologies Used
- **HTML5** (Semantic markup, ARIA, SEO metadata)
- **CSS3** (Flexbox, CSS Grid, Transitions, Mobile-First Media Queries, Relative Units, `clamp()`)
- **JavaScript (ES6+)** (`let`/`const`, Arrow Functions, Template Literals, `filter`/`map`/`reduce`, Destructuring, DOM Events)
- **Git & GitHub** (Branching, structured commits, conflict resolution, Pull Request workflow)

## Learning Outcomes
- Writing clean, accessible, W3C-valid HTML5 structures.
- Combining 1D Flexbox alignment with 2D CSS Grid page layouts.
- Refactoring legacy ES5 JavaScript into maintainable ES6+ code and building dynamic UI components.
- Designing mobile-first interfaces that scale smoothly from `320px` mobile screens to `1200px+` desktop displays.
- Managing multi-day internship deliverables cleanly using Git branches, meaningful commits, and GitHub Pull Requests.
