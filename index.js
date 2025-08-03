const taskList = document.getElementById('taskList');
const input = document.getElementById('newTaskInput');
const addButton = document.getElementById('addButton');

taskList.addEventListener('click', function(event) {
    if (event.target.tagName === 'BUTTON') {
        const li = event.target.closest('li');
        if (li) {
            li.remove();
        }
    }
});

addButton.addEventListener('click', function() {
    const text = input.value.trim();
    if (text !== '') {
        const newLi = document.createElement('li');
        newLi.innerHTML = `${text} <button>Видалити</button>`;
        taskList.appendChild(newLi);
        input.value = '';
    }
});

