const $ = document.querySelector.bind(document);
const $$ = document.querySelectorAll.bind(document);

const addBtn = $(".add-btn");
const modalClose = $(".modal-close");
const btnSecondary = $(".btn-secondary");
const addTaskModal = $("#addTaskModal");
const todoAppForm = $(".todo-app-form");
const btnPrimary = $(".btn-primary");

const taskTitle = $("#taskTitle");
const taskDescription = $("#taskDescription");
const taskCategory = $("#taskCategory");
const taskPriority = $("#taskPriority");
const startTime = $("#startTime");
const endTime = $("#endTime")
const taskDate = $("#taskDate");
const taskColor = $("#taskColor");

const todoTasks = [];

addBtn.onclick = function () {
    
    addTaskModal.className = "modal-overlay show";
    
    setTimeout(function() {
        taskTitle.focus()
    }, 30);
}

function closeModal () {
    addTaskModal.className = "modal-overlay"
}

modalClose.onclick = closeModal;
btnSecondary.onclick = closeModal;

todoAppForm.onsubmit = function (event) {
    event.preventDefault();
    
    const newTask = {};

    newTask.title = taskTitle.value;
    newTask.description = taskDescription.value;
    newTask.category = taskCategory.value;
    newTask.priority = taskPriority.value;
    newTask.startTime = startTime.value;
    newTask.endTime = endTime.value;
    newTask.date = taskDate.value;
    newTask.color = taskColor.value;
    newTask.isCompleted = false;

    todoTasks.unshift(newTask);
    todoAppForm.reset();
    closeModal();
    renderTasks();
    
}

function renderTasks () {
    const html = todoTasks.map(
        (task) =>
            `<div class="task-card ${task.color} ${task.isCompleted ? "completed" : ""} bis_skin_checked="1">
                <div class="task-header" bis_skin_checked="1">
                    <h3 class="task-title">${task.title}</h3>
                    <button class="task-menu">
                        <i class="fa-solid fa-ellipsis fa-icon"></i>
                        <div class="dropdown-menu" bis_skin_checked="1">
                            <div class="dropdown-item" bis_skin_checked="1">
                                <i class="fa-solid fa-pen-to-square fa-icon"></i>
                                Edit
                            </div>
                            <div class="dropdown-item complete" bis_skin_checked="1">
                                <i class="fa-solid fa-check fa-icon"></i>
                                Mark as Complete
                            </div>
                            <div class="dropdown-item delete" bis_skin_checked="1">
                                <i class="fa-solid fa-trash fa-icon"></i>
                                Delete
                            </div>
                        </div>
                    </button>
                </div>
                <p class="task-description">${task.description}</p>
                <div class="task-time" bis_skin_checked="1">${task.startTime} - ${task.endTime}</div>
            </div>`
        
    ).join("");
    const taskGrid = $(".task-grid");
    taskGrid.innerHTML = html;
}
