const buttons = [
    "AC", "+/-", "%", "/",
    "7", "8", "9", "*",
    "4", "5", "6", "-",
    "1", "2", "3", "+",
    "0", ".", "="
];

let expression = "";
let calculator = document.getElementById("calculator");

calculator.className = "calculator";

const display = document.createElement("div");
display.className = "display";
display.innerText = "0";
calculator.appendChild(display);

const btnBox = document.createElement("div");
btnBox.className = "buttons";
calculator.appendChild(btnBox);

// Create buttons dynamically
buttons.forEach(text => {
    const btn = document.createElement("button");
    btn.innerText = text;

    if (isNaN(text) && text !== "." && text !== "0") {
        btn.classList.add("operator");
    }
    if (text === "=") btn.classList.add("equal");

    btn.onclick = () => handleInput(text);
    btnBox.appendChild(btn);
});

function handleInput(value) {
    if (isNumber(value) || value === ".") {
        addNumber(value);
    }
    else if (isOperator(value)) {
        addOperator(value);
    }
    else if (value === "AC") {
        clearAll();
    }
    else if (value === "+/-") {
        toggleSign();
    }
    else if (value === "%") {
        percentage();
    }
    else if (value === "=") {
        calculateResult();
    }

    updateDisplay();
}

// Helpers
function isNumber(val) {
    return !isNaN(val);
}

function isOperator(val) {
    return ["+", "-", "*", "/"].includes(val);
}

// Core logic
function addNumber(num) {
    expression += num;
}

function addOperator(op) {
    if (expression === "") return;

    const lastChar = expression.slice(-1);
    if (isOperator(lastChar)) {
        expression = expression.slice(0, -1) + op;
    } else {
        expression += op;
    }
}

function toggleSign() {
    let match = expression.match(/(-?\d+\.?\d*)$/);
    if (!match) return;

    let number = match[0];
    let toggled = number.startsWith("-")
        ? number.slice(1)
        : "-" + number;

    expression = expression.slice(0, -number.length) + toggled;
}

function percentage() {
    let match = expression.match(/(\d+\.?\d*)$/);
    if (!match) return;

    let num = match[0];
    expression = expression.slice(0, -num.length) + (num / 100);
}

function calculateResult() {
    try {
        let result = Function("return " + expression)();
        expression = result.toString();
    } catch {
        expression = "Error";
    }
}

function clearAll() {
    expression = "";
}

function updateDisplay() {
    display.innerText = expression || "0";
}

















































































































































































































































































































