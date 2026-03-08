import Task from "./task.js";

const API = "http://localhost:5000/tasks";

const nameInput = document.getElementById("name");
const descInput = document.getElementById("description");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

addBtn.addEventListener("click", addTask);


// Add Task
async function addTask() {

    const name = nameInput.value;
    const description = descInput.value;

    if (!name) {
        alert("Please enter task name");
        return;
    }

    const task = new Task(name, description);

    await fetch(API, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(task)
    });

    nameInput.value = "";
    descInput.value = "";

    loadTasks();
}


// Load Tasks
async function loadTasks() {

    const response = await fetch(API);
    const tasks = await response.json();

    taskList.innerHTML = "";

    tasks.forEach(task => {

        // ES6 destructuring
        const { _id, name, description, status } = task;

        const li = document.createElement("li");

        li.className = "list-group-item d-flex justify-content-between align-items-center";

        li.innerHTML = `
            <span>
                <b>${name}</b> - ${description} (${status})
            </span>

            <button 
                class="btn btn-danger btn-sm"
                onclick="deleteTask('${_id}')">
                Delete
            </button>
        `;

        taskList.appendChild(li);

    });

}


// Delete Task
window.deleteTask = async function(id) {

    await fetch(`${API}/${id}`, {
        method: "DELETE"
    });

    loadTasks();

}


// Load tasks when page loads
loadTasks();