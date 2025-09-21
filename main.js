const loginPage = document.querySelector('.login-page');
const loggedInPage = document.querySelector('.logged-in-page');
const idInput = document.querySelector('.id-input');
const passwordInput = document.querySelector('.password-input');
const loginButton = document.querySelector('#login-button');

const todoInput = document.querySelector('#todo-input');
const todoButton = document.querySelector('#todo-button');
const todoList = document.querySelector('#todo-list');

const cityDiv = document.querySelector('.city');
const temperatureDiv = document.querySelector('.temperature');

const backgroundImage = [
    'bird.jpg',
    'europe.jpg',
    'mountain.jpg',
    'nature.jpg',
    'red-leaf.jpg',
];

loginPage.style.backgroundImage =
    'url(./assets/' + backgroundImage[Math.floor(Math.random() * 5)] + ')';

loggedInPage.style.backgroundImage =
    'url(./assets/' + backgroundImage[Math.floor(Math.random() * 5)] + ')';

let todos = JSON.parse(localStorage.getItem('todos')) || [];

function showTodoList() {
    todoList.innerHTML = '';
    todos.forEach((todo, index) => {
        const li = document.createElement('li');

        const p = document.createElement('p');
        p.textContent = todo;
        li.appendChild(p);

        const delBtn = document.createElement('button');
        delBtn.textContent = '삭제';
        delBtn.onclick = () => {
            todos.splice(index, 1);
            localStorage.setItem('todos', JSON.stringify(todos));
            showTodoList();
        };
        li.appendChild(delBtn);

        todoList.appendChild(li);
    });
}

showTodoList();

async function getWeather() {
    const loc = await fetch('https://ipapi.co/json/').then((r) => r.json());

    const weather = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${loc.latitude}&longitude=${loc.longitude}&current=temperature_2m,weather_code&timezone=auto`
    ).then((r) => r.json());


    cityDiv.textContent = `도시: ${loc.city}`;
    temperatureDiv.textContent = `현재 기온: ${weather.current.temperature_2m}°C`;
}

loginButton.addEventListener('click', function () {
    if (idInput.value != 'admin') {
    } else if (passwordInput.value != '1234') {
    } else {
        loginPage.classList.add('hidden');
        loggedInPage.classList.remove('hidden');
    }

    getWeather();
});

todoButton.addEventListener('click', function () {
    const newTodo = todoInput.value.trim();
    if (newTodo != '') {
        todos.push(newTodo);
        localStorage.setItem('todos', JSON.stringify(todos));
        showTodoList();
        todoInput.value = '';
    }
});
