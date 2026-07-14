// script.js
const display = document.getElementById('display');
const buttons = document.querySelectorAll('.btn');
const toggleModeBtn = document.getElementById('toggleMode');
const toggleThemeBtn = document.getElementById('toggleTheme');
const sciButtons = document.querySelector('.scientific-buttons');
const toggleAngleBtn = document.getElementById('toggleAngle');
const historyList = document.getElementById('historyList');
const memoryButtons = document.querySelectorAll('[data-memory]');

let isScientific = false;
let isDeg = true;
let memory = 0;
let history = [];

function calculateValue(value) {
  if (value === 'AC') {
    display.value = '';
  } else if (value === 'DEL') {
    display.value = display.value.slice(0, -1);
  } else if (value === '=') {
    try {
      const expr = display.value;
      const result = evalExpression(expr);
      if (typeof result !== 'undefined') {
        display.value = result;
        updateHistory(expr, result);
      }
    } catch {
      display.value = 'Error';
    }
  } else if (value === 'pi') {
    display.value += Math.PI.toFixed(8);
  } else if (value === 'e') {
    display.value += Math.E.toFixed(8);
  } else if (value === '√') {
    try {
      const val = evalExpression(display.value);
      display.value = val >= 0 ? Math.sqrt(val).toFixed(8) : 'Error';
    } catch {
      display.value = 'Error';
    }
  } else if (['sin', 'cos', 'tan'].includes(value)) {
    try {
      const angle = evalExpression(display.value);
      const rad = isDeg ? angle * (Math.PI / 180) : angle;
      const result = Math[value](rad);
      display.value = isNaN(result) ? 'Error' : result.toFixed(8);
    } catch {
      display.value = 'Error';
    }
  } else if (value === 'log') {
    try {
      const val = evalExpression(display.value);
      display.value = val > 0 ? Math.log10(val).toFixed(8) : 'Error';
    } catch {
      display.value = 'Error';
    }
  } else if (value === 'ln') {
    try {
      const val = evalExpression(display.value);
      display.value = val > 0 ? Math.log(val).toFixed(8) : 'Error';
    } catch {
      display.value = 'Error';
    }
  } else if (value === '!') {
    try {
      const val = evalExpression(display.value);
      display.value = factorial(val);
    } catch {
      display.value = 'Error';
    }
  } else if (value === '^') {
    display.value += '**';
  } else {
    display.value += value;
  }
}

function factorial(n) {
  n = Math.floor(n);
  if (n < 0) return 'Error';
  let result = 1;
  for (let i = 2; i <= n; i++) {
    result *= i;
  }
  return result;
}

function evalExpression(exp) {
  return Function(`'use strict'; return (${exp})`)();
}

function updateHistory(expression, result) {
  if (!expression || typeof result === 'undefined' || isNaN(result)) return;
  const entry = `${expression} = ${result}`;
  history.unshift(entry);
  if (history.length > 5) history.pop();
  renderHistory();
}

function renderHistory() {
  historyList.innerHTML = '';
  history.forEach(item => {
    const li = document.createElement('li');
    li.textContent = item;
    li.addEventListener('click', () => {
      const parts = item.split('=');
      if (parts.length === 2) display.value = parts[1].trim();
    });
    historyList.appendChild(li);
  });
}

buttons.forEach(btn => {
  btn.addEventListener('click', () => {
    const value = btn.getAttribute('data-value');
    calculateValue(value);
  });
});

toggleModeBtn.addEventListener('click', () => {
  isScientific = !isScientific;
  sciButtons.classList.toggle('hidden');
  toggleModeBtn.textContent = isScientific ? 'Basic Mode' : 'Scientific Mode';
});

toggleAngleBtn.addEventListener('click', () => {
  isDeg = !isDeg;
  toggleAngleBtn.textContent = isDeg ? 'Deg' : 'Rad';
});

toggleThemeBtn.addEventListener('click', () => {
  document.body.classList.toggle('dark-mode');
  toggleThemeBtn.textContent = document.body.classList.contains('dark-mode') ? 'Dark Theme' : 'Light Theme';
});

document.addEventListener('keydown', (e) => {
  const validKeys = '0123456789/*-+.()'.split('');
  if (validKeys.includes(e.key)) {
    display.value += e.key;
  } else if (e.key === 'Enter') {
    e.preventDefault();
    calculateValue('=');
  } else if (e.key === 'Backspace') {
    calculateValue('DEL');
  }
});

memoryButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    const action = btn.getAttribute('data-memory');
    const current = parseFloat(display.value) || 0;
    if (action === 'MC') memory = 0;
    if (action === 'MR') display.value += memory;
    if (action === 'M+') memory += current;
    if (action === 'M-') memory -= current;
  });
});
