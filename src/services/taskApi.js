
let tasks = [
  {
    id: "1",
    title: "Build login page",
    description: "Create a responsive login page",
    status: "In Progress",
    createdAt: 1000,
  },
  {
    id: "2",
    title: "Create dashboard",
    description: "Build the main dashboard UI",
    status: "To Do",
    createdAt: 2000,
  },
  {
    id: "3",
    title: "Test registration form",
    description: "Check form validation",
    status: "Completed",
    createdAt: 3000,
  },
];

const API_URL = import.meta.env.VITE_API_URL;

console.log(API_URL);

// GET ALL TASKS
export async function getTasks() {
  return [...tasks];
}

// CREATE TASK
export async function createTask(newTask) {
  tasks = [...tasks, newTask];
  return newTask;
}

// UPDATE TASK
export async function updateTask(updatedTask) {
  tasks = tasks.map((task) =>
    task.id === updatedTask.id
      ? { ...task, ...updatedTask }
      : task
  );

  return updatedTask;
}

// DELETE TASK
export async function deleteTask(taskId) {
  tasks = tasks.filter((task) => task.id !== taskId);

  return taskId;
}
