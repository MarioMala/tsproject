/** @format */
export const render = (tasks, taskBoxElement) => {
    tasks.map(({ id, title, done }) => {
        const li = document.createElement('li');
        const idDiv = document.createElement('div');
        idDiv.setAttribute('class', 'divTask');
        const titleDiv = document.createElement('div');
        titleDiv.setAttribute('class', 'divTask');
        const doneDiv = document.createElement('div');
        doneDiv.setAttribute('class', 'divTask');
        const idBox = document.createElement('p');
        idBox.textContent = String(id);
        idDiv.append(idBox);
        const titleBox = document.createElement('h2');
        titleBox.textContent = title;
        const checkBox = document.createElement('div');
        checkBox.setAttribute('class', 'checkbox-box ');
        const checkInput = document.createElement('input');
        checkInput.setAttribute('type', 'checkbox');
        checkInput.id = 'done';
        checkInput.setAttribute('value', 'done');
        const checkLabel = document.createElement('label');
        checkLabel.textContent = 'Czy zrobiony';
        checkBox.append(checkInput, checkLabel);
        idDiv.append(idBox);
        titleDiv.append(titleBox);
        li.append(idDiv, titleDiv, checkBox);
        taskBoxElement.append(li);
    });
};
// div class="checkbox-box">
//         <label for="done">Czy zrobiony</label>
//         <input type="checkbox" value="done" id="done">
//     </div>
