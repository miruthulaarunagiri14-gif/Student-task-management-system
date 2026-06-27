// ================================
// Student Task Management System
// Part 1 - Variables & Add Task
// ================================

// Get Elements
const taskName = document.getElementById("taskName");
const subject = document.getElementById("subject");
const deadline = document.getElementById("deadline");
const priority = document.getElementById("priority");
const category = document.getElementById("category");
const description = document.getElementById("description");

const addBtn = document.getElementById("addBtn");

const taskList = document.getElementById("taskList");

const totalTasks = document.getElementById("totalTasks");
const completedTasks = document.getElementById("completedTasks");
const pendingTasks = document.getElementById("pendingTasks");

const progressBar = document.getElementById("progressBar");
const progressText = document.getElementById("progressText");

const search = document.getElementById("search");

// Local Storage
let tasks = JSON.parse(localStorage.getItem("studentTasks")) || [];

// Add Task
addBtn.addEventListener("click", addTask);

function addTask() {

    if (
        taskName.value === "" ||
        subject.value === "" ||
        deadline.value === ""
    ) {
        alert("Please fill all required fields.");
        return;
    }

    const task = {

        id: Date.now(),

        taskName: taskName.value,

        subject: subject.value,

        deadline: deadline.value,

        priority: priority.value,

        category: category.value,

        description: description.value,

        completed: false

    };

    tasks.push(task);

    saveTasks();

    clearForm();

    displayTasks();

}

// Save Local Storage
function saveTasks() {

    localStorage.setItem(
        "studentTasks",
        JSON.stringify(tasks)
    );

}

// Clear Form
function clearForm() {

    taskName.value = "";
    subject.value = "";
    deadline.value = "";
    priority.value = "High";
    category.value = "Assignment";
    description.value = "";

}
// ================================
// Part 2 - Display Tasks
// ================================

function displayTasks() {

    taskList.innerHTML = "";

    let completed = 0;

    tasks.forEach((task) => {

        if (task.completed) {
            completed++;
        }

        let priorityColor = "#16a34a";

        if (task.priority === "High") {
            priorityColor = "#dc2626";
        } else if (task.priority === "Medium") {
            priorityColor = "#f59e0b";
        }

        const card = document.createElement("div");

        card.className = "task-card";

        if (task.completed) {
            card.style.opacity = "0.7";
            card.style.borderLeft = "6px solid green";
        }

        card.innerHTML = `
            <h3>${task.taskName}</h3>

            <p><strong>📚 Subject:</strong> ${task.subject}</p>

            <p><strong>📅 Deadline:</strong> ${task.deadline}</p>

            <p>
                <strong>🔥 Priority:</strong>
                <span style="color:${priorityColor};font-weight:bold;">
                    ${task.priority}
                </span>
            </p>

            <p><strong>📂 Category:</strong> ${task.category}</p>

            <p>${task.description}</p>

            <div class="task-actions">

                <button class="complete-btn"
                onclick="toggleComplete(${task.id})">

                ${task.completed ? "Completed" : "Complete"}

                </button>

                <button class="delete-btn"
                onclick="deleteTask(${task.id})">

                Delete

                </button>

            </div>
        `;

        taskList.appendChild(card);

    });

    totalTasks.innerHTML = tasks.length;

    completedTasks.innerHTML = completed;

    pendingTasks.innerHTML = tasks.length - completed;

    let progress = 0;

    if (tasks.length > 0) {

        progress = Math.round((completed / tasks.length) * 100);

    }

    progressBar.value = progress;

    progressText.innerHTML = progress + "% Completed";

}

displayTasks();
// ================================
// Part 3 - Complete & Delete Task
// ================================

// Complete Task
function toggleComplete(id) {

    tasks = tasks.map((task) => {

        if (task.id === id) {

            task.completed = !task.completed;

        }

        return task;

    });

    saveTasks();

    displayTasks();

}

// Delete Task
function deleteTask(id) {

    const confirmDelete = confirm("Are you sure you want to delete this task?");

    if (!confirmDelete) {

        return;

    }

    tasks = tasks.filter((task) => task.id !== id);

    saveTasks();

    displayTasks();

}
// ================================
// Part 4 - Search & Final
// ================================

// Search Task
search.addEventListener("keyup", function () {

    const value = search.value.toLowerCase();

    const cards = document.querySelectorAll(".task-card");

    cards.forEach((card) => {

        const text = card.innerText.toLowerCase();

        if (text.includes(value)) {

            card.style.display = "block";

        } else {

            card.style.display = "none";

        }

    });

});

// Load Tasks
window.onload = function () {

    displayTasks();

};
