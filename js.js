// ============================================================
// DOM ELEMENTS
// ============================================================
const display = document.querySelector('.display');
const numberButtons = document.querySelectorAll('.row button:not(.operator):not(.equals)');
const operatorButtons = document.querySelectorAll('.operator');
const equalsButton = document.querySelector('.equals');
const clearButton = document.querySelector('.btn-wide');

// ============================================================
// STATE
// ============================================================
let firstOperand = null;
let currentOperator = null;
let secondOperand = '';
let awaitingSecondOperand = false;

// ============================================================
// MATH OPERATIONS
// ============================================================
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
  if (b === 0) {
    throw new Error('Cannot divide by zero');
  }
  return a / b;
}

function operate(a, b, operation) {
  switch (operation) {
    case '+':
      return add(a, b);
    case '−':
      return subtract(a, b);
    case '×':
      return multiply(a, b);
    case '÷':
      return divide(a, b);
    default:
      throw new Error('Invalid operation');
  }
}

// ============================================================
// EVENT HANDLERS
// ============================================================
function handleNumberClick(button) {
  if (awaitingSecondOperand) {
    secondOperand += button.textContent;
    display.textContent += button.textContent;
  } else if (display.textContent === '0') {
    display.textContent = button.textContent;
  } else {
    display.textContent += button.textContent;
  }
}

function handleOperatorClick(button) {
  firstOperand = display.textContent;
  currentOperator = button.textContent;
  secondOperand = '';
  awaitingSecondOperand = true;
  display.textContent += ' ' + currentOperator + ' ';
}

function handleEqualsClick() {
  const result = operate(Number(firstOperand), Number(secondOperand), currentOperator);
  display.textContent = result;
  awaitingSecondOperand = false;
}

function handleClearClick() {
  display.textContent = '0';
  firstOperand = null;
  currentOperator = null;
  secondOperand = '';
  awaitingSecondOperand = false;
}

// ============================================================
// EVENT LISTENERS
// ============================================================
numberButtons.forEach(button => {
  button.addEventListener('click', () => handleNumberClick(button));
});

operatorButtons.forEach(button => {
  button.addEventListener('click', () => handleOperatorClick(button));
});

equalsButton.addEventListener('click', handleEqualsClick);

clearButton.addEventListener('click', handleClearClick);
