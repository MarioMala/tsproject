export const addTask = (e, taskBoxElement, tasks, inputElement, render) => {
    e.preventDefault();
    taskBoxElement.textContent = '';
    const taskInput = inputElement;
    const newTask = {
        id: tasks.length + 1,
        title: taskInput.value,
        done: false,
    };
    tasks.push(newTask);
    inputElement.value = '';
    render(tasks, taskBoxElement);
};
