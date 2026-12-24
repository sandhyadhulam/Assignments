let tasks = JSON.parse(localStorage.getItem("myTasks"))
/* || [
    { id: 1, text: "Learn HTML", completed: true },
    { id: 2, text: "Practice CSS", completed: true },
    { id: 3, text: "Build JavaScript Projects", completed: false },
    { id: 4, text: "Revise DOM Manipulation", completed: false }
];*/
const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

const totalTasks = document.getElementById("totalTasks");
const completedTasks = document.getElementById("completedTasks");
const emptyMessage = document.getElementById("emptyMessage");

function saveTasks() {
    localStorage.setItem("myTasks", JSON.stringify(tasks));
}

function displayTasks() {

    taskList.innerHTML = "";

    tasks.forEach(function(task) {

        const taskItem = document.createElement("div");

        taskItem.className = "task-item";

        if (task.completed) {
            taskItem.classList.add("completed");
        }

        const taskLeft = document.createElement("div");
        taskLeft.className = "task-left";
        const checkbox = document.createElement("input");

        checkbox.type = "checkbox";
        checkbox.className = "form-check-input task-checkbox";
        checkbox.checked = task.completed;

        checkbox.addEventListener("change", function() {
            toggleTask(task.id);
        });

        const taskText = document.createElement("span");

        taskText.className = "task-text";
        taskText.textContent = task.text;

        taskLeft.appendChild(checkbox);
        taskLeft.appendChild(taskText);

        const deleteButton = document.createElement("button");

        deleteButton.className = "delete-btn";
        deleteButton.innerHTML = '<i class="bi bi-trash3"></i>';
        deleteButton.type = "button";
        deleteButton.setAttribute("aria-label", "Delete task");

        deleteButton.addEventListener("click", function() {
            deleteTask(task.id);
        });

        taskItem.appendChild(taskLeft);
        taskItem.appendChild(deleteButton);

        taskList.appendChild(taskItem);

    });

    updateCounters();

    if (tasks.length === 0) {
        emptyMessage.style.display = "block";
    } else {
        emptyMessage.style.display = "none";
    }

}

taskForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const taskValue = taskInput.value.trim();

    if (taskValue === "") {
        alert("Please enter a task!");
        return;
    }

    const newTask = {
        id: Date.now(),
        text: taskValue,
        completed: false
    };

    tasks.push(newTask);

    saveTasks();

    displayTasks();

    taskInput.value = "";

    taskInput.focus();

});
function toggleTask(id) {

    tasks = tasks.map(function(task) {

        if (task.id === id) {
            task.completed = !task.completed;
        }

        return task;

    });

    saveTasks();

    displayTasks();

}

function deleteTask(id) {

    tasks = tasks.filter(function(task) {
        return task.id !== id;
    });

    saveTasks();

    displayTasks();

}
function updateCounters() {

    const total = tasks.length;

    const completed = tasks.filter(function(task) {
        return task.completed;
    }).length;

    totalTasks.textContent = total;

    completedTasks.textContent = completed;

}

displayTasks();
