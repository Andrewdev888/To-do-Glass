document.addEventListener('DOMContentLoaded', () => {
    const input = document.querySelector('.glass-input');
    const addBtn = document.querySelector('.add-btn');
    const todoList = document.querySelector('.todo-list');

    // Añadir tarea
    const addTask = () => {
        const taskText = input.value.trim();
        if (!taskText) return;

        const li = document.createElement('li');
        li.className = 'todo-item';
        li.innerHTML = `
            <span class="checkbox">⬜️</span>
            <span class="task">${taskText}</span>
        `;

        // Marcar como completado
        li.querySelector('.checkbox').addEventListener('click', function() {
            this.textContent = this.textContent === '⬜️' ? '✅' : '⬜️';
            li.querySelector('.task').style.opacity = this.textContent === '✅' ? '0.7' : '1';
        });

        todoList.appendChild(li);
        input.value = '';
    };

    // Eventos
    addBtn.addEventListener('click', addTask);
    input.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') addTask();
    });
});