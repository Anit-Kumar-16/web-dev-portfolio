const timerDisplay = document.querySelector("#timerDisplay");
const startbtn = document.querySelector("#startbtn");
const pausebtn = document.querySelector("#pausebtn");
const resetbtn = document.querySelector("#resetbtn");

// App state
let totalSeconds = 25 * 60;
let timeLeft = totalSeconds;
let timeId = null;                           // null means timer is not currently running

// raw second into MM:SS
function updateDisplay(){
    let minutes = Math.floor(timeLeft / 60);
    let seconds = timeLeft % 60;

    let formatted = `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;    // for padding it with 0 if single digit
    timerDisplay.textContent = formatted;
    document.title = `${formatted} - Pomodoro`;                    // 
}


// start countdown
function startTimer(){
    if(timeId !== null) return;            // prevents double-click from starting 2 times at once

    timeId = setInterval(()=> {
        timeLeft--;
        updateDisplay();

        if(timeLeft <= 0){
            clearInterval(timeId);
            timeId = null;
            alert("Time's up!");
        }
    },1000);
}


// Pause & Reset
function pauseTimer(){
    clearInterval(timeId);
    timeId = null;
}
function resetTimer(){
    pauseTimer();
    timeLeft = totalSeconds;
    updateDisplay();
}


startbtn.addEventListener("click",startTimer);
pausebtn.addEventListener("click",pauseTimer);
resetbtn.addEventListener("click",resetTimer);


// setting focus and break buttons
const focusbtn = document.querySelector("#focusbtn");
const breakbtn = document.querySelector("#breakbtn");
const customForm = document.querySelector("#customForm");
const customMinutes = document.querySelector("#customMinutes");

function setMode(minutes, activebtn){
    pauseTimer();
    totalSeconds = minutes * 60;
    timeLeft = totalSeconds;

    focusbtn.classList.remove("active");
    breakbtn.classList.remove("active");
    if(activebtn) activebtn.classList.add("active");

    updateDisplay();
}

focusbtn.addEventListener("click",() =>{ setMode(25,focusbtn)});
breakbtn.addEventListener("click",() =>{ setMode(5,breakbtn)});


customForm.addEventListener("submit",(e) => {
    e.preventDefault();                          // stops browser from reloading the page on form submit

    let mins = Number(customMinutes.value);
    if(mins <= 0) return ;

    setMode(mins, null);
    customMinutes.value = "";
});



updateDisplay();                                     // just to display in starting without writing in html