const fromCurr = document.querySelector("#fromCurr");
const toCurr = document.querySelector("#toCurr");
const fromFlag = document.querySelector("#fromFlag");
const toFlag = document.querySelector("#toFlag");
const swapbtn = document.querySelector("#swapbtn");

// filling dropdowns i.e, currency code
for(let currCode in countryList){
    let opt1 = document.createElement("option");
    opt1.value = currCode.toLowerCase();
    opt1.textContent = currCode;
    if(currCode == "USD") opt1.selected = true;
    fromCurr.appendChild(opt1);

    let opt2 = document.createElement("option");
    opt2.value = currCode.toLowerCase();
    opt2.textContent = currCode;
    if(currCode == "INR") opt2.selected = true;
    toCurr.appendChild(opt2);
}


// updating flag
function updateFlag(selectElement, flagImg){
    let currCode = selectElement.value.toUpperCase();
    let countryCode = countryList[currCode];
    flagImg.src = `https://flagsapi.com/${countryCode}/flat/64.png`;
}

fromCurr.addEventListener("change",()=>{
    updateFlag(fromCurr,fromFlag);
    getExchangeRate();                    // nothing is passes, so it is by default passes as true to save
});
toCurr.addEventListener("change",()=>{
    updateFlag(toCurr,toFlag);
    getExchangeRate();
});


// activating swap button
swapbtn.addEventListener("click",function(){
    let temp = fromCurr.value;
    fromCurr.value = toCurr.value;
    toCurr.value = temp;

    updateFlag(fromCurr, fromFlag);
    updateFlag(toCurr, toFlag);
    getExchangeRate();                    // nothing is passes, so it is by default passes as true to save
});


// local storage - JSON AND clear history button
const historyList = document.querySelector("#historyList");
const clearHistoryBtn = document.querySelector("#clearHistoryBtn");
let history = JSON.parse(localStorage.getItem("convHistory")) ||[];

function showHistory(){
    if(history.length === 0){
        clearHistoryBtn.style.display = "none";
    }else{
        clearHistoryBtn.style.display = "block";
    }
    historyList.innerHTML = "";              // to remove all history for filling it again with full loop
    for(let i=0; i<history.length; i++){
        let li = document.createElement("li");
        li.textContent = history[i];
        historyList.appendChild(li);
    }
}

function saveToHistory(entry){
    if(history[0] === entry) return;      // blocking duplicates consecutive history entries 
    history.unshift(entry);               // adds to very front instead of end.
    history = history.slice(0,5);
    localStorage.setItem("convHistory",JSON.stringify(history));  // conv is just a name for storage
    showHistory();
}
clearHistoryBtn.addEventListener("click",()=> {
    history = [];
    localStorage.removeItem("convHistory");
    showHistory();
});


// Fetching the live Exchnage rate
const amountInput = document.querySelector("#amount");
const resultText = document.querySelector("#result");
const convertbtn = document.querySelector("#convertbtn");
const rateDate = document.querySelector("#rateDate");
async function getExchangeRate(save = true) {
    let amount = Number(amountInput.value);
    if(amount <= 0){
        amount = 1;
        amountInput.value = 1;
    }

    let from = fromCurr.value;
    let to = toCurr.value;
    resultText.textContent = "Fetching live rate...";

    const url = `https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/${from}.json`;

    try{
        let response = await fetch(url);
        let data = await response.json();
        let rate = data[from][to];
        let finalAmount = (amount * rate).toFixed(3);

        resultText.textContent = `${amount} ${from.toUpperCase()} = ${finalAmount} ${to.toUpperCase()}`;
        rateDate.textContent = `Rate updated: ${data.date}`;
        if(save){
            saveToHistory(resultText.textContent);
        }
    }catch(error){
        resultText.textContent = "Could not fetch rate. Check internet.";
    }
}
convertbtn.addEventListener("click",() => getExchangeRate(true));   // wrapped in a arrow function so that browser's click mouseevent isn't passed into `save`


// enabling enter key support
amountInput.addEventListener("keydown", (e) => {
    if(e.key === 'Enter') getExchangeRate(true);
});


// call it so that in satring default value get display and along with history
getExchangeRate(false);        // false, so that it does not go in history for every reload of pages
showHistory();



// load saved theme on page open
const themebtn = document.querySelector("#themebtn");
if(localStorage.getItem("theme") === "dark"){
    document.body.classList.add("dark");
    themebtn.textContent = "🔆 Light";
}

// activating theme button
themebtn.addEventListener("click",() => {
    document.body.classList.toggle("dark");       // if body not dark,add it ,if already dark, remove it

    if(document.body.classList.contains("dark")){
        themebtn.textContent = "🔆 Light";
        localStorage.setItem("theme","dark");
    }else{
        themebtn.textContent = "🌙 Dark";
        localStorage.setItem("theme","light");
    }
});