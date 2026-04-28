const mongoose = require("mongoose");

const taskSchema = new mongoose.Schema({
  userId: String,
  title: String,
  description: String,
  category: String,
  status: String,
  deadline: String,
  priority: Number,
  createdAt: String,
});

module.exports = mongoose.model("Task", taskSchema);