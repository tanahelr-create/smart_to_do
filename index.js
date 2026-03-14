/*let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

function renderTasks() {
    const taskList = document.getElementById('tasks');
    taskList.innerHTML = '';
    tasks.forEach((task, index) => {
        //pour le texte
        const li = document.createElement('li');
        li.textContent = task;
        //bagde de priority
        const bagde = document.getElementById('priority').value;
        const taskPriority = document.createElement('button');
        taskPriority.textContent = `${bagde}`;
        li.appendChild(taskPriority);
        if (bagde === 'high') {
            taskPriority.style.background = 'red';
        } else if (bagde === 'medium') {
            taskPriority.style.background = 'orange';
        } else {
            taskPriority.style.background = 'green';
        }
        const deleteBtn = document.createElement('button');
        deleteBtn.textContent = 'Delete';
        deleteBtn.onclick = () => {
            tasks.splice(index, 1);
            localStorage.setItem('tasks', JSON.stringify(tasks));
            renderTasks();
        };
        li.appendChild(deleteBtn);
        taskList.appendChild(li);
    });
}

document.getElementById('add').onclick = () => {
    const taskInput = document.getElementById('task');
    const task = taskInput.value.trim();
    if (task) {
        tasks.push({text:task,priority:priority.value});
        localStorage.setItem('tasks', JSON.stringify(tasks));
        renderTasks();
        taskInput.value = '';
    }
};

document.getElementById('sort').onclick = () => {
    tasks.sort();
    localStorage.setItem('tasks', JSON.stringify(tasks));
    renderTasks();
};

renderTasks();          */
let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

function renderTasks() {
    const taskList = document.getElementById('tasks');
    taskList.innerHTML = '';

    tasks.forEach((taskObj, index) => {
        const li = document.createElement('li');
        
        // Texte de la tâche
        const span = document.createElement('span');
        span.textContent = taskObj.text;
        li.appendChild(span);

        // Badge de priorité
        const badge = document.createElement('button');
        badge.id = "prior";
        badge.textContent = ` ${taskObj.priority} `;
        badge.style.background = taskObj.priority === 'high' ? 'red' : 
                           taskObj.priority === 'medium' ? 'orange' : 'green';
        li.appendChild(badge);

        // Bouton Supprimer
        const deleteBtn = document.createElement('button');
        deleteBtn.textContent = 'Supprimer';
        deleteBtn.onclick = () => {
            tasks.splice(index, 1);
            saveAndRender();
        };

        li.appendChild(deleteBtn);
        taskList.appendChild(li);
    });
}

function saveAndRender() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
    renderTasks();
}

document.getElementById('add').onclick = () => {
    const input = document.getElementById('task');
    const priority = document.getElementById('priority').value;
    
    if (input.value.trim()) {
        tasks.push({
            text: input.value.trim(),
            priority: priority
        });
        input.value = '';
        saveAndRender();
    }
};

renderTasks();