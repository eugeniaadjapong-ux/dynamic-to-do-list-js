document.addEventListener('DOMContentLoaded', function() {

    // Select DOM elements
    const addButton = document.getElementById('add-task-btn'); // your button ID
    const taskInput = document.getElementById('task-input'); // input field
    const taskList = document.getElementById('task-list'); // ul for tasks

    // Function to add a new task
    function addTask() {
        const taskText = taskInput.value.trim(); // get input and remove spaces

        if (taskText === "") {
            alert("Please enter a task!");
            return; // exit if empty
        }

        // Create list item
        const li = document.createElement('li');
        li.textContent = taskText;

        // Create remove button
        const removeBtn = document.createElement('button');
        removeBtn.textContent = "Remove";
        removeBtn.className = 'remove-btn';

        // Remove task when button is clicked
        removeBtn.onclick = function() {
            taskList.removeChild(li);
        };

        // Append remove button to li, then li to task list
        li.appendChild(removeBtn);
        taskList.appendChild(li);

        // Clear input
        taskInput.value = '';
        taskInput.focus(); // optional: focus back on input
    }

    // Event listener for button click
    addButton.addEventListener('click', addTask);

    // Event listener for pressing Enter in the input
    taskInput.addEventListener('keypress', function(event) {
        if (event.key === 'Enter') {
            addTask();
        }
    });

});

