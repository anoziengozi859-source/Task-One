const tasks = [
  {
    id: 1,
    title: "Design Homepage",
    priority: "High",
    status: "todo",
    dueDate: "Dec 24, 2026",
  },
  {
    id: 2,
    title: "Create Wireframes",
    priority: "Medium",
    status: "todo",
    dueDate: "Dec 26, 2026",
  },
  {
    id: 3,
    title: "Build Navigation",
    priority: "High",
    status: "in-progress",
    dueDate: "Dec 27, 2026",
  },
  {
    id: 4,
    title: "Style Task Cards",
    priority: "Low",
    status: "in-progress",
    dueDate: "Dec 28, 2026",
  },
  {
    id: 5,
    title: "Create Project Folder",
    priority: "Low",
    status: "done",
    dueDate: "Dec 19, 2026",
  },
  {
    id: 6,
    title: "Set Up HTML Structure",
    priority: "Medium",
    status: "done",
    dueDate: "Dec 20, 2026",
  },
];

function render() {
  const columns = document.querySelectorAll(".column");

  columns.forEach(function (column) {
    const status = column.dataset.status;

    const taskCount = column.querySelector(".task-count");

    const oldTasks = column.querySelectorAll(".task-card");

    oldTasks.forEach(function (task) {
      task.remove();
    });

    const filteredTasks = tasks.filter(function (task) {
      return task.status === status;
    });

    taskCount.textContent = filteredTasks.length;

    filteredTasks.forEach(function (task) {
      const taskCard = document.createElement("div");

      taskCard.className = "task-card";

      taskCard.innerHTML = `
  <h4 class="task-title">${task.title}</h4>

  <span class="priority priority-${task.priority.toLowerCase()}">
    ${task.priority}
  </span>

  <p class="due-date">Due: ${task.dueDate}</p>

  <button class="move-left" data-id="${task.id}">Move Left</button>

  <button class="move-right" data-id="${task.id}">Move Right</button>

  <button class="delete-task" data-id="${task.id}">Delete</button>
`;

      column.appendChild(taskCard);
    });
  });
}

render();

const form = document.querySelector(".task-form");
const titleInput = document.querySelector(".task-form input");
const priorityInput = document.querySelector(".task-form select");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const title = titleInput.value;
  const priority = priorityInput.value;

  if (title === "" || priority === "") {
    alert("Please enter a task title and select a priority");
    return;
  }

  const newTask = {
    id: Date.now(),
    title: title,
    priority: priority,
    status: "todo",
    dueDate: "No date",
  };

  tasks.push(newTask);

  render();

  titleInput.value = "";
  priorityInput.value = "";
});

const board = document.querySelector(".board");

board.addEventListener("click", function (event) {
  const id = Number(event.target.dataset.id);

  if (event.target.classList.contains("move-left")) {
    const task = tasks.find(function (task) {
      return task.id === id;
    });

    if (task.status === "in-progress") {
      task.status = "todo";
    } else if (task.status === "done") {
      task.status = "in-progress";
    }

    render();
  }

  if (event.target.classList.contains("move-right")) {
    const task = tasks.find(function (task) {
      return task.id === id;
    });

    if (task.status === "todo") {
      task.status = "in-progress";
    } else if (task.status === "in-progress") {
      task.status = "done";
    }

    render();
  }
  if (event.target.classList.contains("delete-task")) {
    const confirmDelete = confirm("Are you sure you want to delete this task?");

    if (confirmDelete) {
      const taskIndex = tasks.findIndex(function (task) {
        return task.id === id;
      });

      tasks.splice(taskIndex, 1);

      render();
    }
  }
});
