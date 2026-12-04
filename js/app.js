const form = document.querySelector('#task-form');
const input = document.querySelector('#task-input');
const errorMessage = document.querySelector('#form-error');
const taskList = document.querySelector('#task-list');
const totalCount = document.querySelector('#total-count');
const completedCount = document.querySelector('#completed-count');
const pendingCount = document.querySelector('#pending-count');

function updateProgress() {
  const tasks = taskList.querySelectorAll('.task-item');
  const completed = taskList.querySelectorAll('.task-item.completed').length;
  const total = tasks.length;
  const pending = total - completed;

  totalCount.textContent = total;
  completedCount.textContent = completed;
  pendingCount.textContent = pending;
}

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
  const completeButton = document.createElement('button');
  completeButton.type = 'button';
  completeButton.classList.add('complete-button');
  completeButton.textContent = 'Completar';
  const deleteButton = document.createElement('button');
  deleteButton.type = 'button';
  deleteButton.classList.add('delete-button');
  deleteButton.textContent = 'Eliminar';

  item.append(text, completeButton, deleteButton);
  taskList.append(item);
  input.value = '';
  errorMessage.textContent = '';
  updateProgress();
});

taskList.addEventListener('click', (event) => {
  const button = event.target.closest('button');
  if (!button || !taskList.contains(button)) return;
  const item = button.closest('.task-item');
  if (button.classList.contains('complete-button')) {
    if (item.classList.contains('completed')) return;
    item.classList.add('completed');
    button.disabled = true;
  } else if (button.classList.contains('delete-button')) {
    item.remove();
  } else {
    return;
  }
  updateProgress();
});

updateProgress();
