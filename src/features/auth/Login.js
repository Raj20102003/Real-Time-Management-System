import { useDispatch } from "react-redux";
import { login } from "./authSlice";
import { useNavigate } from "react-router-dom";
import API from "../../api";

import {
  TextField,
  Button,
  Container,
  Paper,
  Typography,
} from "@mui/material";
import { useState } from "react";

export default function Login() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const handleLogin = async () => {
    try {
      const res = await API.post("/auth/login", form);

      localStorage.setItem("token", res.data.token);
      dispatch(login(res.data));

      navigate("/tasks");
    } catch (err) {
      alert("Login failed");
    }
  };

  return (
    <Container maxWidth="sm" style={{ marginTop: "100px" }}>
      <Paper elevation={5} style={{ padding: "30px" }}>
        <Typography variant="h4">Login</Typography>

        <TextField
          fullWidth
          label="Email"
          margin="normal"
          onChange={(e) =>
            setForm({ ...form, email: e.target.value })
          }
        />

        <TextField
          fullWidth
          label="Password"
          type="password"
          margin="normal"
          onChange={(e) =>
            setForm({ ...form, password: e.target.value })
          }
        />

        <Button
          fullWidth
          variant="contained"
          onClick={handleLogin}
          style={{ marginTop: "20px" }}
        >
          Login
        </Button>

        <Button
          fullWidth
          onClick={() => navigate("/register")}
          style={{ marginTop: "10px" }}
        >
          Don’t have an account? Register
        </Button>
      </Paper>
    </Container>
  );
}