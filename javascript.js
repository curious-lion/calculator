function add(a, b) {
    return a + b;
}

function subtract(a, b) {
    return a - b;
}

function multiply(a, b) {
    return a * b;
}

function divide(a, b) {
    return a / b;
}

let numA = "0";
let numB = null;
let operator = null;
let shouldResetCurrentOperationScreen = false;

const previousOperationDisplay = document.querySelector("#previous-operation");
const currentOperationDisplay = document.querySelector("#current-operation");
currentOperationDisplay.textContent = numA;

const numberButtons = document.querySelectorAll(".number");
for(button of numberButtons) {
    button.addEventListener("click", event => handleNumberButton(event));
}
const operationButtons = document.querySelectorAll(".operator");
for(button of operationButtons) {
    button.addEventListener("click", event => handleOperationButton(event));
}

const equalsButton = document.querySelector(".equal");
equalsButton.addEventListener("click", evaluate);

const clearButton = document.querySelector("#clear");
clearButton.addEventListener("click", clear);

const backspaceButton = document.querySelector("#backspace");
console.log(backspaceButton)
backspaceButton.addEventListener("click", backspace)


function handleNumberButton(event) {
    const numberInput = event.target.value;

    if(shouldResetCurrentOperationScreen && operator === null) {
        resetCurrentOperationDisplay();
    }

    if(operator === null) {
        numA = concatNumber(numA, numberInput);
    } else {
        numB = concatNumber(numB, numberInput);
    }

    updateDisplay();
}

function concatNumber(initial, toConcat) {

    console.log(typeof initial)

    if(initial === "0" || initial === null) {
        if(toConcat === ".") {
            console.log("true")
            return "0.";
        } else {
            return toConcat;
        }
    } else {
        if(initial.includes(".") && toConcat === ".") {
            return initial;
        } else {
            return `${initial}${toConcat}`;
        }

    }
}

function handleOperationButton(event) {
    if(operator === null || numB === null) {
        operator = event.target.value;
    } else {
        numA = operate(operator, numA, numB).toString();
        operator = event.target.value;
        numB = null;
    }
     

    updateDisplay();
}

function evaluate() {
    if (operator === null || numB === null) {
        return;
    }

    numA = operate(operator, numA, numB).toString();
    operator = null;
    numB = null;
    shouldResetCurrentOperationScreen = true;

    updateDisplay();
}

function operate(operator, numA, numB) {

    previousOperationDisplay.textContent = numA + operator + numB;

    switch(operator) {
        case "+":
            return add(numA, numB);
        case "-":
            return subtract(numA, numB);
        case "*":
            return multiply(numA, numB);
        case "/":
            return divide(numA, numB);
    }
}


function backspace() {
    if(operator === null) {
        numA = (numA.length === 1) ? "0" : numA.slice(0, -1);
    } else {
        if(numB === null) {
            return;
        }
        numB = numB.slice(0, -1);
    }

    updateDisplay();
}




function updateDisplay() {
    if(operator === null) {
        currentOperationDisplay.textContent = numA;
    } else if(numB === null) {
        currentOperationDisplay.textContent = numA + operator;
    } else {
        currentOperationDisplay.textContent = numA + operator + numB;
    }
    
}



function clear() {
    clearVariables();
    clearDisplay();
}

function clearVariables() {
    numA = "0";
    operator = null;
    numB = null;
}

function clearDisplay() {
    currentOperationDisplay.textContent = numA;
    previousOperationDisplay.textContent = "";
}

function resetCurrentOperationDisplay() {
    clear();
    shouldResetCurrentOperationScreen = false;
}