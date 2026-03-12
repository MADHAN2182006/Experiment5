const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const searchInput = document.getElementById("searchInput");
const clearAll = document.getElementById("clearAll");
const toggleTheme = document.getElementById("toggleTheme");

const total = document.getElementById("total");
const completed = document.getElementById("completed");
const pending = document.getElementById("pending");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks(){
localStorage.setItem("tasks",JSON.stringify(tasks));
}

function updateStats(){

let totalTasks = tasks.length;

let completedTasks = tasks.filter(t => t.done).length;

let pendingTasks = totalTasks - completedTasks;

total.textContent = totalTasks;
completed.textContent = completedTasks;
pending.textContent = pendingTasks;

}

function renderTasks(){

taskList.innerHTML = "";

tasks.forEach((task,index)=>{

const li = document.createElement("li");

if(task.done) li.classList.add("completed");

const span = document.createElement("span");
span.textContent = task.text;

span.onclick = () =>{
tasks[index].done = !tasks[index].done;
saveTasks();
renderTasks();
};

const editBtn = document.createElement("button");
editBtn.textContent="Edit";

editBtn.onclick = ()=>{
let newTask = prompt("Edit task",task.text);
if(newTask){
tasks[index].text = newTask;
saveTasks();
renderTasks();
}
};

const delBtn = document.createElement("button");
delBtn.textContent="Delete";

delBtn.onclick = ()=>{
tasks.splice(index,1);
saveTasks();
renderTasks();
};

li.append(span,editBtn,delBtn);

taskList.appendChild(li);

});

updateStats();

}

function addTask(){

const text = taskInput.value.trim();

if(text === ""){
alert("Enter a task");
return;
}

tasks.push({text:text,done:false});

taskInput.value="";

saveTasks();
renderTasks();

}

addBtn.onclick = addTask;

taskInput.addEventListener("keypress",function(e){
if(e.key === "Enter") addTask();
});

searchInput.addEventListener("input",function(){

let filter = searchInput.value.toLowerCase();

let items = taskList.querySelectorAll("li");

items.forEach(item=>{
let text = item.firstChild.textContent.toLowerCase();
item.style.display = text.includes(filter) ? "flex":"none";
});

});

clearAll.onclick = ()=>{
if(confirm("Delete all tasks?")){
tasks = [];
saveTasks();
renderTasks();
}
};

toggleTheme.onclick = ()=>{
document.body.classList.toggle("dark");
};

renderTasks();