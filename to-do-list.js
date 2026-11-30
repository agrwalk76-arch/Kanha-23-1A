function addTask() {

    let input = document.getElementById("taskInput");
    let task = input.value.trim();

    if (task === "") {
        alert("Please enter a task!");
        return;
    }

    let li = document.createElement("li");

    // Create Checkbox
    let checkbox = document.createElement("input");
    checkbox.type = "checkbox";

    checkbox.addEventListener("change", function() {
        li.classList.toggle("completed", checkbox.checked);
    });

    // Create Task Text
    let span = document.createElement("span");
    span.textContent = task;

    // Delete Button
    let deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.className = "delete";

    deleteBtn.onclick = function() {
        li.remove();
    };

    // Move Up Button
    let upBtn = document.createElement("button");
    upBtn.textContent = "Up";
    upBtn.className = "move";

    upBtn.onclick = function() {
        let previous = li.previousElementSibling;

        if (previous) {
            li.parentNode.insertBefore(li, previous);
        }
    };

    // Move Down Button
    let downBtn = document.createElement("button");
    downBtn.textContent = "Down";
    downBtn.className = "move";

    downBtn.onclick = function() {
        let next = li.nextElementSibling;

        if (next) {
            li.parentNode.insertBefore(next, li);
        }
    };

    // Add all elements to list
    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(deleteBtn);
    li.appendChild(upBtn);
    li.appendChild(downBtn);

    document.getElementById("taskList").appendChild(li);

    input.value = "";
}