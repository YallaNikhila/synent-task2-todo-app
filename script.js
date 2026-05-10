let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// Display Tasks
function displayTasks() {
    let list = document.getElementById("taskList");
    list.innerHTML = "";

    tasks.forEach((task, index) => {
        let li = document.createElement("li");

        if (task.completed) li.classList.add("completed");

        li.innerHTML = `
            <div>
                <strong>${task.text}</strong><br>
                <small>${task.date || ""}</small>
            </div>
            <div>
                <button onclick="toggleComplete(${index})">✔</button>
                <button onclick="deleteTask(${index})">❌</button>
            </div>
        `;

        list.appendChild(li);
    });

    updateCount();
}

// Add Task
function addTask() {
    let text = document.getElementById("taskInput").value.trim();
    let date = document.getElementById("dueDate").value;

    if (text === "") return;

    tasks.push({ text, date, completed: false });
    localStorage.setItem("tasks", JSON.stringify(tasks));

    document.getElementById("taskInput").value = "";
    document.getElementById("dueDate").value = "";

    displayTasks();
}

// Delete Task
function deleteTask(index) {
    tasks.splice(index, 1);
    localStorage.setItem("tasks", JSON.stringify(tasks));
    displayTasks();
}

// Complete Task
function toggleComplete(index) {
    tasks[index].completed = !tasks[index].completed;
    localStorage.setItem("tasks", JSON.stringify(tasks));
    displayTasks();
}

// Task Counter
function updateCount() {
    document.getElementById("taskCount").innerText = tasks.length + " Tasks";
}

// Theme Toggle
function toggleTheme() {
    document.body.classList.toggle("dark");
    document.body.classList.toggle("light");

    let theme = document.body.classList.contains("dark") ? "dark" : "light";
    localStorage.setItem("theme", theme);
}

// Load Theme
function loadTheme() {
    let saved = localStorage.getItem("theme") || "dark";
    document.body.classList.add(saved);
}

// Enter Key
document.getElementById("taskInput").addEventListener("keypress", function(e) {
    if (e.key === "Enter") addTask();
});

// Init
loadTheme();
displayTasks();