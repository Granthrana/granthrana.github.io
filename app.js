
const list = document.getElementById('list');
const message = document.getElementById('message');

let tasks = [];

// Load previously saved tasks
try {
    const saved = JSON.parse(
        localStorage.getItem('practice-tasks') || '[]'
    );

    if (Array.isArray(saved)) {
        tasks = saved.filter(x => typeof x === 'string');
    }
} catch {}

// Supplied save helper
function save() {
    localStorage.setItem(
        'practice-tasks',
        JSON.stringify(tasks)
    );
}

// Display tasks
function render() {
    list.replaceChildren();

    tasks.forEach((text, index) => {
        const row = document.createElement('li');

        const taskText = document.createElement('span');
        taskText.textContent = text;

        const button = document.createElement('button');
        button.textContent = 'Delete';

        // Delete task
        button.onclick = () => {
            tasks.splice(index, 1);
            save();
            render();
            message.textContent = 'Task deleted!';
        };

        row.append(taskText, button);
        list.append(row);
    });
}

// Add task
document.getElementById('form').onsubmit = e => {
    e.preventDefault();

    const input = document.getElementById('text');
    const text = input.value.trim();

    // Reject blank tasks
    if (text === '') {
        message.textContent = 'Please enter a task!';
        return;
    }

    tasks.push(text);

    save();
    render();

    input.value = '';
    message.textContent = 'Task added successfully!';
};

render();
