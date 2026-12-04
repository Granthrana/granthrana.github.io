// Milestone 3: A small task list
// Tasks are stored in this browser using localStorage.

const list = document.getElementById('list');
const form = document.getElementById('form');
const input = document.getElementById('text');
const message = document.getElementById('message');

let tasks = [];

// Load previously saved tasks when the page opens.
function load() {
  try {
    const saved = JSON.parse(localStorage.getItem('practice-tasks') || '[]');
    tasks = Array.isArray(saved)
      ? saved.filter(task => typeof task === 'string')
      : [];
  } catch (error) {
    tasks = [];
  }
}

// Save the current task array in the browser.
function save() {
  localStorage.setItem('practice-tasks', JSON.stringify(tasks));
}

// Display all tasks and add a Delete button to each one.
function render() {
  list.replaceChildren();

  tasks.forEach((task, index) => {
    const row = document.createElement('li');
    const taskText = document.createElement('span');
    taskText.textContent = task;

    const deleteButton = document.createElement('button');
    deleteButton.type = 'button';
    deleteButton.textContent = 'Delete';
    deleteButton.setAttribute('aria-label', `Delete task: ${task}`);
    deleteButton.addEventListener('click', () => {
      tasks.splice(index, 1);
      save();
      render();
      message.textContent = 'Task deleted.';
    });

    row.append(taskText, deleteButton);
    list.append(row);
  });
}

// Add a task only when the entered text is not blank.
form.addEventListener('submit', event => {
  event.preventDefault();

  const task = input.value.trim();

  if (task === '') {
    message.textContent = 'Please enter a task.';
    input.focus();
    return;
  }

  tasks.push(task);
  save();
  render();

  input.value = '';
  input.focus();
  message.textContent = 'Task added successfully!';
});

// Restore saved tasks and show them on initial page load.
load();
render();
