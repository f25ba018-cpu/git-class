// かんたんTODOアプリ
// 授業用の出発点です。わざとシンプルに作ってあります。
// 改善は GitHub の Issue を1つずつ担当して進めてください。

<<<<<<< HEAD
const savedTasks = localStorage.getItem('tasks');
let tasks = savedTasks ? JSON.parse(savedTasks) : [];
let nextId = tasks.reduce((maxId, task) => Math.max(maxId, task.id), 0) + 1;
=======
let tasks = [];
let nextId = 1;
let keyword = '';
>>>>>>> 4a824c4 (Issue 5)

const form = document.getElementById('add-form');
const input = document.getElementById('task-input');
const dueDateInput = document.getElementById('due-date-input');
const searchInput = document.getElementById('search-input');
const list = document.getElementById('task-list');
const count = document.getElementById('count');

searchInput.addEventListener('input', () => {
  keyword = searchInput.value;
  render();
});

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const title = input.value.trim();
  if (!title) return;

  tasks.push({
    id: nextId,
    title: title,
    done: false,
    dueDate: dueDateInput.value,
  });
  nextId += 1;
  input.value = '';
  dueDateInput.value = '';
  render();
});

function render() {
  localStorage.setItem('tasks', JSON.stringify(tasks));
  list.innerHTML = '';
  const today = new Date();
  const todayString = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, '0'),
    String(today.getDate()).padStart(2, '0'),
  ].join('-');

  tasks.filter((task) => task.title.includes(keyword)).forEach((task) => {
    const li = document.createElement('li');
    if (task.done) li.classList.add('done');
    if (!task.done && task.dueDate && task.dueDate < todayString) {
      li.classList.add('overdue');
    }

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = task.done;
    checkbox.addEventListener('change', () => {
      task.done = checkbox.checked;
      render();
    });

    const span = document.createElement('span');
    span.className = 'task-text';
    span.textContent = task.title;

    if (task.dueDate) {
      const dueDate = document.createElement('span');
      dueDate.className = 'due-date';
      dueDate.textContent = task.dueDate;
      li.append(checkbox, span, dueDate);
    } else {
      li.append(checkbox, span);
    }

    const deleteButton = document.createElement('button');
    deleteButton.className = 'delete-button';
    deleteButton.textContent = '削除';
    deleteButton.addEventListener('click', () => {
      tasks = tasks.filter((t) => t.id !== task.id);
      render();
    });

    li.append(deleteButton);
    list.appendChild(li);
  });

  const doneCount = tasks.filter((t) => t.done).length;
  count.textContent = `タスク：${tasks.length}件 ／ 完了：${doneCount}件`;
}

render();
