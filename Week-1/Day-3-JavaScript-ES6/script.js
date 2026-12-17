/* ==========================================================================
   WEEK-1-CYNARIS | DAY 3: MODERN JAVASCRIPT (ES6+)
   File: script.js
   Contents:
     - Practical Task 1: Refactoring ES5 to ES6+
     - Practical Task 2: Array Methods (filter, map, reduce)
     - Practical Task 3: Object and Array Destructuring
     - Practical Task 4: Interactive Student Performance Dashboard
   ========================================================================== */

/* ==========================================================================
   SAMPLE STUDENT DATASET (Local JavaScript Array of Objects)
   Each student contains: id, name, age, course, marks
   ========================================================================== */
const students = [
  { id: "STU-101", name: "Aarav Sharma", age: 21, course: "Full Stack Web Dev", marks: 92 },
  { id: "STU-102", name: "Priya Nair", age: 20, course: "Frontend React", marks: 88 },
  { id: "STU-103", name: "Rohan Verma", age: 22, course: "Backend Node.js", marks: 76 },
  { id: "STU-104", name: "Ananya Iyer", age: 21, course: "UI/UX Design", marks: 84 },
  { id: "STU-105", name: "Kabir Mehta", age: 23, course: "Full Stack Web Dev", marks: 58 },
  { id: "STU-106", name: "Sneha Kulkarni", age: 20, course: "Frontend React", marks: 95 },
  { id: "STU-107", name: "Vikram Joshi", age: 22, course: "Backend Node.js", marks: 67 },
  { id: "STU-108", name: "Meera Krishnan", age: 21, course: "UI/UX Design", marks: 79 },
  { id: "STU-109", name: "Aditya Rao", age: 24, course: "Full Stack Web Dev", marks: 54 }
];

/* ==========================================================================
   PRACTICAL TASK 1: REFACTOR ES5 TO ES6+
   --------------------------------------------------------------------------
   ORIGINAL ES5 CODE (Before Refactoring):

     var passThreshold = 60;

     function getPerformanceLabel(marks) {
       var label = "";
       if (marks >= 85) {
         label = "Distinction";
       } else if (marks >= passThreshold) {
         label = "Pass";
       } else {
         label = "Needs Improvement";
       }
       return label;
     }

     function formatStudentGreeting(student) {
       var status = getPerformanceLabel(student.marks);
       return student.name + " (" + student.course + ") scored " +
              student.marks + "% - " + status;
     }

   REFACTORED ES6+ CHANGES EXPLAINED:
     1. Replaced `var` with `const` (for values that are not reassigned)
        and `let` (only when reassignment is needed).
     2. Converted traditional `function` declarations into concise arrow functions.
     3. Replaced `+` string concatenation with ES6 template literals (`...${}...`).
     4. Added default parameter values (`passThreshold = 60`) and object destructuring.
   ========================================================================== */

const DEFAULT_PASS_MARKS = 60;

// Arrow function replacing traditional ES5 function + const instead of var
const getPerformanceLabel = (marks, passThreshold = DEFAULT_PASS_MARKS) => {
  if (marks >= 85) {
    return "Distinction";
  }
  if (marks >= passThreshold) {
    return "Pass";
  }
  return "Needs Improvement";
};

// Arrow function + object destructuring + template literal replacing concatenation
const formatStudentGreeting = ({ name, course, marks }) => {
  const status = getPerformanceLabel(marks);
  return `${name} (${course}) scored ${marks}% - ${status}`;
};

/* ==========================================================================
   PRACTICAL TASK 2: ARRAY METHODS (filter, map, reduce)
   ========================================================================== */

// 1A. filter() - Filter students based on their course
const filterStudentsByCourse = (studentList, selectedCourse) => {
  if (selectedCourse === "all") {
    return studentList;
  }
  return studentList.filter((student) => student.course === selectedCourse);
};

// 1B. filter() - Filter students based on their marks
const filterStudentsByMarks = (studentList, marksOption) => {
  switch (marksOption) {
    case "85-plus":
      return studentList.filter((student) => student.marks >= 85);
    case "75-plus":
      return studentList.filter((student) => student.marks >= 75);
    case "60-plus":
      return studentList.filter((student) => student.marks >= 60);
    case "below-60":
      return studentList.filter((student) => student.marks < 60);
    default:
      return studentList;
  }
};

// 2A. map() - Extract only student names into a new array
const extractStudentNames = (studentList) =>
  studentList.map((student) => student.name);

// 2B. map() - Transform student objects into a simplified summary format
const transformStudentInfo = (studentList) =>
  studentList.map((student) => ({
    id: student.id,
    summaryText: formatStudentGreeting(student),
    gradeStatus: getPerformanceLabel(student.marks)
  }));

// 3A. reduce() - Calculate the total marks across a list of students
const calculateTotalMarks = (studentList) =>
  studentList.reduce((total, student) => total + student.marks, 0);

// 3B. reduce() - Calculate the average marks (rounded to 1 decimal place)
const calculateAverageMarks = (studentList) => {
  if (studentList.length === 0) {
    return 0;
  }
  const totalMarks = calculateTotalMarks(studentList);
  return Number((totalMarks / studentList.length).toFixed(1));
};

// Helper using Set + spread syntax to collect unique course names
const getUniqueCourses = (studentList) => [
  ...new Set(studentList.map((student) => student.course))
];

/* ==========================================================================
   PRACTICAL TASK 3: OBJECT AND ARRAY DESTRUCTURING
   ========================================================================== */

// Object Destructuring Example:
// Extracts named properties (`name`, `age`, `course`, `marks`) directly
// from a student object instead of writing `student.name`, `student.age`, etc.
const getHighlightedStudentDetails = (student) => {
  const { name, age, course, marks } = student;
  return `${name}, Age ${age}, enrolled in ${course} with ${marks}% marks.`;
};

// Array Destructuring Example:
// Extracts elements from an array by their index position into separate variables.
// The rest syntax (`...remainingNames`) collects the remaining items into a new array.
const getTopTwoStudentNames = (studentList) => {
  const sortedByMarks = [...studentList].sort((a, b) => b.marks - a.marks);
  const allNames = extractStudentNames(sortedByMarks);

  const [firstPlace = "N/A", secondPlace = "N/A", ...remainingNames] = allNames;
  return { firstPlace, secondPlace, remainingCount: remainingNames.length };
};

/* ==========================================================================
   PRACTICAL TASK 4: INTERACTIVE STUDENT PERFORMANCE DASHBOARD
   ========================================================================== */

// `let` variables store filter values that get reassigned on user interaction
let currentSearchQuery = "";
let currentCourse = "all";
let currentMarksFilter = "all";

// Combines name search, course filter, and marks filter using ES6+ methods
const getFilteredStudents = () => {
  const query = currentSearchQuery.trim().toLowerCase();

  // Filter by course first, then by marks, then by searched student name
  const courseMatches = filterStudentsByCourse(students, currentCourse);
  const marksMatches = filterStudentsByMarks(courseMatches, currentMarksFilter);

  return marksMatches.filter((student) =>
    student.name.toLowerCase().includes(query)
  );
};

// Helper to choose badge CSS class based on marks
const getMarksBadgeClass = (marks) => {
  if (marks >= 85) {
    return "marks-high";
  }
  if (marks >= 60) {
    return "marks-medium";
  }
  return "marks-low";
};

// Populate the Course dropdown dynamically from the dataset
const populateCourseDropdown = (courseSelect) => {
  const courses = getUniqueCourses(students);
  courses.forEach((course) => {
    const option = document.createElement("option");
    option.value = course;
    option.textContent = course;
    courseSelect.appendChild(option);
  });
};

// Update the 3 Summary Cards dynamically
const updateSummaryCards = (filteredStudents) => {
  const totalStudentsEl = document.getElementById("total-students");
  const averageMarksEl = document.getElementById("average-marks");
  const totalCoursesEl = document.getElementById("total-courses");
  const countBadgeEl = document.getElementById("records-count-badge");

  const totalCount = filteredStudents.length;
  const averageMarks = calculateAverageMarks(filteredStudents);
  const availableCoursesCount = getUniqueCourses(students).length;

  totalStudentsEl.textContent = totalCount;
  averageMarksEl.textContent = `${averageMarks}%`;
  totalCoursesEl.textContent = availableCoursesCount;
  countBadgeEl.textContent = `Showing ${totalCount} ${totalCount === 1 ? "student" : "students"}`;
};

// Render Student Record Cards dynamically using Object Destructuring
const renderStudentRecords = (filteredStudents) => {
  const container = document.getElementById("students-container");
  const emptyState = document.getElementById("empty-state");

  container.innerHTML = "";

  if (filteredStudents.length === 0) {
    emptyState.classList.remove("hidden");
    return;
  }

  emptyState.classList.add("hidden");

  filteredStudents.forEach((student) => {
    // Object Destructuring to extract student properties cleanly
    const { id, name, age, course, marks } = student;
    const performanceLabel = getPerformanceLabel(marks);
    const badgeClass = getMarksBadgeClass(marks);

    const card = document.createElement("article");
    card.className = "student-card";

    card.innerHTML = `
      <div class="student-card-top">
        <div>
          <span class="student-id">${id}</span>
          <h3 class="student-name">${name}</h3>
        </div>
        <span class="marks-badge ${badgeClass}">${marks}%</span>
      </div>
      <div class="student-details">
        <p><strong>Age:</strong> ${age} years</p>
        <p><strong>Course:</strong> ${course}</p>
        <p><strong>Status:</strong> ${performanceLabel}</p>
      </div>
      <p class="student-summary-line">${formatStudentGreeting(student)}</p>
    `;

    container.appendChild(card);
  });
};

// Render the "JavaScript Methods Section" demonstrating Tasks 1, 2, and 3
const renderMethodsDemonstration = () => {
  const methodsOutput = document.getElementById("methods-output");

  // Task 2 demonstrations
  const fullStackStudents = filterStudentsByCourse(students, "Full Stack Web Dev");
  const highScorers = filterStudentsByMarks(students, "85-plus");
  const allNames = extractStudentNames(students);
  const transformedSample = transformStudentInfo(students.slice(0, 3));
  const datasetTotalMarks = calculateTotalMarks(students);
  const datasetAverageMarks = calculateAverageMarks(students);

  // Task 3 demonstrations (Object & Array Destructuring)
  const highlightedDetails = getHighlightedStudentDetails(students[0]);
  const { firstPlace, secondPlace, remainingCount } = getTopTwoStudentNames(students);

  methodsOutput.innerHTML = `
    <article class="method-card">
      <h3>1. filter() Results</h3>
      <p>Filters records by course and marks threshold without mutating the original array.</p>
      <ul class="method-list">
        <li><strong>Full Stack Web Dev students:</strong> ${extractStudentNames(fullStackStudents).join(", ")}</li>
        <li><strong>High Scorers (85+ marks):</strong> ${extractStudentNames(highScorers).join(", ")}</li>
      </ul>
    </article>

    <article class="method-card">
      <h3>2. map() Results</h3>
      <p>Extracts specific properties or transforms each student into a new display format.</p>
      <ul class="method-list">
        <li><strong>Extracted Names (${allNames.length}):</strong> ${allNames.slice(0, 5).join(", ")}...</li>
        <li><strong>Transformed Sample:</strong> ${transformedSample[0].summaryText}</li>
      </ul>
    </article>

    <article class="method-card">
      <h3>3. reduce() Results</h3>
      <p>Aggregates the entire dataset into single summary metrics.</p>
      <ul class="method-list">
        <li><strong>Total Marks (All ${students.length} Students):</strong> ${datasetTotalMarks}</li>
        <li><strong>Overall Dataset Average:</strong> ${datasetAverageMarks}%</li>
      </ul>
    </article>

    <article class="method-card">
      <h3>4. Destructuring &amp; ES6+ Refactor</h3>
      <p>Uses object/array destructuring, arrow functions, and template literals.</p>
      <ul class="method-list">
        <li><strong>Object Destructuring:</strong> ${highlightedDetails}</li>
        <li><strong>Array Destructuring:</strong> 1st: ${firstPlace}, 2nd: ${secondPlace} (+${remainingCount} others)</li>
      </ul>
    </article>
  `;
};

// Re-compute filtered list and update UI
const updateDashboard = () => {
  const filteredStudents = getFilteredStudents();
  updateSummaryCards(filteredStudents);
  renderStudentRecords(filteredStudents);
};

// Initialize dashboard & attach DOM event listeners (`input`, `change`, `click`)
const initDashboard = () => {
  const searchInput = document.getElementById("search-input");
  const courseFilter = document.getElementById("course-filter");
  const marksFilter = document.getElementById("marks-filter");
  const resetFiltersBtn = document.getElementById("reset-filters-btn");
  const topPerformersBtn = document.getElementById("top-performers-btn");

  populateCourseDropdown(courseFilter);
  renderMethodsDemonstration();
  updateDashboard();

  // `input` event: live search as the user types a student name
  searchInput.addEventListener("input", (event) => {
    currentSearchQuery = event.target.value;
    updateDashboard();
  });

  // `change` event: filter when the course dropdown changes
  courseFilter.addEventListener("change", (event) => {
    currentCourse = event.target.value;
    updateDashboard();
  });

  // `change` event: filter when the marks dropdown changes
  marksFilter.addEventListener("change", (event) => {
    currentMarksFilter = event.target.value;
    updateDashboard();
  });

  // `click` event: quick filter for top performers (85+)
  topPerformersBtn.addEventListener("click", () => {
    currentMarksFilter = "85-plus";
    marksFilter.value = "85-plus";
    updateDashboard();
  });

  // `click` event: reset all search and filter controls
  resetFiltersBtn.addEventListener("click", () => {
    currentSearchQuery = "";
    currentCourse = "all";
    currentMarksFilter = "all";

    searchInput.value = "";
    courseFilter.value = "all";
    marksFilter.value = "all";

    updateDashboard();
  });
};

// Run initialization in browser environments once DOM is ready
if (typeof document !== "undefined") {
  document.addEventListener("DOMContentLoaded", initDashboard);
}

// Export functions when running automated Node.js verification tests
if (typeof module !== "undefined" && module.exports) {
  module.exports = {
    students,
    getPerformanceLabel,
    formatStudentGreeting,
    filterStudentsByCourse,
    filterStudentsByMarks,
    extractStudentNames,
    transformStudentInfo,
    calculateTotalMarks,
    calculateAverageMarks,
    getUniqueCourses,
    getHighlightedStudentDetails,
    getTopTwoStudentNames
  };
}
