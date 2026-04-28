import { useDispatch, useSelector } from "react-redux";
import {
  addTask,
  deleteTask,
  updateStatus,
  recalculatePriorities,
  syncTasks,
} from "./taskSlice";

import { useState, useEffect } from "react";
import Navbar from "../../components/Navbar";
import API from "../../api";

import {
  Container,
  TextField,
  Button,
  Card,
  CardContent,
  Typography,
} from "@mui/material";

export default function TaskPage() {
  const dispatch = useDispatch();
  const tasks = useSelector((state) => state.tasks.tasks);

  const [form, setForm] = useState({
    title: "",
    description: "",
    category: "",
    deadline: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // ✅ FETCH TASKS FROM BACKEND
  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const res = await API.get("/tasks");
        dispatch(syncTasks(res.data));
      } catch (err) {
        console.log(err);
      }
    };

    fetchTasks();
  }, [dispatch]);

  // ✅ CREATE TASK (BACKEND)
  const createTask = async () => {
    if (!form.title || !form.deadline) return;

    try {
      const res = await API.post("/tasks", {
        ...form,
        status: "Pending",
      });

      dispatch(addTask(res.data));
      dispatch(recalculatePriorities());

      setForm({
        title: "",
        description: "",
        category: "",
        deadline: "",
      });
    } catch (err) {
      console.log(err);
    }
  };

  // ✅ DELETE TASK
  const handleDelete = async (id) => {
    try {
      await API.delete(`/tasks/${id}`);
      dispatch(deleteTask(id));
    } catch (err) {
      console.log(err);
    }
  };

  // ✅ UPDATE STATUS
  const handleComplete = async (id) => {
    try {
      const res = await API.put(`/tasks/${id}`, {
        status: "Completed",
      });

      dispatch(updateStatus(res.data));
    } catch (err) {
      console.log(err);
    }
  };

  // 🔥 AUTO PRIORITY UPDATE
  useEffect(() => {
    const interval = setInterval(() => {
      dispatch(recalculatePriorities());
    }, 5000);

    return () => clearInterval(interval);
  }, [dispatch]);

  return (
    <>
      <Navbar />

      <Container maxWidth="md" style={{ marginTop: "30px" }}>
        <Typography variant="h4">Real Task Manager 🚀</Typography>

        <TextField
          fullWidth
          name="title"
          label="Title"
          margin="normal"
          value={form.title}
          onChange={handleChange}
        />

        <TextField
          fullWidth
          name="description"
          label="Description"
          margin="normal"
          value={form.description}
          onChange={handleChange}
        />

        <TextField
          fullWidth
          name="category"
          label="Category"
          margin="normal"
          value={form.category}
          onChange={handleChange}
        />

        <TextField
          fullWidth
          type="date"
          name="deadline"
          margin="normal"
          value={form.deadline}
          onChange={handleChange}
        />

        <Button
          variant="contained"
          onClick={createTask}
          style={{ marginTop: "10px" }}
        >
          Add Task
        </Button>

        {tasks.map((task) => {
          const isOverdue = new Date(task.deadline) < new Date();

          return (
            <Card
              key={task._id}
              style={{
                marginTop: "15px",
                background: isOverdue
                  ? "#ffebee"
                  : task.priority > 70
                  ? "#fff3e0"
                  : "#ffffff",
              }}
            >
              <CardContent>
                <Typography variant="h6">{task.title}</Typography>
                <Typography>{task.description}</Typography>
                <Typography>Category: {task.category}</Typography>
                <Typography>Status: {task.status}</Typography>
                <Typography>Deadline: {task.deadline}</Typography>
                <Typography>🔥 Priority: {task.priority}</Typography>

                {isOverdue && (
                  <Typography color="error">⚠ Overdue</Typography>
                )}

                <Button onClick={() => handleComplete(task._id)}>
                  Complete
                </Button>

                <Button
                  color="error"
                  onClick={() => handleDelete(task._id)}
                >
                  Delete
                </Button>
              </CardContent>
            </Card>
          );
        })}
      </Container>
    </>
  );
}