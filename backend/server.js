const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

// Middleware
app.use(cors({ origin: "*" }));
app.use(express.json());

// MongoDB Connection
mongoose.connect("mongodb://127.0.0.1:27017/taskdb")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));


// Task Schema
const taskSchema = new mongoose.Schema({
    name: String,
    description: String,
    status: {
        type: String,
        default: "Pending"
    }
});

const Task = mongoose.model("Task", taskSchema);


// Add Task
app.post("/tasks", async (req, res) => {
    try{
        const task = new Task(req.body);
        await task.save();
        res.json(task);
    }
    catch(error){
        res.status(500).json(error);
    }
});


// Get Tasks
app.get("/tasks", async (req, res) => {
    try{
        const tasks = await Task.find();
        res.json(tasks);
    }
    catch(error){
        res.status(500).json(error);
    }
});


// Delete Task
app.delete("/tasks/:id", async (req, res) => {
    try{
        await Task.findByIdAndDelete(req.params.id);
        res.json({message:"Task deleted"});
    }
    catch(error){
        res.status(500).json(error);
    }
});


// Start Server
const PORT = 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});