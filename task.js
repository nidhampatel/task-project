const form = document.getElementById("taskForm");
const taskList = document.getElementById("taskList");
const search = document.getElementById("search");
const filterPriority = document.getElementById("filterPriority");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let editId = null;

displayTasks();

form.addEventListener("submit", function(e){

    e.preventDefault();

    const title = document.getElementById("title").value.trim();
    const description = document.getElementById("description").value.trim();
    const dueDate = document.getElementById("dueDate").value;
    const priority = document.getElementById("priority").value;

    if(title === "" || dueDate === ""){
        alert("Title and Due Date Required");
        return;
    }

    if(editId){

        tasks = tasks.map(task =>
            task.id === editId
            ? {id:editId,title,description,dueDate,priority}
            : task
        );

        editId = null;

    }else{

        tasks.push({
            id: Date.now(),
            title,
            description,
            dueDate,
            priority
        });
    }

    saveData();
    displayTasks();
    form.reset();
});

function displayTasks(){

    taskList.innerHTML = "";

    let filtered = tasks.filter(task => {

        const matchPriority =
            filterPriority.value === "All" ||
            task.priority === filterPriority.value;

        const matchSearch =
            task.title.toLowerCase().includes(
                search.value.toLowerCase()
            );

        return matchPriority && matchSearch;
    });

    filtered.forEach(task => {

        let cls = "";

        if(task.priority === "High"){
            cls = "priority-high";
        }else if(task.priority === "Medium"){
            cls = "priority-medium";
        }else{
            cls = "priority-low";
        }

        taskList.innerHTML += `
        <div class="task ${cls}">
            <h3>${task.title}</h3>

            <p>${task.description}</p>

            <p><b>Due Date:</b> ${task.dueDate}</p>

            <p><b>Priority:</b> ${task.priority}</p>

            <div class="actions">
                <button class="edit"
                onclick="editTask(${task.id})">
                Edit
                </button>

                <button class="delete"
                onclick="deleteTask(${task.id})">
                Delete
                </button>
            </div>
        </div>
        `;
    });
}

function editTask(id){

    const task = tasks.find(t => t.id === id);

    document.getElementById("title").value = task.title;
    document.getElementById("description").value = task.description;
    document.getElementById("dueDate").value = task.dueDate;
    document.getElementById("priority").value = task.priority;

    editId = id;
}

function deleteTask(id){

    if(confirm("Delete this task?")){

        tasks = tasks.filter(task => task.id !== id);

        saveData();
        displayTasks();
    }
}

function saveData(){
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

search.addEventListener("input", displayTasks);
filterPriority.addEventListener("change", displayTasks);