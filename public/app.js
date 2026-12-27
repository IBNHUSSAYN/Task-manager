const taskForm = document.getElementById("taskForm");
const taskList = document.getElementById("taskList");

// Fetch and display tasks
async function loadTasks() {
    try {
        const response = await fetch("/api/tasks");

        if (!response.ok) {
            throw new Error("Unable to load tasks");
        }

        const tasks = await response.json();

        taskList.replaceChildren();

        tasks.forEach(task => {
            const taskElement = document.createElement("div");
            taskElement.className = `task ${task.completed ? "completed" : ""}`;

            const info = document.createElement("div");
            info.className = "task-info";

            const title = document.createElement("h3");
            title.textContent = task.title;

            const description = document.createElement("p");
            description.textContent = task.description || "";

            info.append(title, description);

            const actions = document.createElement("div");
            actions.className = "task-actions";

            const completeButton = document.createElement("button");
            completeButton.className = "complete-btn";
            completeButton.textContent = task.completed ? "Undo" : "Complete";
            completeButton.addEventListener("click", () => {
                updateTask(task.id, !task.completed);
            });

            const deleteButton = document.createElement("button");
            deleteButton.className = "delete-btn";
            deleteButton.textContent = "Delete";
            deleteButton.addEventListener("click", () => {
                deleteTask(task.id);
            });

            actions.append(completeButton, deleteButton);
            taskElement.append(info, actions);
            taskList.appendChild(taskElement);
        });

    } catch (error) {
        taskList.textContent = error.message;
    }
}

// Add a new task
taskForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const title = document.getElementById("title").value;
    const description = document.getElementById("description").value;

    try {
        const response = await fetch("/api/tasks", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ title, description })
        });

        if (!response.ok) {
            throw new Error("Unable to add task");
        }

        taskForm.reset();
        loadTasks();

    } catch (error) {
        alert(error.message);
    }
});

// Update task status
async function updateTask(id, completed) {
    try {
        const response = await fetch(`/api/tasks/${id}`, {
            method: "PATCH",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ completed })
        });

        if (!response.ok) {
            throw new Error("Unable to update task");
        }

        loadTasks();

    } catch (error) {
        alert(error.message);
    }
}

// Delete task
async function deleteTask(id) {
    if (!confirm("Are you sure you want to delete this task?")) {
        return;
    }

    try {
        const response = await fetch(`/api/tasks/${id}`, {
            method: "DELETE"
        });

        if (!response.ok) {
            throw new Error("Unable to delete task");
        }

        loadTasks();

    } catch (error) {
        alert(error.message);
    }
}

// Load tasks when the page opens
loadTasks();