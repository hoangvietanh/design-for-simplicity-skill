let todos = [];

async function load() {
  try {
    const res = await fetch("/api/todos");
    todos = await res.json();
  } catch (err) {
    alert(err);
  }
  render();
}

function render() {
  const list = document.getElementById("list");
  list.innerHTML = "";
  for (const todo of todos) {
    const li = document.createElement("li");
    li.innerHTML = `<label><input type="checkbox" ${todo.done ? "checked" : ""}> ${todo.title}</label> <button class="delete">Delete</button>`;
    li.querySelector("input").addEventListener("change", () => toggleTodo(todo.id));
    li.querySelector(".delete").addEventListener("click", () => deleteTodo(todo.id));
    list.appendChild(li);
  }
}

function toggleTodo(id) {
  const todo = todos.find((t) => t.id === id);
  todo.done = !todo.done;
  render();
}

function deleteTodo(id) {
  if (!confirm("Are you sure you want to delete this todo?")) return;
  todos = todos.filter((t) => t.id !== id);
  render();
}

document.getElementById("new-todo").addEventListener("submit", (e) => {
  e.preventDefault();
  const input = document.getElementById("title");
  todos.push({ id: Date.now(), title: input.value, done: false });
  input.value = "";
  render();
});

load();
