import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../../api";

import {
  TextField,
  Button,
  Container,
  Paper,
  Typography,
} from "@mui/material";

export default function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const handleRegister = async () => {
    try {
      await API.post("/auth/register", form);
      alert("Registered successfully");
      navigate("/");
    } catch (err) {
      console.log(err);
      alert("Registration failed");
    }
  };

  return (
    <Container maxWidth="sm" style={{ marginTop: "100px" }}>
      <Paper elevation={5} style={{ padding: "30px", borderRadius: "12px" }}>
        <Typography variant="h4" align="center" gutterBottom>
          Create Account 🚀
        </Typography>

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
          size="large"
          style={{ marginTop: "20px" }}
          onClick={handleRegister}
        >
          Register
        </Button>

        <Button
          fullWidth
          onClick={() => navigate("/")}
          style={{ marginTop: "10px" }}
        >
          Already have an account? Login
        </Button>
      </Paper>
    </Container>
  );
}