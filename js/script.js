
const taskInput = document.getElementById('taskInput');
const addTaskBtn = document.getElementById('addTaskBtn');
const taskList = document.getElementById('taskList');


addTaskBtn.addEventListener('click', addTask);


taskInput.addEventListener('keypress', function (e) {
    if (e.key === 'Enter') {
        addTask();
    }
});

function addTask() {
    const taskValue = taskInput.value;

    
    if (taskValue === '') {
        alert("Please write a task first!");
        return;
    }

    
    const li = document.createElement('li');
    
    li.className = 'list-group-item d-flex justify-content-between align-items-center';

   
    const taskSpan = document.createElement('span');
    taskSpan.innerText = taskValue;
    li.appendChild(taskSpan);

    
    const btnContainer = document.createElement('div');


    const doneBtn = document.createElement('button');
    doneBtn.innerText = 'Done';
    doneBtn.className = 'btn btn-sm btn-outline-secondary me-2';
    
       doneBtn.addEventListener('click', function() {
        taskSpan.classList.toggle('completed-task');
    });

    const deleteBtn = document.createElement('button');
    deleteBtn.innerText = 'Delete';
    deleteBtn.className = 'btn btn-sm btn-danger';

        deleteBtn.addEventListener('click', function() {
        taskList.removeChild(li);
    });
    
    btnContainer.appendChild(doneBtn);
    btnContainer.appendChild(deleteBtn);
    li.appendChild(btnContainer);

   
    taskList.appendChild(li);

    
    taskInput.value = '';
}