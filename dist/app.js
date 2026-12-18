import { render } from './helpers/render.js';
import { addTask } from './helpers/addTask.js';
const taskBoxElement = document.querySelector('ul');
const addBtnElement = document.querySelector('.add-btn');
const inputElement = document.querySelector('#name');
const tasks = [
    { id: 1, title: 'Pierwsze zadanie', done: false },
    { id: 2, title: 'Drugie zadanie', done: true },
    { id: 3, title: 'Trzecie zadanie', done: false },
];
render(tasks, taskBoxElement);
addBtnElement.addEventListener('click', e => addTask(e, taskBoxElement, tasks, inputElement, render));
