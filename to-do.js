let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let currentFilter = "all";

const taskInput = document.getElementById("taskInput");
const dueDate = document.getElementById("dueDate");
const taskList = document.getElementById("taskList");
const searchInput = document.getElementById("searchInput");

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function updateStats() {
    const completed = tasks.filter(t => t.completed).length;

    document.getElementById("total").textContent = tasks.length;
    document.getElementById("completed").textContent = completed;
    document.getElementById("pending").textContent =
        tasks.length - completed;
}

function addTask() {

    const text = taskInput.value.trim();

    if (!text) {
        alert("Please enter a task!");
        return;
    }

    tasks.push({
        id: Date.now(),
        text,
        completed: false,
        dueDate: dueDate.value
    });

    taskInput.value = "";
    dueDate.value = "";

    saveTasks();
    renderTasks();
}

function deleteTask(id) {
    tasks = tasks.filter(task => task.id !== id);
    saveTasks();
    renderTasks();
}

function editTask(id) {

    const task = tasks.find(t => t.id === id);

    const newText = prompt(
        "Edit Task",
        task.text
    );

    if (newText && newText.trim()) {
        task.text = newText.trim();
        saveTasks();
        renderTasks();
    }
}

function toggleTask(id) {

    const task = tasks.find(t => t.id === id);

    task.completed = !task.completed;

    saveTasks();
    renderTasks();
}

function setFilter(type) {
    currentFilter = type;
    renderTasks();
}

function renderTasks() {

    taskList.innerHTML = "";

    const search = searchInput.value.toLowerCase();

    let filtered = tasks.filter(task =>
        task.text.toLowerCase().includes(search)
    );

    if (currentFilter === "completed") {
        filtered = filtered.filter(t => t.completed);
    }

    if (currentFilter === "pending") {
        filtered = filtered.filter(t => !t.completed);
    }

    filtered.forEach(task => {

        const li = document.createElement("li");

        li.innerHTML = `
        <div class="task-info">
            <input type="checkbox"
                ${task.completed ? "checked" : ""}
                onchange="toggleTask(${task.id})">

            <span class="${task.completed ? "completed" : ""}">
                ${task.text}
            </span>

            ${
                task.dueDate
                ? `<span class="small">
                    📅 ${new Date(task.dueDate).toLocaleString()}
                   </span>`
                : ""
            }
        </div>

        <div class="actions">
            <button class="edit"
                onclick="editTask(${task.id})">
                Edit
            </button>

            <button class="delete"
                onclick="deleteTask(${task.id})">
                Delete
            </button>
        </div>
        `;

        taskList.appendChild(li);
    });

    updateStats();
}

document.getElementById("addBtn")
.addEventListener("click", addTask);

searchInput.addEventListener("input", renderTasks);

document.getElementById("clearAll")
.addEventListener("click", () => {

    if(confirm("Delete all tasks?")){
        tasks = [];
        saveTasks();
        renderTasks();
    }
});

if(localStorage.getItem("theme") === "dark"){
    document.body.classList.add("dark");
}

document.getElementById("darkModeBtn")
.addEventListener("click", () => {

    document.body.classList.toggle("dark");

    localStorage.setItem(
        "theme",
        document.body.classList.contains("dark")
        ? "dark"
        : "light"
    );
});

taskInput.addEventListener("keypress", e => {
    if(e.key === "Enter"){
        addTask();
    }
});

renderTasks();