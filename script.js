let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks(){

localStorage.setItem("tasks",JSON.stringify(tasks));

}

function renderTasks(filter="all"){

const list=document.getElementById("taskList");

list.innerHTML="";

tasks.forEach((task,index)=>{

if(filter==="active" && task.completed) return;

if(filter==="completed" && !task.completed) return;

const li=document.createElement("li");

li.innerHTML=`

<span style="text-decoration:${task.completed?'line-through':'none'}">

${task.text}

</span>

<div>

<button onclick="toggleTask(${index})">

✔

</button>

<button onclick="editTask(${index})">

Edit

</button>

<button onclick="deleteTask(${index})">

Delete

</button>

</div>

`;

list.appendChild(li);

});

saveTasks();

}

function addTask(){

const input=document.getElementById("taskInput");

if(input.value==="") return;

tasks.push({

text:input.value,

completed:false

});

input.value="";

renderTasks();

}

function deleteTask(index){

tasks.splice(index,1);

renderTasks();

}

function toggleTask(index){

tasks[index].completed=!tasks[index].completed;

renderTasks();

}

function editTask(index){

let newTask=prompt("Edit Task",tasks[index].text);

if(newTask){

tasks[index].text=newTask;

renderTasks();

}

}

function filterTasks(type){

renderTasks(type);

}

renderTasks();
