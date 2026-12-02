const STORAGE_KEY = "week1_internship_tasks";

const form = document.getElementById("task-form");
const input = document.getElementById("task-input");
const list = document.getElementById("task-list");
const stats = document.getElementById("stats");

let tasks = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");

function saveTasks() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

function render() {
  list.innerHTML = "";
  tasks.forEach((task, index) => {
    const li = document.createElement("li");
    li.className = `task-item${task.done ? " done" : ""}`;

    const label = document.createElement("span");
    label.textContent = task.text;
    label.addEventListener("click", () => {
      tasks[index].done = !tasks[index].done;
      saveTasks();
      render();
    });

    const delBtn = document.createElement("button");
    delBtn.className = "delete-btn";
    delBtn.textContent = "Delete";
    delBtn.addEventListener("click", () => {
      tasks.splice(index, 1);
      saveTasks();
      render();
    });

    li.append(label, delBtn);
    list.appendChild(li);
  });

  const completed = tasks.filter((t) => t.done).length;
  stats.textContent = `${completed}/${tasks.length} tasks completed`;
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const text = input.value.trim();
  if (!text) return;
  tasks.push({ text, done: false });
  input.value = "";
  saveTasks();
  render();
});

render();
