
     //Study Planner  


const subjectCount = document.getElementById("subjectCount");
const completedTasks = document.getElementById("completedTasks");
const pendingTasks = document.getElementById("pendingTasks");
const streakText = document.getElementById("streak");
const subjectInput = document.getElementById("subjectInput");
const taskInput = document.getElementById("taskInput");
const addSubjectBtn = document.getElementById("addSubjectBtn");
const addTaskBtn = document.getElementById("addTaskBtn");
const subjectList = document.getElementById("subjectList");
const taskList = document.getElementById("taskList");
const themeBtn = document.getElementById("themeBtn");


let subjects =
JSON.parse(localStorage.getItem("subjects")) || [];

let tasks =
JSON.parse(localStorage.getItem("tasks")) || [];

let streak =
parseInt(localStorage.getItem("streak")) || 0;


function saveData(){

    localStorage.setItem(
        "subjects",
        JSON.stringify(subjects)
    );

    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );

    localStorage.setItem(
        "streak",
        streak
    );

}

function updateDashboard(){

    subjectCount.textContent =
        subjects.length + " Subjects";

    const completed =
        tasks.filter(task => task.done).length;

    completedTasks.textContent =
        completed + " Tasks";

    pendingTasks.textContent =
        (tasks.length - completed) + " Tasks";

    streakText.textContent =
        streak + " Days";

}

function renderSubjects(){

    subjectList.innerHTML = "";

    subjects.forEach((subject,index)=>{

        const li = document.createElement("li");

        li.innerHTML = `
            <span>${subject}</span>

            <button
            onclick="deleteSubject(${index})">

                Delete

            </button>
        `;

        subjectList.appendChild(li);

    });

}

function addSubject(){

    const value =
    subjectInput.value.trim();

    if(value === ""){

        alert("Enter a subject.");

        return;

    }

    subjects.push(value);

    subjectInput.value = "";

    saveData();

    renderSubjects();

    updateDashboard();

}

function deleteSubject(index){

    subjects.splice(index,1);

    saveData();

    renderSubjects();

    updateDashboard();

}

addSubjectBtn.onclick = addSubject;


function renderTasks(){

    taskList.innerHTML = "";

    tasks.forEach((task,index)=>{

        const li = document.createElement("li");

        li.innerHTML = `

        <span
        style="text-decoration:${
            task.done ?
            "line-through" :
            "none"
        }">

        ${task.name}

        </span>

        <div>

            <button
            onclick="completeTask(${index})">

             Complete

            </button>

            <button
            onclick="deleteTask(${index})">

                Not Complete

            </button>

        </div>

        `;

        taskList.appendChild(li);

    });

}

function addTask(){

    const value =
    taskInput.value.trim();

    if(value === ""){

        alert("Enter a task.");

        return;

    }

    tasks.push({

        name:value,

        done:false

    });

    taskInput.value = "";

    saveData();

    renderTasks();

    updateDashboard();

}

function completeTask(index){

    tasks[index].done = !tasks[index].done;

    const pending =
    tasks.filter(task => !task.done).length;

    if(tasks.length > 0 && pending === 0){

        streak++;

    }

    saveData();

    renderTasks();

    updateDashboard();

}

function deleteTask(index){

    tasks.splice(index,1);

    saveData();

    renderTasks();

    updateDashboard();

}

addTaskBtn.onclick = addTask;


renderSubjects();

renderTasks();

updateDashboard();


const studyName = document.getElementById("studyName");
const hoursInput = document.getElementById("hours");
const minutesInput = document.getElementById("minutes");
const secondsInput = document.getElementById("seconds");

const timer = document.getElementById("timer");

const startBtn = document.getElementById("startBtn");
const pauseBtn = document.getElementById("pauseBtn");
const resetBtn = document.getElementById("resetBtn");


let totalSeconds = 0;
let timerInterval = null;
let timerRunning = false;

function updateTimerDisplay(){

    const hours = Math.floor(totalSeconds / 3600);

    const minutes = Math.floor((totalSeconds % 3600) / 60);

    const seconds = totalSeconds % 60;

    timer.textContent =
        `${String(hours).padStart(2,"0")}:${String(minutes).padStart(2,"0")}:${String(seconds).padStart(2,"0")}`;

}

updateTimerDisplay();

startBtn.onclick = function(){

    if(timerRunning) return;

    if(totalSeconds === 0){

        const h = parseInt(hoursInput.value) || 0;
        const m = parseInt(minutesInput.value) || 0;
        const s = parseInt(secondsInput.value) || 0;

        totalSeconds = (h*3600)+(m*60)+s;

        if(totalSeconds<=0){

            alert("Please enter a valid study time.");

            return;

        }

        updateTimerDisplay();

    }

    timerRunning = true;

    timerInterval = setInterval(function(){

        totalSeconds--;

        updateTimerDisplay();

        if(totalSeconds<=0){

            clearInterval(timerInterval);

            timerRunning = false;

            alert(
                "🎉 Congratulations!\n\nCompleted:\n" +
                (studyName.value || "Study Session")
            );

        }

    },1000);

};

pauseBtn.onclick = function(){

    clearInterval(timerInterval);

    timerRunning = false;

};

resetBtn.onclick = function(){

    clearInterval(timerInterval);

    timerRunning = false;

    totalSeconds = 0;

    hoursInput.value = "";
    minutesInput.value = "";
    secondsInput.value = "";
    studyName.value = "";

    updateTimerDisplay();

};


let darkMode = false;

themeBtn.onclick = function(){

    darkMode = !darkMode;

    if(darkMode){

        document.body.style.background="#111827";
        document.body.style.color="white";

        document.querySelectorAll(".panel").forEach(panel=>{

            panel.style.background="#1f2937";
            panel.style.color="white";

        });

        document.querySelectorAll(".card").forEach(card=>{

            card.style.background="#374151";
            card.style.color="white";

        });

        document.querySelectorAll("input").forEach(input=>{

            input.style.background="#374151";
            input.style.color="white";
            input.style.border="1px solid #666";

        });

        document.querySelectorAll("button").forEach(button=>{

            if(button.id!=="themeBtn"){

                button.style.color="white";

            }

        });

        themeBtn.textContent="☀ Light Mode";

    }

    else{

        document.body.style.background="linear-gradient(135deg,#3b82f6,#8b5cf6)";
        document.body.style.color="black";

        document.querySelectorAll(".panel").forEach(panel=>{

            panel.style.background="white";
            panel.style.color="black";

        });

        document.querySelectorAll(".card").forEach(card=>{

            card.style.background="rgba(255,255,255,.2)";
            card.style.color="white";

        });

        document.querySelectorAll("input").forEach(input=>{

            input.style.background="white";
            input.style.color="black";
            input.style.border="2px solid #ddd";

        });

        document.querySelectorAll("li").forEach(li=>{

            li.style.background="#f3f4f6";
            li.style.color="black";

        });

        themeBtn.textContent=" Dark Mode";

    }

};

subjectInput.addEventListener("keypress",function(e){

    if(e.key==="Enter"){

        addSubject();

    }

});

taskInput.addEventListener("keypress",function(e){

    if(e.key==="Enter"){

        addTask();

    }

});

const resetStreakBtn =
document.getElementById("resetStreakBtn");

resetStreakBtn.onclick = function(){

    const confirmReset = confirm(
        "Are you sure you want to reset your study streak?"
    );

    if(confirmReset){

        streak = 0;

        saveData();

        updateDashboard();

        alert(" Study streak has been reset.");

    }

};


const monthYear =
document.getElementById("monthYear");

const calendarBody =
document.getElementById("calendarBody");

function loadCalendar(){

    const today = new Date();

    const currentMonth = today.getMonth();
    const currentYear = today.getFullYear();

    const firstDay =
    new Date(currentYear,currentMonth,1).getDay();

    const lastDate =
    new Date(currentYear,currentMonth+1,0).getDate();

    const months = [

        "January",
        "February",
        "March",
        "April",
        "May",
        "June",
        "July",
        "August",
        "September",
        "October",
        "November",
        "December"

    ];

    monthYear.textContent =
        months[currentMonth] + " " + currentYear;

    calendarBody.innerHTML = "";

    let date = 1;

    for(let i=0;i<6;i++){

        let row =
        document.createElement("tr");

        for(let j=0;j<7;j++){

            let cell =
            document.createElement("td");

            if(i===0 && j<firstDay){

                cell.innerHTML="";

            }

            else if(date>lastDate){

                cell.innerHTML="";

            }

            else{

                cell.innerHTML=date;

                if(date===today.getDate()){

                    cell.classList.add("today");

                }

                row.appendChild(cell);

                date++;

                continue;

            }

            row.appendChild(cell);

        }

        calendarBody.appendChild(row);

    }

}

loadCalendar();

const originalTheme =
themeBtn.onclick;

themeBtn.onclick = function(){

    originalTheme();

    const calendar =
    document.getElementById("miniCalendar");

    if(darkMode){

        calendar.style.background="#374151";
        calendar.style.color="white";

    }

    else{

        calendar.style.background="white";
        calendar.style.color="black";

    }

};

updateDashboard();

console.log(
    " Smart Study Planner Loaded Successfully"
)

const motivationInput =
document.getElementById("motivationInput");

const saveMotivationBtn =
document.getElementById("saveMotivationBtn");

motivationInput.value =
localStorage.getItem("motivation") || "";

saveMotivationBtn.onclick = function(){

    localStorage.setItem(
        "motivation",
        motivationInput.value
    );

    alert("Motivation saved!");

};