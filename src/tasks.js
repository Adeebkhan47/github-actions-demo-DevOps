// Add a new task with a trimmed title, or ignore empty input.
export function addTask(tasks, title) {
  const cleanTitle = typeof title === "string" ? title.trim() : "";
  if (!cleanTitle) {
    return tasks;
  }

  const newTask = {
    id: crypto.randomUUID(),
    title: cleanTitle,
    completed: false,
  };

  return [...tasks, newTask];
}

// Toggle the completed status of the task matching the given id.
export function toggleTask(tasks, id) {
  return tasks.map((task) =>
    task.id === id ? { ...task, completed: !task.completed } : task
  );
}

// Remove the task matching the given id from the list.
export function deleteTask(tasks, id) {
  return tasks.filter((task) => task.id !== id);
}

// Return tasks matching the selected filter: "all", "active", or "completed".
export function filterTasks(tasks, filter) {
  if (filter === "active") {
    return tasks.filter((task) => !task.completed);
  }
  if (filter === "completed") {
    return tasks.filter((task) => task.completed);
  }
  return tasks;
}

// Count how many tasks are not yet completed.
export function countActive(tasks) {
  return tasks.filter((task) => !task.completed).length;
}

