import test from "node:test";
import assert from "node:assert/strict";
import {
  addTask,
  toggleTask,
  deleteTask,
  filterTasks,
  countActive,
} from "../src/tasks.js";

// Test that addTask trims the title and creates an active task.
test("addTask adds a new task with trimmed title", () => {
  const result = addTask([], "  Write CI workflow  ");

  assert.equal(result.length, 1);
  assert.equal(result[0].title, "Write CI workflow");
  assert.equal(result[0].completed, false);
  assert.ok(result[0].id);
});

// Test that addTask ignores blank or whitespace-only titles.
test("addTask ignores empty or whitespace-only titles", () => {
  const initial = [{ id: "1", title: "Existing task", completed: false }];

  assert.deepEqual(addTask(initial, ""), initial);
  assert.deepEqual(addTask(initial, "   "), initial);
});

// Test that addTask safely handles non-string titles.
test("addTask ignores non-string titles", () => {
  const initial = [];

  assert.deepEqual(addTask(initial, null), initial);
  assert.deepEqual(addTask(initial, undefined), initial);
});

// Test that toggleTask flips the completed flag for the matching task.
test("toggleTask flips completed state for matching id", () => {
  const initial = [
    { id: "1", title: "Run tests", completed: false },
    { id: "2", title: "Run lint", completed: true },
  ];

  const toggledOnce = toggleTask(initial, "1");
  assert.equal(toggledOnce[0].completed, true);
  assert.equal(toggledOnce[1].completed, true);

  const toggledTwice = toggleTask(toggledOnce, "1");
  assert.equal(toggledTwice[0].completed, false);
});

// Test that toggleTask leaves the list unchanged for an unknown id.
test("toggleTask leaves tasks unchanged for unknown id", () => {
  const initial = [{ id: "1", title: "Run tests", completed: false }];
  const result = toggleTask(initial, "missing-id");

  assert.deepEqual(result, initial);
});

// Test that deleteTask removes only the task with the matching id.
test("deleteTask removes the task with matching id", () => {
  const initial = [
    { id: "1", title: "Task one", completed: false },
    { id: "2", title: "Task two", completed: true },
  ];

  const result = deleteTask(initial, "1");
  assert.equal(result.length, 1);
  assert.equal(result[0].id, "2");
});

// Test that deleteTask leaves the list unchanged for an unknown id.
test("deleteTask leaves tasks unchanged for unknown id", () => {
  const initial = [{ id: "1", title: "Task one", completed: false }];
  const result = deleteTask(initial, "unknown-id");

  assert.deepEqual(result, initial);
});

// Test that filterTasks filters by all, active, and completed.
test("filterTasks filters tasks by all, active, and completed", () => {
  const sample = [
    { id: "1", title: "Active one", completed: false },
    { id: "2", title: "Done one", completed: true },
    { id: "3", title: "Active two", completed: false },
  ];

  assert.equal(filterTasks(sample, "all").length, 3);
  assert.deepEqual(
    filterTasks(sample, "active").map((t) => t.id),
    ["1", "3"]
  );
  assert.deepEqual(
    filterTasks(sample, "completed").map((t) => t.id),
    ["2"]
  );
});

// Test that filterTasks returns all tasks when given an unknown filter name.
test("filterTasks defaults to returning all tasks for unknown filter", () => {
  const sample = [
    { id: "1", title: "Active one", completed: false },
    { id: "2", title: "Done one", completed: true },
  ];

  assert.deepEqual(filterTasks(sample, "invalid-filter"), sample);
});

// Test that countActive counts only incomplete tasks.
test("countActive returns the number of incomplete tasks", () => {
  const sample = [
    { id: "1", title: "One", completed: false },
    { id: "2", title: "Two", completed: true },
    { id: "3", title: "Three", completed: false },
  ];

  assert.equal(countActive(sample), 2);
  assert.equal(countActive([]), 0);
});

