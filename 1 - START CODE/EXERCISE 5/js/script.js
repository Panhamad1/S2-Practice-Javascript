// ----------------------------------------------------------------------------
// DATA
// ----------------------------------------------------------------------------

let tasks = [];

// ----------------------------------------------------------------------------
// CREATE TASK LIST CONTAINER (JS ONLY - NO HTML CHANGE)
// ----------------------------------------------------------------------------

const row = document.querySelector(".row");

// create a container where tasks will be displayed
const taskList = document.createElement("div");
taskList.id = "taskList";

// insert it AFTER the form
row.appendChild(taskList);

// ----------------------------------------------------------------------------
// FUNCTIONS
// ----------------------------------------------------------------------------

// Display tasks on the DOM
function displayTasks(tasksToDisplay) {
  // Remove old tasks
  taskList.innerHTML = "";

  tasksToDisplay.forEach(task => {
    const div = document.createElement("div");
    div.className = "item";
    div.textContent = task.description;

    // Priority color
    if (task.priority === 1) {
      div.style.backgroundColor = "red";
    } else {
      div.style.backgroundColor = "grey";
    }

    taskList.appendChild(div);
  });
}

// Add a new task
function addItem() {
  const descriptionInput = document.getElementById("description");
  const prioritySelect = document.getElementById("priority");

  const description = descriptionInput.value.trim();
  const priority = prioritySelect.value === "High" ? 1 : 0;

  if (description === "") return;

  // Create task object
  const task = {
    description: description,
    priority: priority
  };

  // Add task to array
  tasks.push(task);

  // Update DOM
  displayTasks(tasks);

  // Clear input
  descriptionInput.value = "";
}

// ----------------------------------------------------------------------------
// MAIN
// ----------------------------------------------------------------------------

// Add task button
const addButton = document.getElementById("addButton");
addButton.addEventListener("click", addItem);

// Create filter buttons (JS ONLY)
const showHighBtn = document.createElement("button");
showHighBtn.textContent = "Show only the important tasks";

const showLowBtn = document.createElement("button");
showLowBtn.textContent = "Show the tasks that are not important";

const showAllBtn = document.createElement("button");
showAllBtn.textContent = "Show all the tasks";

// Add buttons to DOM
row.appendChild(showHighBtn);
row.appendChild(showLowBtn);
row.appendChild(showAllBtn);

// Filter logic
showHighBtn.addEventListener("click", () => {
  displayTasks(tasks.filter(task => task.priority === 1));
});

showLowBtn.addEventListener("click", () => {
  displayTasks(tasks.filter(task => task.priority === 0));
});

showAllBtn.addEventListener("click", () => {
  displayTasks(tasks);
});
