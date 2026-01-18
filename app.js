// Get elements
const input = document.getElementById("todo_input");
const list = document.getElementById("list_container");

// Load tasks from localStorage
let todos = JSON.parse(localStorage.getItem("todos")) || [];

// Save todos to localStorage
function saveTodos() {
  localStorage.setItem("todos", JSON.stringify(todos));
}

// Render todos
function renderTodos() {
  list.innerHTML = "";

  todos.forEach((todo, index) => {
    const li = document.createElement("li");

    li.textContent = todo.text;

    if (todo.completed) {
      li.classList.add("completed");
    }

    // Toggle complete
    li.addEventListener("click", () => toggleTodo(index));

    // Delete button
    const deleteBtn = document.createElement("span");
    deleteBtn.textContent = "❌";
    deleteBtn.style.cursor = "pointer";

    deleteBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      deleteTodo(index);
    });

    li.appendChild(deleteBtn);
    list.appendChild(li);
  });
}

// Add new todo
function addTodoItem() {
  const text = input.value.trim();

  if (text === "") return;

  todos.push({
    text: text,
    completed: false
  });

  input.value = "";
  saveTodos();
  renderTodos();
}

// Delete single todo
function deleteTodo(index) {
  todos.splice(index, 1);
  saveTodos();
  renderTodos();
}

// Toggle complete
function toggleTodo(index) {
  todos[index].completed = !todos[index].completed;
  saveTodos();
  renderTodos();
}

// Delete all todos
function deleteTodoItems() {
  if (todos.length === 0) return;

  if (confirm("Are you sure you want to delete all tasks?")) {
    todos = [];
    saveTodos();
    renderTodos();
  }
}

// Load todos on page load
renderTodos();
