const form = document.querySelector('#task-form');
const input = document.querySelector('#task-input');
const taskList = document.querySelector('#task-list');

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const taskText = input.value.trim();
  if (!taskText) return;

  const item = document.createElement('li');
  item.textContent = taskText;
  taskList.append(item);
  input.value = '';
});
