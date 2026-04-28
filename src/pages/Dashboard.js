import { useSelector } from "react-redux";
import Navbar from "../components/Navbar";

import {
  Container,
  Card,
  CardContent,
  Typography,
  Grid,
} from "@mui/material";

export default function Dashboard() {
  const tasks = useSelector((state) => state.tasks.tasks);

  const total = tasks.length;

  const completed = tasks.filter(
    (t) => t.status === "Completed"
  ).length;

  const pending = tasks.filter(
    (t) => t.status !== "Completed"
  ).length;

  // 🔥 TASKS DONE TODAY
  const today = new Date().toDateString();

  const todayCompleted = tasks.filter(
    (t) =>
      t.status === "Completed" &&
      new Date(t.createdAt).toDateString() === today
  ).length;

  // 🔥 MOST USED CATEGORY
  const categoryCount = {};
  tasks.forEach((t) => {
    if (!categoryCount[t.category]) {
      categoryCount[t.category] = 0;
    }
    categoryCount[t.category]++;
  });

  let mostUsedCategory = "N/A";
  let max = 0;

  for (let cat in categoryCount) {
    if (categoryCount[cat] > max) {
      max = categoryCount[cat];
      mostUsedCategory = cat;
    }
  }

  return (
    <>
      <Navbar />

      <Container maxWidth="md" style={{ marginTop: "30px" }}>
        <Typography variant="h4" gutterBottom>
          Productivity Dashboard 📊
        </Typography>

        <Grid container spacing={2}>
          <Grid item xs={6}>
            <Card>
              <CardContent>
                <Typography>Total Tasks</Typography>
                <Typography variant="h5">{total}</Typography>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={6}>
            <Card>
              <CardContent>
                <Typography>Completed</Typography>
                <Typography variant="h5">{completed}</Typography>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={6}>
            <Card>
              <CardContent>
                <Typography>Pending</Typography>
                <Typography variant="h5">{pending}</Typography>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={6}>
            <Card>
              <CardContent>
                <Typography>Done Today</Typography>
                <Typography variant="h5">{todayCompleted}</Typography>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12}>
            <Card>
              <CardContent>
                <Typography>
                  Most Active Category
                </Typography>
                <Typography variant="h5">
                  {mostUsedCategory}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Container>
    </>
  );
}