/** @format */
import { Task } from './types/types';
import { render } from './helpers/render';
import {addTask} from './helpers/addTask'

const taskBoxElement = document.querySelector('ul') as HTMLElement;
const addBtnElement = document.querySelector('.add-btn') as HTMLButtonElement;
const inputElement = document.querySelector('#name') as HTMLInputElement;

const tasks: Task[] = [
	{ id: 1, title: 'Pierwsze zadanie', done: false },
	{ id: 2, title: 'Drugie zadanie', done: true },
	{ id: 3, title: 'Trzecie zadanie', done: false },
];

render(tasks, taskBoxElement);

addBtnElement.addEventListener('click', e => addTask(e, taskBoxElement, tasks, inputElement, render));
