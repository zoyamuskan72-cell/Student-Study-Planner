// Select the form and task list
let taskForm = document.querySelector("form");
let taskList = document.getElementById("task-list");

// Retrieve previously saved tasks
let tasks = [];

try {
    let savedTasks = JSON.parse(localStorage.getItem("studyTasks"));

    if (Array.isArray(savedTasks)) {
        tasks = savedTasks;
    }

} catch (error) {
    console.error(
        "Error loading saved tasks. Please check your Local Storage data.",
        error
    );
}


// ==========================================
// UPDATE DASHBOARD STATISTICS
// ==========================================

function updateDashboardStats() {

    let total = tasks.length;

    let completed = tasks.filter(function(task) {
        return task.completed === true;
    }).length;

    let pending = total - completed;

    // Get today's date
    let currentDate = new Date();

    let year = currentDate.getFullYear();
    let month = String(currentDate.getMonth() + 1).padStart(2, "0");
    let day = String(currentDate.getDate()).padStart(2, "0");

    let today = year + "-" + month + "-" + day;

    // Calculate overdue tasks
    let overdue = tasks.filter(function(task) {
        return !task.completed && task.date < today;
    }).length;

    // Calculate completion percentage
    let percentage = total === 0
        ? 0
        : Math.round((completed / total) * 100);

    // Display statistics
    document.getElementById("total-tasks").textContent = total;

    document.getElementById("pending-tasks").textContent = pending;

    document.getElementById("completed-tasks").textContent = completed;

    document.getElementById("overdue-tasks").textContent = overdue;

    document.getElementById("completion-percentage").textContent =
        percentage + "%";

}


// ==========================================
// UPDATE TODAY'S PROGRESS AND PRIORITY OVERVIEW
// ==========================================

function updateExtraStats() {

    // Get today's date
    let currentDate = new Date();

    let year = currentDate.getFullYear();
    let month = String(currentDate.getMonth() + 1).padStart(2, "0");
    let day = String(currentDate.getDate()).padStart(2, "0");

    let today = year + "-" + month + "-" + day;

    // Calculate today's tasks
    let todayTasks = tasks.filter(function(task) {
        return task.date === today;
    });

    let todayTotal = todayTasks.length;

    let todayCompleted = todayTasks.filter(function(task) {
        return task.completed === true;
    }).length;

    let todayRemaining = todayTotal - todayCompleted;

    let todayPercentage = todayTotal === 0
        ? 0
        : Math.round((todayCompleted / todayTotal) * 100);

    // Display today's statistics
    document.getElementById("today-total").textContent = todayTotal;

    document.getElementById("today-completed").textContent =
        todayCompleted;

    document.getElementById("today-remaining").textContent =
        todayRemaining;

    document.getElementById("today-progress-bar").style.width =
        todayPercentage + "%";

    document.getElementById("today-progress-text").textContent =
        todayPercentage + "% Completed";


    // Calculate pending tasks by priority
    let high = tasks.filter(function(task) {
        return !task.completed && task.priority === "high";
    }).length;

    let medium = tasks.filter(function(task) {
        return !task.completed && task.priority === "medium";
    }).length;

    let low = tasks.filter(function(task) {
        return !task.completed && task.priority === "low";
    }).length;

    // Display priority statistics
    document.getElementById("high-priority-count").textContent = high;

    document.getElementById("medium-priority-count").textContent = medium;

    document.getElementById("low-priority-count").textContent = low;

}


// ==========================================
// SAVE TASKS TO LOCAL STORAGE
// ==========================================

function saveTasks() {

    try {
        localStorage.setItem("studyTasks", JSON.stringify(tasks));
    } catch (error) {
        console.error(
            "Unable to save tasks. Please check your browser's storage settings.",
            error
        );

        alert("Your changes could not be saved. Please try again.");
    }

}


// ==========================================
// CHECK THE CURRENT TASK FILTER
// ==========================================

function applyTaskFilter() {

    let taskFilter = document.getElementById("task-filter");

    if (!taskFilter) {
        console.error("Task filter dropdown was not found.");
        return;
    }

    let selectedFilter = taskFilter.value;

    let allTasks = document.querySelectorAll(
        '.task-card[data-task="dynamic"]'
    );

    allTasks.forEach(function(task) {

        if (
            selectedFilter === "all" ||
            task.dataset.status === selectedFilter
        ) {
            task.style.display = "block";
        } else {
            task.style.display = "none";
        }

    });

}


// ==========================================
// DISPLAY A TASK
// ==========================================

function displayTask(task) {

    let newTask = document.createElement("article");

    newTask.className = "task-card";

    // Identify dynamically created tasks
    newTask.dataset.task = "dynamic";

    // Set initial task status
    newTask.dataset.status = task.completed
        ? "completed"
        : "pending";


    // Task heading
    let heading = document.createElement("h3");

    heading.textContent = task.name;


    // Subject
    let subjectText = document.createElement("p");

    subjectText.textContent = "Subject: " + task.subject;


    // Due date
    let dateText = document.createElement("p");

    dateText.textContent = "Due Date: " + task.date;


    // Deadline status
    let deadlineText = document.createElement("p");

    deadlineText.className = "deadline-status";


    // ======================================
    // UPDATE DEADLINE STATUS
    // ======================================

    function updateDeadlineStatus() {

        let currentDate = new Date();

        let year = currentDate.getFullYear();
        let month = String(currentDate.getMonth() + 1).padStart(2, "0");
        let day = String(currentDate.getDate()).padStart(2, "0");

        let today = year + "-" + month + "-" + day;

        if (task.completed) {

            deadlineText.textContent = "Deadline: Completed";

            deadlineText.style.color = "green";

        } else if (task.date < today) {

            deadlineText.textContent = "Deadline: Overdue";

            deadlineText.style.color = "red";

        } else if (task.date === today) {

            deadlineText.textContent = "Deadline: Due Today";

            deadlineText.style.color = "orange";

        } else {

            deadlineText.textContent = "Deadline: Upcoming";

            deadlineText.style.color = "green";

        }

        deadlineText.style.fontWeight = "bold";

    }

    updateDeadlineStatus();


    // Priority
    let priorityText = document.createElement("p");

    priorityText.textContent = "Priority: " + task.priority;


    // Status
    let statusText = document.createElement("p");

    statusText.textContent = task.completed
        ? "Status: Completed"
        : "Status: Pending";


    // ======================================
    // CREATE INFORMATION ROWS
    // ======================================

    let firstRow = document.createElement("div");

    firstRow.className = "task-info-row";

    let secondRow = document.createElement("div");

    secondRow.className = "task-info-row";


    // Subject and Due Date
    firstRow.appendChild(subjectText);

    firstRow.appendChild(dateText);


    // Priority and Status
    secondRow.appendChild(priorityText);

    secondRow.appendChild(statusText);


    // Add information to task card
    // Create expandable task details
let taskDetails = document.createElement("div");

taskDetails.className = "task-details";

// Add task information inside expandable section
taskDetails.appendChild(firstRow);

taskDetails.appendChild(secondRow);

taskDetails.appendChild(deadlineText);

// Add task heading
newTask.appendChild(heading);

// Add expandable details
newTask.appendChild(taskDetails);

// Expand or collapse task details
heading.style.cursor = "pointer";

heading.addEventListener("click", function() {

    let isOpen = taskDetails.classList.contains("expanded");

    // Close all other expanded tasks
    document.querySelectorAll(".task-details").forEach(function(details) {

        details.classList.remove("expanded");

    });

    // Open current task if it was closed
    if (!isOpen) {

        taskDetails.classList.add("expanded");

    }

});

    // ======================================
    // EDIT TASK
    // ======================================

    let editButton = document.createElement("button");

    editButton.textContent = "Edit";

    editButton.type = "button";


    editButton.addEventListener("click", function() {

        let updatedName = prompt(
            "Enter updated task name:",
            task.name
        );

        if (updatedName === null) return;


        let updatedSubject = prompt(
            "Enter updated subject:",
            task.subject
        );

        if (updatedSubject === null) return;


        let updatedDate = prompt(
            "Enter updated due date (YYYY-MM-DD):",
            task.date
        );

        if (updatedDate === null) return;


        let updatedPriority = prompt(
            "Enter updated priority (high, medium, low):",
            task.priority
        );

        if (updatedPriority === null) return;


        // Validate task details
        if (
            updatedName.trim() === "" ||
            updatedSubject.trim() === "" ||
            updatedDate.trim() === "" ||
            !["high", "medium", "low"].includes(
                updatedPriority.trim().toLowerCase()
            )
        ) {

            alert("Please enter valid task details!");

            return;

        }


        // Update task object
        task.name = updatedName.trim();

        task.subject = updatedSubject.trim();

        task.date = updatedDate.trim();

        task.priority = updatedPriority.trim().toLowerCase();


        // Update displayed information
        heading.textContent = task.name;

        subjectText.textContent = "Subject: " + task.subject;

        dateText.textContent = "Due Date: " + task.date;

        priorityText.textContent = "Priority: " + task.priority;


        updateDeadlineStatus();


        // Save changes
        saveTasks();

        updateDashboardStats();

        updateExtraStats();

        console.log("Task updated successfully!");

        alert("Task updated successfully!");

    });


    newTask.appendChild(editButton);


    // ======================================
    // MARK TASK AS COMPLETED
    // ======================================

    let completeButton = document.createElement("button");

    completeButton.textContent = task.completed
        ? "Completed"
        : "Mark as Completed";

    completeButton.type = "button";

    completeButton.disabled = task.completed;


    completeButton.addEventListener("click", function() {

        task.completed = true;

        updateDeadlineStatus();

        newTask.dataset.status = "completed";

        statusText.textContent = "Status: Completed";

        completeButton.textContent = "Completed";

        completeButton.disabled = true;


        // Save changes
        saveTasks();

        updateDashboardStats();

        updateExtraStats();

        applyTaskFilter();

        console.log("Task marked as completed!");

    });


    newTask.appendChild(completeButton);


    // ======================================
    // DELETE TASK
    // ======================================

    let deleteButton = document.createElement("button");

    deleteButton.textContent = "Delete";

    deleteButton.type = "button";


    deleteButton.addEventListener("click", function() {

        let taskIndex = tasks.indexOf(task);

        if (taskIndex !== -1) {

            tasks.splice(taskIndex, 1);

            saveTasks();

            newTask.remove();

            updateDashboardStats();

            updateExtraStats();

            console.log("Task deleted successfully!");

        }

    });


    newTask.appendChild(deleteButton);


    // Add task card to task list
    taskList.appendChild(newTask);

    // Apply the currently selected filter
    applyTaskFilter();

}


// ==========================================
// DISPLAY PREVIOUSLY SAVED TASKS
// ==========================================

tasks.forEach(function(task) {

    displayTask(task);

});

updateDashboardStats();

updateExtraStats();


// ==========================================
// ADD NEW TASK
// ==========================================

taskForm.addEventListener("submit", function(event) {

    event.preventDefault();


    let taskName = document.getElementById("task-name").value.trim();

    let subject = document.getElementById("task-subject").value.trim();

    let dueDate = document.getElementById("task-date").value;

    let priority = document.getElementById("task-priority").value;


    // Validate form details
    if (
        taskName === "" ||
        subject === "" ||
        dueDate === "" ||
        !["high", "medium", "low"].includes(priority)
    ) {

        alert("Please fill in all task details and select a valid priority.");

        return;

    }


    // Create task object
    let newTask = {

        name: taskName,

        subject: subject,

        date: dueDate,

        priority: priority,

        completed: false

    };


    // Add task to array
    tasks.push(newTask);


    // Save task
    saveTasks();


    // Display task
    displayTask(newTask);


    // Update statistics
    updateDashboardStats();

    updateExtraStats();


    console.log("Task saved successfully!");

    console.log("Total saved tasks:", tasks.length);


    // Clear form
    taskForm.reset();

});


// ==========================================
// FILTER TASKS
// ==========================================

let taskFilter = document.getElementById("task-filter");

if (taskFilter) {

    taskFilter.addEventListener("change", function() {

        applyTaskFilter();

    });

} else {

    console.error("Error: Task filter dropdown is missing from index.html.");

}