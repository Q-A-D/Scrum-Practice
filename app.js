const form = document.getElementById('form');
const nameInput = document.getElementById('name');
const list = document.getElementById('tasks');
const count = document.getElementById('count');
let tasks = [];
try { tasks = JSON.parse(localStorage.getItem("studyTasks") || "[]"); if (!Array.isArray(tasks)) tasks = []; } catch {}
function render() {
    try { localStorage.setItem("studyTasks", JSON.stringify(tasks)); } catch {}
    list.replaceChildren();
    count.textContent = 'Всего задач: ' + tasks.length + ' | Готово: ' + tasks.filter(t => t.status === 'Done').length;
    tasks.forEach((task, i) => {
        const li = document.createElement('li');
        const title = document.createElement('span');
        title.textContent = task.name;
        const status = document.createElement('select');
        for (const value of ['Todo', 'Ready', 'In Progress', 'Done']) {
            status.add(new Option(value, value));
        }
        status.value = task.status;
        status.onchange = () => { task.status = status.value; render(); };
        const remove = document.createElement('button');
        remove.textContent = 'Удалить';
        remove.onclick = () => { tasks.splice(i, 1); render(); };
        li.append(title, status, remove);
        list.append(li);
    });
}
form.onsubmit = (event) => {
    event.preventDefault();
    const name = nameInput.value.trim();
    if (!name) return;
    tasks.push({name, status: 'Todo'});
    form.reset();
    render();
};
render();
