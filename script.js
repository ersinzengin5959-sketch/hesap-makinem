lucide.createIcons();

let currentInput = '0';
let previousInput = '';
let operation = null;

const display = document.getElementById('display');
const prevDisplay = document.getElementById('prev-op');

function updateDisplay() {
    display.innerText = currentInput;
    prevDisplay.innerText = previousInput + (operation || "");
}

function appendNumber(num) {
    if (currentInput === '0') currentInput = num;
    else currentInput += num;
    updateDisplay();
}

function deleteLast() {
    currentInput = currentInput.slice(0, -1);
    if (currentInput === "") currentInput = "0";
    updateDisplay();
}

function setOp(op) {
    if (currentInput === "0") return;
    operation = op;
    previousInput = currentInput;
    currentInput = "0";
    updateDisplay();
}

function calculate() {
    let result;
    const prev = parseFloat(previousInput);
    const current = parseFloat(currentInput);

    if (isNaN(prev) || isNaN(current)) return;

    switch (operation) {
        case '+': result = prev + current; break;
        case '-': result = prev - current; break;
        case '*': result = prev * current; break;
        case '/': 
            if (current === 0) {
                result = "HATA";
            } else {
                result = prev / current;
            }
            break;
        default: return;
    }

    currentInput = result.toString();
    operation = null;
    previousInput = '';
    updateDisplay();
}
