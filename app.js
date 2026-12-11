// かんたんTODOアプリ
// 授業用の出発点です。わざとシンプルに作ってあります。
// 改善は GitHub の Issue を1つずつ担当して進めてください。

let tasks = [];
try {
  const savedTasks = JSON.parse(localStorage.getItem('tasks'));
  if (Array.isArray(savedTasks)) {
    tasks = savedTasks;
  }
} catch (error) {
  tasks = [];
}

let nextId = tasks.length
  ? Math.max(...tasks.map((task) => Number(task.id) || 0)) + 1
  : 1;
let currentFilter = 'all';
let keyword = '';

const form = document.getElementById('add-form');
const input = document.getElementById('task-input');
const dueDateInput =
  document.getElementById('due-date-input') ||
  document.getElementById('due-date');
const searchInput = document.getElementById('search-input');
const list = document.getElementById('task-list');
const count = document.getElementById('count');
const filterButtons = document.querySelectorAll('.filter-button');

filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    currentFilter = button.dataset.filter;
    filterButtons.forEach((filterButton) => {
      const active = filterButton === button;
      filterButton.classList.toggle('active', active);
      filterButton.setAttribute('aria-pressed', String(active));
    });
    render();
  });
});

searchInput.addEventListener('input', () => {
  keyword = searchInput.value.trim().toLower();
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
    dueDate: dueDateInput.value || null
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

  const filteredTasks = tasks.filter((task) => {
    if (currentFilter === 'incomplete' && task.done) return false;
    if (currentFilter === 'completed' && !task.done) return false;
    return task.title.toLowerCase().includes(keyword);
  });

  const sortedTasks = [...filteredTasks].sort((a, b) => {
    if (!a.dueDate) return b.dueDate ? 1 : 0;
    if (!b.dueDate) return -1;
    return a.dueDate.localeCompare(b.dueDate);
  });

  sortedTasks.forEach((task) => {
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
    //編集
    const editButton = document.createElement('button');
    editButton.className = 'edit-button';
    editButton.textContent = '編集';
    editButton.addEventListener('click', () => {
      const newTitle = prompt('新しいタスク名を入力してください', task.title);
      if (newTitle !== null) {
        const trimmedTitle = newTitle.trim();
        if (!trimmedTitle) return;
        task.title = trimmedTitle;
        render();
      }
    });

    let dueDate = null;
    if (task.dueDate) {
      dueDate = document.createElement('time');
      dueDate.className = 'due-date';
      dueDate.dateTime = task.dueDate;
      dueDate.textContent = `期限: ${task.dueDate}`;
    }

    const deleteButton = document.createElement('button');
    deleteButton.className = 'delete-button';
    deleteButton.textContent = '削除';
    deleteButton.addEventListener('click', () => {
      tasks = tasks.filter((t) => t.id !== task.id);
      render();
    });

    li.append(checkbox, span);
    if (dueDate) li.appendChild(dueDate);
    li.append(editButton, deleteButton);
    list.appendChild(li);
  });

  const doneCount = tasks.filter((t) => t.done).length;
  count.textContent = `タスク：${tasks.length}件 ／ 完了：${doneCount}件`;
}

render();
