# Day 3 – Modern JavaScript (ES6+) (`JavaScript ES6+ Student Dashboard`)

## 1. Project Overview
This project is the **Day 3** practical assignment for the **Week-1-Cynaris** Full Stack Development Internship. It implements an interactive **Student Performance Dashboard** using **Vanilla JavaScript (ES6+)**, **HTML5**, and **CSS3**, demonstrating ES5-to-ES6+ refactoring, array methods (`filter()`, `map()`, `reduce()`), object and array destructuring, and DOM event listeners.

## 2. Technologies Used
- **HTML5** – Semantic structure for header, summary cards, filter controls, student records, methods demo, and footer.
- **CSS3** – Responsive CSS Grid & Flexbox layout, variables, and hover transitions.
- **Vanilla JavaScript (ES6+)** – No external libraries, frameworks, or backend required.

## 3. Project Folder Structure
```text
Day-3/
├── index.html
├── styles.css
├── script.js
├── README.md
└── screenshots/
```

## 4. ES5 to ES6+ Refactoring
In `script.js`, traditional ES5 helper functions (`getPerformanceLabel` and `formatStudentGreeting`) are shown alongside their refactored ES6+ implementations:
- **`let` and `const` instead of `var`**: `const` is used for constants, array datasets, DOM references, and arrow functions; `let` is used for active filter state variables (`currentSearchQuery`, `currentCourse`, `currentMarksFilter`) that change when the user interacts with the page.
- **Arrow Functions**: Replaced traditional `function` declarations with arrow function syntax (`=>`).
- **Template Literals**: Replaced `+` string concatenation with backtick template literals (`` `${name} (${course}) scored ${marks}% - ${status}` ``).
- **Default Parameters**: Added `passThreshold = DEFAULT_PASS_MARKS` in `getPerformanceLabel`.

## 5. Array Methods: `filter()`, `map()`, and `reduce()`
Using the local `students` dataset (9 students with `id`, `name`, `age`, `course`, and `marks`):
- **`filter()`**:
  - `filterStudentsByCourse()` filters students by selected course.
  - `filterStudentsByMarks()` filters students by performance tiers (`85+`, `75+`, `60+`, `below 60`).
- **`map()`**:
  - `extractStudentNames()` returns an array of student names.
  - `transformStudentInfo()` converts each student object into a summary object containing `id`, `summaryText`, and `gradeStatus`.
- **`reduce()`**:
  - `calculateTotalMarks()` sums all student marks starting from `0`.
  - `calculateAverageMarks()` divides the `reduce()` total by the student count to compute the rounded average.

## 6. Object and Array Destructuring
- **Object Destructuring**: Extracts `id`, `name`, `age`, `course`, and `marks` directly from student objects (`const { id, name, age, course, marks } = student;`) inside `getHighlightedStudentDetails()` and `renderStudentRecords()`.
- **Array Destructuring**: Extracts top ranked student names by position (`const [firstPlace, secondPlace, ...remainingNames] = allNames;`) inside `getTopTwoStudentNames()`.

## 7. Event Listeners and Interactive Features
The Student Performance Dashboard updates dynamically using three DOM event types:
- **`input`** (`#search-input`): Filters students live by name as the user types.
- **`change`** (`#course-filter`, `#marks-filter`): Filters records when a course or marks range is selected.
- **`click`** (`#top-performers-btn`, `#reset-filters-btn`): Quick-filters to students scoring `85+` or resets all search/filter controls back to default.

Summary cards (**Total Students**, **Average Marks**, **Available Courses**) and the **Student Records** grid recalculate automatically after every interaction.

## 8. How to Run Locally
1. Open the `Week-1-Cynaris/Day-3/` folder.
2. Double-click `index.html` to open it directly in Chrome, Edge, or Firefox (no server or build step needed).
3. Test searching, filtering by course/marks, clicking **Top Scorers (85+)** and **Reset Filters**, and resizing the browser window for desktop, tablet, and mobile layouts.
