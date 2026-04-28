import { createSlice } from "@reduxjs/toolkit";

const calculatePriority = (task) => {
  const now = new Date();
  const deadline = new Date(task.deadline);

  const diffHours = (deadline - now) / (1000 * 60 * 60);

  if (diffHours < 0) return 100;
  if (diffHours < 24) return 80;
  if (diffHours < 48) return 60;
  if (diffHours < 72) return 40;

  return 20;
};

const saveToStorage = (tasks) => {
  localStorage.setItem("tasks", JSON.stringify(tasks));
};

const loadFromStorage = () => {
  const data = localStorage.getItem("tasks");
  return data ? JSON.parse(data) : [];
};

const initialState = {
  tasks: loadFromStorage(),
};

const taskSlice = createSlice({
  name: "tasks",
  initialState,
  reducers: {
    addTask: (state, action) => {
      const task = {
        ...action.payload,
        createdAt: new Date().toISOString(),
      };

      task.priority = calculatePriority(task);
      state.tasks.push(task);

      saveToStorage(state.tasks);
    },

    deleteTask: (state, action) => {
      state.tasks = state.tasks.filter(t => t.id !== action.payload);
      saveToStorage(state.tasks);
    },

    updateStatus: (state, action) => {
      const task = state.tasks.find(t => t._id === action.payload._id);
      if (task) task.status = action.payload.status;

      saveToStorage(state.tasks);
    },

    recalculatePriorities: (state) => {
      state.tasks.forEach(task => {
        task.priority = calculatePriority(task);
      });

      state.tasks.sort((a, b) => {
        if (b.priority === a.priority) {
          return new Date(a.createdAt) - new Date(b.createdAt);
        }
        return b.priority - a.priority;
      });

      saveToStorage(state.tasks);
    },

    // 🔥 SYNC ACTION
    syncTasks: (state, action) => {
      state.tasks = action.payload;
    },
  },
});

export const {
  addTask,
  deleteTask,
  updateStatus,
  recalculatePriorities,
  syncTasks,
} = taskSlice.actions;

export default taskSlice.reducer;