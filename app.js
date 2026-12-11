// かんたんTODOアプリ
// 授業用の出発点です。わざとシンプルに作ってあります。
// 改善は GitHub の Issue を1つずつ担当して進めてください。

let tasks = [];
let nextId = 1;
let currentFilter = 'all';

const form = document.getElementById('add-form');
const input = document.getElementById('task-input');
const dueDateInput = document.getElementById('due-date');
const list = document.getElementById('task-list');
const count = document.getElementById('count');
const filterButtons = document.querySelectorAll('.filter-button');

filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    currentFilter = button.dataset.filter;
    render();
  });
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
  list.innerHTML = '';

  const sortedTasks = [...tasks].sort((a, b) => {
    if (!a.dueDate) return b.dueDate ? 1 : 0;
    if (!b.dueDate) return -1;
    return a.dueDate.localeCompare(b.dueDate);
  });

  sortedTasks.forEach((task) => {
    const li = document.createElement('li');
    if (task.done) li.classList.add('done');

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
        task.title = newTitle;
        render();
      }
    });
    

    if (task.dueDate) {
      const dueDate = document.createElement('time');
      dueDate.className = 'due-date';
      dueDate.dateTime = task.dueDate;
      dueDate.textContent = `期限: ${task.dueDate}`;
      li.appendChild(dueDate);
    }

    const deleteButton = document.createElement('button');
    deleteButton.className = 'delete-button';
    deleteButton.textContent = '削除';
    deleteButton.addEventListener('click', () => {
      tasks = tasks.filter((t) => t.id !== task.id);
      render();
    });

    li.append(checkbox, span, editButton, deleteButton);
    list.appendChild(li);
  });

  const doneCount = tasks.filter((t) => t.done).length;
  count.textContent = `タスク：${tasks.length}件 ／ 完了：${doneCount}件`;
}

render();
