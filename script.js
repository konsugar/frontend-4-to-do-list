const input = document.getElementById("task-input");
const addButton = document.getElementById("add-button");
const list = document.getElementById("task-list");

addButton.addEventListener("click", addTask);

input.addEventListener("keydown", function(event) {
	if (event.key === "Enter") {
		addTask();
	}
});

function addTask() {
	const text = input.value.trim();

	if (text === "") {
		return;
	}

	const li = document.createElement("li");

	li.textContent = text;

	const deleteButton = document.createElement("button");
	deleteButton.textContent = "x";
	deleteButton.classList.add("delete");
	deleteButton.addEventListener("click", function(event) {
		event.stopPropagation();
		
		const taskText = li.firstChild.textContent;

		if (confirmDelete(taskText)) {
			list.removeChild(li);
		}
	});

	li.addEventListener("click", function() {
		if (li.classList.contains("done")) {
			li.classList.remove("done");
		}
		else {
			li.classList.add("done");
		}
	});

	li.appendChild(deleteButton);

	list.appendChild(li);

	input.value = "";
	input.focus();
}

function confirmDelete(taskText) {
	return confirm("Are you sure to delete the task \"" + taskText + "\"?");
	}


// Same code for all existing tasks in HTML.
// Later it will be refactored to avoid code duplication - to one separate function for li handling.

document.querySelectorAll("#task-list li").forEach(function(li) {
	const deleteButton = li.querySelector(".delete");

	deleteButton.addEventListener("click", function(event) {
		event.stopPropagation();

		const taskText = li.firstChild.textContent;
		if (confirmDelete(taskText)) {
			li.remove();
		}
	});

	li.addEventListener("click", function() {
		if (li.classList.contains("done")) {
			li.classList.remove("done");
		} else {
			li.classList.add("done");
		}
	});
});
	