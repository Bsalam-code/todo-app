const input = document.getElementById("task-input");
const addBtn = document.getElementById("add-btn");
const taskList = document.getElementById("task-list");

// Load tasks from localStorage
window.onload = function () {
  const saved = JSON.parse(localStorage.getItem("tasks")) || [];
  saved.forEach(task => renderTask(task.text, task.done));
};

addBtn.addEventListener("click", () => {
  const taskText = input.value.trim();
  if (taskText !== "") {
    renderTask(taskText);
    saveTasks();
    input.value = "";
  }
});

function renderTask(text, done = false) {
  const li = document.createElement("li");
  li.textContent = text;

  if (done) li.classList.add("done");

  li.addEventListener("click", () => {
    li.classList.toggle("done");
    saveTasks();
  });

  const delBtn = document.createElement("button");
  delBtn.textContent = "X";
  delBtn.className = "delete";
  delBtn.addEventListener("click", e => {
    e.stopPropagation();
    li.remove();
    saveTasks();
  });

  li.appendChild(delBtn);
  taskList.appendChild(li);
  saveTasks();
}

function saveTasks() {
  const tasks = [];
  document.querySelectorAll("#task-list li").forEach(li => {
    tasks.push({
      text: li.firstChild.textContent,
      done: li.classList.contains("done")
    });
  });
  localStorage.setItem("tasks", JSON.stringify(tasks));
}