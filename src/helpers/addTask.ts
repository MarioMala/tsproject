
import { Task } from '../types/types';

export const addTask = (
	e: Event,
	taskBoxElement: HTMLElement,
	tasks: Task[],
	inputElement: HTMLInputElement,
	render: (tasks: Task[], taskBoxElement: HTMLElement) => void,
) => {
	e.preventDefault();
	taskBoxElement.textContent = '';
	const taskInput = inputElement;

	const newTask: Task = {
		id: tasks.length + 1,
		title: taskInput.value,
		done: false,
	};

	tasks.push(newTask);
	inputElement.value = '';
	render(tasks, taskBoxElement);
};