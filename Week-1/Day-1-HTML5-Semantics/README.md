# Day 1 – HTML5 Semantic Structure (`HTML5 Semantic Learning Hub`)

## Overview
This project is part of the **Week-1-Cynaris** Full Stack Development Internship practical assignments. It demonstrates a clean, valid, accessible, and SEO-friendly webpage built using pure **HTML5 semantic markup** without external frameworks or stylesheets.

## Project Structure
```text
Day-1-HTML5/
├── index.html
├── README.md
└── screenshots/
```

## Implemented Features

### 1. Semantic HTML5 Elements
The page structure uses standard HTML5 landmark and content-sectioning elements instead of generic `<div>` containers:
- `<header>`: Displays the site title, tagline, and primary navigation.
- `<nav>`: Groups primary navigation links and external resource links.
- `<main>`: Wraps the central, unique content of the page.
- `<article>`: Contains the self-contained tutorial explaining HTML5 semantic elements.
- `<section>`: Organizes related subtopics (Essential Structural Elements, Important HTML5 Concepts, Accessibility & SEO, and Quick Checklist).
- `<aside>`: Provides supplementary learning resources alongside the main article.
- `<footer>`: Displays copyright details and a back-to-main-content link.
- Additional semantic elements: `<time>`, `<figure>`, `<figcaption>`, and `<dl>` / `<dt>` / `<dd>`.

### 2. Accessibility (ARIA Labels & Roles)
- `aria-label` is applied to `<nav>` landmarks (`"Primary Navigation"`, `"External Reference Links"`), `<aside>` (`"Additional Learning Resources"`), and the key concept note box.
- `aria-labelledby` links `<article>`, `<section>`, and `<figure>` elements directly to their visible heading/caption IDs.
- `role="note"` is added to the key concept callout box to clarify its supplementary role for assistive technologies.
- Native HTML5 landmarks (`<header>`, `<nav>`, `<main>`, `<aside>`, `<footer>`) already map to implicit ARIA landmark roles (`banner`, `navigation`, `main`, `complementary`, `contentinfo`), avoiding redundant-role warnings in W3C validation.

### 3. SEO Meta Tags
Inside `<head>`:
- `<meta charset="UTF-8">` for character encoding.
- `<meta name="viewport" content="width=device-width, initial-scale=1.0">` for responsive scaling.
- `<meta name="description" content="...">` for search engine snippets.
- `<meta name="keywords" content="...">` and `<meta name="author" content="...">`.
- `<title>HTML5 Semantic Learning Hub</title>` for browser tabs and search results.

## How to Run Locally
1. Open the `Day-1-HTML5` folder.
2. Double-click `index.html` or right-click and choose **Open with** your preferred web browser (Chrome, Edge, Firefox).
3. Alternatively, open `index.html` using VS Code's **Live Server** extension.

## W3C Validation & Screenshot
1. Open the [W3C Markup Validation Service](https://validator.w3.org/).
2. Choose **Validate by File Upload** (or **Validate by Direct Input**).
3. Upload `Day-1-HTML5/index.html` and click **Check**.
4. Confirm the result shows **0 errors** (and 0 warnings).
5. Save the validation screenshot inside `Day-1-HTML5/screenshots/` (for example, `w3c-validation-zero-errors.png`).
