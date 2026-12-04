// Part 1: DOM references and application state
const body = document.getElementById("records-body");
const emptyMessage = document.getElementById("empty-message");
const courseSelect = document.getElementById("filter-course");
const sortSelect = document.getElementById("sort-by");

let records = [...sampleData];
const view = { course: "all", sort: "newest" };

// Part 2: sorting and visible records
const sorters = {
  newest: (a, b) => b.date.localeCompare(a.date),
  highest: (a, b) => percent(b.obtained, b.total) - percent(a.obtained, a.total),
  lowest: (a, b) => percent(a.obtained, a.total) - percent(b.obtained, b.total),
  course: (a, b) => a.course.localeCompare(b.course) || a.type.localeCompare(b.type)
};

function visibleRecords() {
  const filtered = view.course === "all"
    ? [...records]
    : records.filter((record) => record.course === view.course);

  return filtered.sort(sorters[view.sort]);
}

// Part 3: safe DOM helpers and rendering
function makeCell(value) {
  const cell = document.createElement("td");
  cell.textContent = String(value);
  return cell;
}

function renderRow(record) {
  const row = document.createElement("tr");
  const percentage = percent(record.obtained, record.total);
  const grade = letterGrade(percentage);

  row.append(
    makeCell(record.date),
    makeCell(record.course),
    makeCell(record.type),
    makeCell(`${record.obtained} / ${record.total}`),
    makeCell(`${Math.round(percentage)}%`)
  );

  const gradeCell = document.createElement("td");
  const gradeBadge = document.createElement("span");
  gradeBadge.className = `grade-badge grade-${grade.toLowerCase()}`;
  gradeBadge.textContent = grade;
  gradeCell.append(gradeBadge);
  row.append(gradeCell);

  const actionCell = document.createElement("td");
  const removeButton = document.createElement("button");
  removeButton.type = "button";
  removeButton.className = "remove-button";
  removeButton.textContent = "Remove";
  removeButton.setAttribute("aria-label", `Remove ${record.type} record for ${record.course}`);
  removeButton.dataset.recordId = record.id;
  actionCell.append(removeButton);
  row.append(actionCell);

  return row;
}

function renderStats() {
  const stats = summarise(records);
  document.getElementById("stat-count").textContent = stats.count;
  document.getElementById("stat-average").textContent = `${stats.average.toFixed(1)}%`;
  document.getElementById("stat-passed").textContent = `${stats.passed} / ${stats.count}`;

  const bestElement = document.getElementById("stat-best");
  const bestDetailElement = document.getElementById("stat-best-detail");
  if (stats.best) {
    const bestPercentage = percent(stats.best.obtained, stats.best.total);
    bestElement.textContent = `${Math.round(bestPercentage)}%`;
    bestDetailElement.textContent = `${stats.best.course} ${stats.best.type}`;
  } else {
    bestElement.textContent = "—";
    bestDetailElement.textContent = "";
  }
}

function renderCourseOptions() {
  const selectedCourse = view.course;
  courseSelect.replaceChildren();

  const allOption = document.createElement("option");
  allOption.value = "all";
  allOption.textContent = "All courses";
  courseSelect.append(allOption);

  [...new Set(records.map((record) => record.course))].forEach((course) => {
    const option = document.createElement("option");
    option.value = course;
    option.textContent = course;
    courseSelect.append(option);
  });

  if (selectedCourse !== "all" && ![...courseSelect.options].some((option) => option.value === selectedCourse)) {
    view.course = "all";
  }
  courseSelect.value = view.course;
}

function render() {
  renderStats();
  renderCourseOptions();
  const currentRecords = visibleRecords();
  body.replaceChildren(...currentRecords.map(renderRow));
  emptyMessage.hidden = currentRecords.length > 0;
}

// Part 4: filter and sort events
courseSelect.addEventListener("change", () => {
  view.course = courseSelect.value;
  render();
});

sortSelect.addEventListener("change", () => {
  view.sort = sortSelect.value;
  render();
});

// ===== TASK 5: form code goes below this line =====

const form = document.getElementById("record-form");
const formMessage = document.getElementById("form-message");
const fields = {
  course: form.elements.course,
  type: form.elements.type,
  obtained: form.elements.obtained,
  total: form.elements.total,
  date: form.elements.date
};

function showError(field, message) {
  document.getElementById(`${field.name}-error`).textContent = message;
  field.setAttribute("aria-invalid", message ? "true" : "false");
}

function nextId() {
  return records.reduce((maximum, record) => Math.max(maximum, record.id), 0) + 1;
}

Object.values(fields).forEach((field) => {
  field.addEventListener("blur", () => {
    const message = rules[field.name](field.value);
    showError(field, message);
  });
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  formMessage.textContent = "";

  const data = Object.fromEntries(new FormData(form));
  const errors = validateRecord(data);

  Object.values(fields).forEach((field) => {
    showError(field, errors[field.name] || "");
  });

  const firstInvalidField = Object.values(fields).find((field) => errors[field.name]);
  if (firstInvalidField) {
    firstInvalidField.focus();
    return;
  }

  records.push({
    id: nextId(),
    course: data.course.trim().toUpperCase(),
    type: data.type,
    obtained: Number(data.obtained),
    total: Number(data.total),
    date: data.date
  });

  form.reset();
  Object.values(fields).forEach((field) => showError(field, ""));
  formMessage.textContent = "Record added.";
  render();
});

// ===== TASK 6: storage and data tools go below this line =====

render();
