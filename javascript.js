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

let numA = 0;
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
equalsButton.addEventListener("click", event => handleEqualsButton(event));

const clearButton = document.querySelector(".clear");
clearButton.addEventListener("click", clear);


function handleNumberButton(event) {
    const numberInput = event.target.value;

    if(shouldResetCurrentOperationScreen) {
        resetCurrentOperationDisplay();
    }

    if(operator === null) {
        numA = concatNumber(numA, numberInput);
    } else {
        numB = concatNumber(numB, numberInput);
    }

    console.log(numA)

    updateDisplay();
}
function handleOperationButton(event) {
    if(operator === null || numB === null) {
        operator = event.target.value;
    } else {
        numA = operate(operator, numA, numB);
        operator = event.target.value;
        numB = null;
    }
     

    updateDisplay();
}

function handleEqualsButton(event) {
    if (operator === null || numB === null) {
        return;
    }
    numA = operate(operator, numA, numB);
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

function concatNumber(initial, toConcat) {

    if(initial === 0 || initial === null) {
        return Number(toConcat);
    } else {
        return Number(`${initial}${toConcat}`);
    }
}

function updateDisplay() {
    if(numB === null) {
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
    numA = 0;
    operator = null;
    numB = null;
}

function clearDisplay() {
    currentOperationDisplay.textContent = numA;
    previousOperationDisplay.textContent = "";
}

function resetCurrentOperationDisplay() {
    clear();
    console.log(numA);
    shouldResetCurrentOperationScreen = false;
}