const taskInput  = document.getElementById("task-input");
const addTaskBtn = document.getElementById("add-task-btn");
const taskList   = document.getElementById("task-list");
const counter    = document.getElementById("counter");

function updateCounter() {
  const total = taskList.querySelectorAll(".task-item").length;
  const done  = taskList.querySelectorAll(".task-item.complete").length;
  counter.textContent = total === 0
    ? "0 tarefas"
    : done > 0
      ? `${done}/${total} concluídas`
      : `${total} tarefa${total > 1 ? "s" : ""}`;
}

function escapeHTML(str) {
  return str.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");
}

function addTask() {
  const taskText = taskInput.value.trim();
  if (!taskText) return;

  const taskItem = document.createElement("li");
  taskItem.className = "task-item";
  taskItem.innerHTML = `
    <div class="checkbox"></div>
    <span class="task-text">${escapeHTML(taskText)}</span>
    <button class="delete-btn">Remover</button>
  `;

  taskItem.querySelector(".checkbox").addEventListener("click", () => {
    taskItem.classList.toggle("complete");
    updateCounter();
  });

  taskItem.querySelector(".task-text").addEventListener("click", () => {
    taskItem.classList.toggle("complete");
    updateCounter();
  });

  taskItem.querySelector(".delete-btn").addEventListener("click", () => {
    taskItem.remove();
    updateCounter();
  });

  taskList.appendChild(taskItem);
  taskInput.value = "";
  taskInput.focus();
  updateCounter();
}

addTaskBtn.addEventListener("click", addTask);
taskInput.addEventListener("keypress", e => { if (e.key === "Enter") addTask(); });