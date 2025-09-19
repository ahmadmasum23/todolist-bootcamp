const todoForm = document.getElementById("todoForm");
const todoInput = document.getElementById("todoInput");
const dateInput = document.getElementById("dateInput");
const todoList = document.getElementById("todoList");
const filterBtn = document.getElementById("filterBtn");
const deleteAllBtn = document.getElementById("deleteAllBtn");

let todos = [];

// Tambah Task
todoForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const task = todoInput.value.trim();
  const date = dateInput.value;

  if (!task || !date) {
    alert("Please enter task and date!");
    return;
  }

  const todo = {
    id: Date.now(),
    task,
    date,
    done: false,
  };

  todos.push(todo);
  renderTodos();
  todoForm.reset();
});

// Render Task
function renderTodos(list = todos) {
  todoList.innerHTML = "";

  if (list.length === 0) {
    todoList.innerHTML = `<tr><td colspan="4" class="empty">No task found</td></tr>`;
    return;
  }

  list.forEach((todo) => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${todo.task}</td>
      <td>${todo.date}</td>
      <td class="${todo.done ? 'status-done' : 'status-pending'}">
        ${todo.done ? "Done" : "Pending"}
      </td>
      <td>
        <button onclick="toggleStatus(${todo.id})">Toggle</button>
        <button class="delete-btn" onclick="deleteTodo(${todo.id})">Delete</button>
      </td>
    `;
    todoList.appendChild(row);
  });
}

// Toggle Status
function toggleStatus(id) {
  todos = todos.map(todo =>
    todo.id === id ? { ...todo, done: !todo.done } : todo
  );
  renderTodos();
}

// Hapus Task
function deleteTodo(id) {
  todos = todos.filter(todo => todo.id !== id);
  renderTodos();
}

// Hapus Semua
deleteAllBtn.addEventListener("click", () => {
  if (confirm("Are you sure you want to delete all tasks?")) {
    todos = [];
    renderTodos();
  }
});

// Filter by date
filterBtn.addEventListener("click", () => {
  const selectedDate = prompt("Enter date (yyyy-mm-dd) to filter:");
  if (selectedDate) {
    const filtered = todos.filter(todo => todo.date === selectedDate);
    renderTodos(filtered);
  }
});
