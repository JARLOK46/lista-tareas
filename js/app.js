const form = document.querySelector('#task-form');
const input = document.querySelector('#task-input');
const errorMessage = document.querySelector('#form-error');
const taskList = document.querySelector('#task-list');

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const taskText = input.value.trim();
  if (!taskText) {
    errorMessage.textContent = 'Escribe una tarea antes de agregarla.';
    input.focus();
    return;
  }

  const item = document.createElement('li');
  item.classList.add('task-item');
  const text = document.createElement('span');
  text.classList.add('task-text');
  text.textContent = taskText;

  item.append(text);
  taskList.append(item);
  input.value = '';
  errorMessage.textContent = '';
});
