//  let tasks = [
//     {
//         task: "Buy groceries today",
//         completed: false
    
//     },
//     {
//         task: "Clean the house",
//         completed: false    
//     },
//     {
//         task: "Finish the project",
//         completed: false
//     },
//     {
//         task: "Read a book",    
//         completed: false
//     },
//  ]

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function addTask() {
    let taskInput = document.querySelector('.task-input');
    let taskText = taskInput.value.trim();

    if (taskText) {
        tasks.push({
            task: taskText,
            completed: false
        });
        taskInput.value = '';
        displayTasks();
    }
}

function displayTasks() {
    let tasksContainer = document.getElementById('tasks-container');
    tasksContainer.innerHTML = '';

    tasks.forEach((task, index) => {
        let task_box = document.createElement('div');
        task_box.classList.add('task');
        
        let checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.classList.add('checkbox');
        checkbox.checked = task.completed;

        let btn = document.createElement('button');
        btn.classList.add('delete-btn');
        
        let trash_can = document.createElement('i');
        trash_can.classList.add('fa-regular', 'fa-trash-can' , 'trash-can');

        let taskText = document.createElement('span');
        taskText.classList.add('task-text');
        taskText.textContent = task.task;

        task_box.appendChild(checkbox);
        task_box.appendChild(taskText);
        btn.appendChild(trash_can);
        task_box.appendChild(btn);
        tasksContainer.appendChild(task_box);
        
        if (task.completed) {
            task_box.classList.add('completed');
        }

        checkbox.addEventListener('change', function() {
            tasks[index].completed = checkbox.checked;
            taskText.classList.toggle('completed' );

            if (checkbox.checked) {
                task_box.classList.add('completed');
            } else {
                task_box.classList.remove('completed');
            }
            localStorage.setItem('tasks', JSON.stringify(tasks));
        });

        btn.addEventListener('click', () => {
            tasks.splice(index, 1);
            localStorage.setItem('tasks', JSON.stringify(tasks));
            displayTasks();
        });

        localStorage.setItem('tasks', JSON.stringify(tasks));

    });
}

displayTasks();

let addTaskBtn = document.getElementById('add-task-btn');
addTaskBtn.addEventListener('click', addTask);

let taskInput = document.querySelector('.task-input');
taskInput.addEventListener('keypress', function(event) {
    if (event.key === 'Enter') {
        addTask();
    }
});









        

