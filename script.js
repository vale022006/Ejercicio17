let tasks = [];

const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

// Añadir tarea
function addTask() {
    const text = taskInput.value.trim();
    if (text === "") return;

    tasks.push({
        description: text,
        completed: false
    });

    taskInput.value = "";
    renderTasks();
}

// Renderizar lista completa
function renderTasks() {
    taskList.innerHTML = "";

    // Ordenar: primero pendientes, luego completadas
    const pending = tasks.filter(t => !t.completed);
    const done = tasks.filter(t => t.completed);
    const ordered = [...pending, ...done];

    ordered.forEach((task, index) => {
        const li = document.createElement("li");
        li.className = "task";
        if (task.completed) li.classList.add("completed");

        // Checkbox
        const checkbox = document.createElement("div");
        checkbox.className = "checkbox";
        if (task.completed) checkbox.classList.add("checked");
        checkbox.onclick = () => toggleTask(task);

        // Texto
        const textSpan = document.createElement("span");
        textSpan.className = "text";
        textSpan.textContent = task.description;

        // Botón eliminar
        const del = document.createElement("span");
        del.className = "delete";
        del.textContent = "🗑️";
        del.onclick = () => deleteTask(task);

        li.appendChild(checkbox);
        li.appendChild(textSpan);
        li.appendChild(del);

        taskList.appendChild(li);
    });
}

// Cambiar estado completado
function toggleTask(task) {
    task.completed = !task.completed;
    renderTasks();
}

// Eliminar tarea
function deleteTask(task) {
    tasks = tasks.filter(t => t !== task);
    renderTasks();
}

// Eventos
addBtn.onclick = addTask;

taskInput.addEventListener("keypress", e => {
    if (e.key === "Enter") addTask();
});