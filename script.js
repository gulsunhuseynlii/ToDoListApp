// 1. Ana elementlərin JS-də yaradılması
const container = document.createElement('div');
const title = document.createElement('h2');
title.innerText = "Mənim Todo Siyahım";

const form = document.createElement('form');
const input = document.createElement('input');
input.placeholder = "Yeni tapşırıq yazın...";

const addButton = document.createElement('button');
addButton.innerText = "Əlavə et";
addButton.type = "submit";

const todoList = document.createElement('ul');

// Elementləri iyerarxiya ilə səhifəyə əlavə edirik
form.append(input, addButton);
container.append(title, form, todoList);
document.body.append(container);

// 2. Submit hadisəsini idarə etmək
form.addEventListener('submit', (e) => {
    e.preventDefault(); // Səhifənin yenilənməsinin qarşısını alırıq

    const taskText = input.value.trim();

    // Opsional: Boş todo yaratmağa icazə vermirik
    if (taskText === "") {
        alert("Zəhmət olmasa bir tapşırıq daxil edin!");
        return;
    }

    createTodoItem(taskText);
    input.value = ""; // İnputu təmizləyirik
});

// 3. Todo elementi yaradan funksiya
function createTodoItem(text) {
    const li = document.createElement('li');
    const span = document.createElement('span');
    span.innerText = text;

    // Done düyməsi
    const doneBtn = document.createElement('button');
    doneBtn.innerText = "Done";
    doneBtn.onclick = () => {
        span.classList.toggle('completed');
    };

    // Delete düyməsi
    const deleteBtn = document.createElement('button');
    deleteBtn.innerText = "Delete";
    deleteBtn.onclick = () => {
        li.remove();
    };

    li.append(span, doneBtn, deleteBtn);
    todoList.appendChild(li);
}