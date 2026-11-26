
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  items: [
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
  ],
};

const tasksSlice = createSlice({
  name: "tasks",

  initialState,

  reducers: {
    // CREATE TASK
    addTask: (state, action) => {
      state.items.push(action.payload);
    },

    // UPDATE TASK
    updateTask: (state, action) => {
      const updatedTask = action.payload;

      const index = state.items.findIndex(
        (task) => task.id === updatedTask.id
      );

      if (index !== -1) {
        state.items[index] = {
          ...state.items[index],
          ...updatedTask,
        };
      }
    },

    // DELETE TASK
    deleteTask: (state, action) => {
      state.items = state.items.filter(
        (task) => task.id !== action.payload
      );
    },

    // CHANGE TASK STATUS
    updateTaskStatus: (state, action) => {
      const { id, status } = action.payload;

      const task = state.items.find(
        (task) => task.id === id
      );

      if (task) {
        task.status = status;
      }
    },
  },
});

export const {
  addTask,
  updateTask,
  deleteTask,
  updateTaskStatus,
} = tasksSlice.actions;

export default tasksSlice.reducer;
