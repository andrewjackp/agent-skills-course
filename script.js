function ToDo(task, id, complete = false) {
  this.task = task;
  this.id = id;
  this.complete = complete;
}

let nextId = 1;

function loadTasks() {
  const stored = localStorage.getItem('myTasks');
  if (stored) {
    const tasks = JSON.parse(stored);
    nextId = tasks.reduce((max, t) => Math.max(max, t.id), 0) + 1;
    return tasks;
  }
  const defaults = [
    new ToDo('Make coffee', nextId++, true),
    new ToDo('Walk dog', nextId++, false),
    new ToDo('Learn JavaScript', nextId++, false),
  ];
  saveTasks(defaults);
  return defaults;
}

function saveTasks(tasks) {
  localStorage.setItem('myTasks', JSON.stringify(tasks));
}

function addTask(taskText) {
  const tasks = loadTasks();
  tasks.push(new ToDo(taskText, nextId++));
  saveTasks(tasks);
  render();
}

function removeTask(id) {
  const tasks = loadTasks().filter(t => t.id !== id);
  saveTasks(tasks);
  render();
}

function toggleComplete(id) {
  const tasks = loadTasks().map(t =>
    t.id === id ? { ...t, complete: !t.complete } : t
  );
  saveTasks(tasks);
  render();
}

function render() {
  const tasks = loadTasks();
  const list = document.getElementById('todo-list');

  if (tasks.length === 0) {
    list.innerHTML = '<p class="empty">No tasks yet. Add one above.</p>';
    return;
  }

  list.innerHTML = tasks.map(t => `
    <li class="todo-item ${t.complete ? 'complete' : ''}" data-id="${t.id}">
      <input type="checkbox" ${t.complete ? 'checked' : ''} onchange="toggleComplete(${t.id})" />
      <span>${t.task}</span>
      <button onclick="removeTask(${t.id})" title="Remove">&times;</button>
    </li>
  `).join('');
}

document.getElementById('add-form').addEventListener('submit', e => {
  e.preventDefault();
  const input = document.getElementById('new-task');
  const text = input.value.trim();
  if (text) {
    addTask(text);
    input.value = '';
  }
});

render();
