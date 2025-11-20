// Находим элементы на странице
const form = document.querySelector('#form');
const taskInput = document.querySelector('#taskInput');
const taskList = document.querySelector('#tasksList');
const emptyList = document.querySelector('#emptyList');

let tasks = [];

if(localStorage.getItem('tasks')) {
    tasks = JSON.parse(localStorage.getItem('tasks'));
    tasks.forEach((task) => renderTask(task));
}

checkEmptyList();

form.addEventListener('submit',addTask);
taskList.addEventListener('click', deleteTask);
taskList.addEventListener('click', doneTask);

// Функции
function addTask(event) {
     // Отменяем отправку формы
    event.preventDefault();

    // Достаем текст задачи из поля ввода
    const taskText = taskInput.value;
    
    // Описываем задачу в виде объекта
    const newTask = {
        id: Date.now(),
        text: taskText,
        done: false
    };

    // Добавляем задачу в массив с задачами
    tasks.push(newTask);

    // Сохраняем список задач в хранилище браузера LocalStorage
    saveToLocalStorage();

    renderTask(newTask);

    // Очищаем полу ввода и возвращаем на него фокус
    taskInput.value = "";
    taskInput.focus();

    // // Проверка. Если в списке задач более 1-го элемента, скрываем блок ("Список дел пуст")
    // if(taskList.children.length > 1) {
    //     emptyList.classList.add('none');
    // }

    checkEmptyList();
}

function deleteTask(event) {
    // Проверяем если клик был не по кнопке "удалить задачу"
    if (event.target.dataset.action !== 'delete') return;
    
    const parenNode = event.target.closest('.list-group-item');

    // Определяем ID задачи
    const id = Number(parenNode.id);
    
    // Находим индекс задачи в массиве
    const index = tasks.findIndex((task) => task.id === id );

    // Удаляем задачу из массива с задачами
    tasks.splice(index, 1);

    // Сохраняем список задач в хранилище браузера LocalStorage
    saveToLocalStorage()

    // Удаляем задачу из разметки
    parenNode.remove();

    // // Проверка. Если в списке задач 1-ин элемента, показывать блок ("Список дел пуст")
    // if(taskList.children.length === 1) {
    //     emptyList.classList.remove('none');
    // }

    checkEmptyList();
}

function doneTask(event) {
    // Проверяем если клик был не по кнопке "задача выполнена"
    if (event.target.dataset.action !== 'done') return;

    // Проверка что клик был по кнопке "задача выполнена"
    const parenNode = event.target.closest('.list-group-item');

    // Опеределяем ID задачи 
    const id = Number(parenNode.id);
    const task = tasks.find((task) => task.id === id);
    task.done = !task.done;

    // Сохраняем список задач в хранилище браузера LocalStorage
    saveToLocalStorage()

    const taskTitle = parenNode.querySelector('.task-title');
    taskTitle.classList.toggle('task-title--done');
}

function checkEmptyList() {
    if (tasks.length === 0) {
        const emptyListHTML = `<li id="emptyList" class="list-group-item empty-list">
					<div class="empty-list__title">Список дел пуст</div>
				</li>`;

        taskList.insertAdjacentHTML('afterbegin', emptyListHTML);
    }

    if (tasks.length > 0) {
        const emptyListEl = document.querySelector('#emptyList');
        emptyListEl ? emptyListEl.remove() : null;
    }
}

function saveToLocalStorage() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

function renderTask(task) {
     // Формируем CSS класс
    const cssClass = task.done ? 'task-title task-title--done' : 'task-title';

    // Формируем разметку для новой задачи
    const taskHTML = `<li id="${task.id}" class="list-group-item d-flex justify-content-between task-item">
					<span class="${cssClass}">${task.text}</span>
					<div class="task-item__buttons">
						<button type="button" data-action="done" class="btn-action">
							<img src="./img/tick.svg" alt="Done" width="18" height="18">
						</button>
						<button type="button" data-action="delete" class="btn-action">
							<img src="./img/cross.svg" alt="Delete" width="18" height="18">
						</button>
					</div>
				</li>`
    
    
    // Добавляем задачу на страницу
    taskList.insertAdjacentHTML('beforeend', taskHTML);
}