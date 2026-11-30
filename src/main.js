import "./style.css";
import {
  addTask,
  toggleTask,
  deleteTask,
  filterTasks,
  countActive,
} from "./tasks.js";

const STORAGE_KEY = "github-actions-demo.tasks";

let tasks = loadTasks();
let currentFilter = "all";

const taskForm = document.querySelector("#task-form");
const taskInput = document.querySelector("#task-input");
const taskList = document.querySelector("#task-list");
const emptyState = document.querySelector("#empty-state");
const taskCounter = document.querySelector("#task-counter");
const filterButtons = document.querySelectorAll(".filter-tab");

// Load saved tasks from localStorage, returning an empty list if none exist.
function loadTasks() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

// Save the current task list to localStorage as JSON.
function saveTasks(nextTasks) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(nextTasks));
}

// Format the active task counter text cleanly for singular or plural counts.
function formatCounter(activeCount) {
  const label = activeCount === 1 ? "task" : "tasks";
  return `${activeCount} ${label} left`;
}

// Create an inline SVG element for the checkbox checkmark or delete icon.
function createSvgIcon(kind) {
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("fill", "none");
  svg.setAttribute("stroke", "currentColor");
  svg.setAttribute("stroke-linecap", "round");
  svg.setAttribute("stroke-linejoin", "round");
  svg.setAttribute("aria-hidden", "true");

  if (kind === "check") {
    svg.setAttribute("stroke-width", "3");
    const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
    path.setAttribute("d", "M5 13l4 4L19 7");
    svg.appendChild(path);
    return svg;
  }

  svg.setAttribute("stroke-width", "2");
  const lines = [
    "M3 6h18",
    "M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2",
    "M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6",
  ];
  for (const d of lines) {
    const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
    path.setAttribute("d", d);
    svg.appendChild(path);
  }
  return svg;
}

// Build a DOM list item representing a single task with toggle and delete buttons.
function createTaskElement(task) {
  const item = document.createElement("li");
  item.className = task.completed ? "task-item is-completed" : "task-item";

  const label = document.createElement("label");
  label.className = "task-label";

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.className = "task-checkbox";
  checkbox.checked = task.completed;
  checkbox.setAttribute("aria-label", `Mark "${task.title}" as completed`);
  checkbox.addEventListener("change", () => handleToggleTask(task.id));

  const checkboxVisual = document.createElement("span");
  checkboxVisual.className = "checkbox-box";
  checkboxVisual.appendChild(createSvgIcon("check"));

  const title = document.createElement("span");
  title.className = "task-title";
  title.textContent = task.title;

  const deleteButton = document.createElement("button");
  deleteButton.type = "button";
  deleteButton.className = "delete-button";
  deleteButton.setAttribute("aria-label", `Delete "${task.title}"`);
  deleteButton.appendChild(createSvgIcon("trash"));
  deleteButton.addEventListener("click", () => handleDeleteTask(task.id));

  label.append(checkbox, checkboxVisual, title);
  item.append(label, deleteButton);
  return item;
}

// Render the filtered task list, counter, active filter tab, and empty state.
function render() {
  const visibleTasks = filterTasks(tasks, currentFilter);
  const activeCount = countActive(tasks);

  taskCounter.textContent = formatCounter(activeCount);
  taskList.replaceChildren(...visibleTasks.map(createTaskElement));
  emptyState.hidden = visibleTasks.length > 0;

  for (const button of filterButtons) {
    const isActive = button.dataset.filter === currentFilter;
    button.classList.toggle("is-active", isActive);
    button.setAttribute("aria-selected", String(isActive));
  }
}

// Add a task from the input field when the form is submitted.
function handleAddTask(event) {
  event.preventDefault();
  const nextTasks = addTask(tasks, taskInput.value);
  if (nextTasks === tasks) {
    taskInput.value = "";
    taskInput.focus();
    return;
  }

  tasks = nextTasks;
  saveTasks(tasks);
  taskInput.value = "";
  taskInput.focus();
  render();
}

// Toggle a task's completion status and persist the updated list.
function handleToggleTask(id) {
  tasks = toggleTask(tasks, id);
  saveTasks(tasks);
  render();
}

// Delete a task by id and persist the updated list.
function handleDeleteTask(id) {
  tasks = deleteTask(tasks, id);
  saveTasks(tasks);
  render();
}

// Switch the active task filter when a filter pill is clicked.
function handleFilterClick(event) {
  const selected = event.currentTarget.dataset.filter;
  if (!selected || selected === currentFilter) {
    return;
  }

  currentFilter = selected;
  render();
}

taskForm.addEventListener("submit", handleAddTask);
for (const button of filterButtons) {
  button.addEventListener("click", handleFilterClick);
}

render();

