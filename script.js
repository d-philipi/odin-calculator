const title = document.getElementById('title');
const container = document.getElementById('container');
const flash = document.getElementById('flash');
const info = document.querySelector('.info');
const calculator = document.querySelector('.calculator');
const display = document.querySelector('.display');
const numbers = document.querySelector('.numbers');
const operators = document.querySelector('.operators');

let numberLeft = '';
let numberRight = '';
let operator = '';

let currentOperation = numberLeft + operator + numberRight;

const groupNumbers = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'];
const groupOperators = ['+', '-', '*', '/'];
const groupFunctions = ['.', '⌫', 'C', '='];

title.textContent = 'Calculator';

info.innerHTML = `
    <div class="info-title">Welcome to the Odin Calculator!</div>
    <div class="info-section">
        <p class="info-description">
            This project is a <span class="highlight">stylish calculator</span> created 
            for The Odin Project, built with <span class="highlight">HTML</span>, <span class="highlight">CSS</span>, 
            and <span class="highlight">JavaScript</span>. It features a modern, interactive interface with glowing effects 
            and responsive button animations. It also has a <span class="highlight">info</span> section with the following features:
        </p>
    </div>
    <div class="info-section">
        <div class="info-subtitle">You can use the calculator to perform the following operations:</div>
        <ul class="info-list">
            <h2>Basic arithmetic:</h2>
            <ul class="info-sublist">
                <li><span class="info-op">Addition</span> <span class="op-symbol">(+)</span></li>
                <li><span class="info-op">Subtraction</span> <span class="op-symbol">(-)</span></li>
                <li><span class="info-op">Multiplication</span> <span class="op-symbol">(*)</span></li>
                <li><span class="info-op">Division</span> <span class="op-symbol">(/)</span></li>
            </ul>
        </ul>
    </div>
    <div class="info-section">
        <div class="info-subtitle">Functions available:</div>
        <ul class="info-list">
            <li><span class="function-key">C (Clear):</span><span class="function-desc"> Resets the calculator, clearing all current entries and results.</span></li>
            <li><span class="function-key">= (Equals):</span><span class="function-desc"> Calculates and displays the result of the entered expression.</span></li>
        </ul>
    </div>
    <div class="info-section">
        <div class="info-subtitle">How to use:</div>
        <ul class="info-list">
            <li>Click directly on the <span class="highlight">number</span> and <span class="highlight">operator</span> buttons to build your calculation.</li>
            <li>Only valid mathematical sequences are accepted; invalid inputs will be ignored.</li>
            <li>The <span class="highlight">display</span> shows your current input and results, and updates as you interact.</li>
            <li>Enjoy the glowing visual feedback as you move your mouse and interact with the calculator!</li>
        </ul>
    </div>
    <div class="info-section info-footer">
        Feel free to experiment, perform quick math, and experience the interactive design!
    </div>
`;

operators.innerHTML = `
    <ul class="operator-container">
    ${groupOperators.map(operator => `<li class="operator">${operator}</li>`).join('')}
    </ul>
    <ul class="functions">
    ${groupFunctions.map(operator => `<li class="function">${operator}</li>`).join('')}
    </ul>
`;

groupNumbers.forEach(number => {
    numbers.innerHTML += `<li class="number">${number}</li>`;
});


const clearCalculator = () => {
    numberLeft = '';
    numberRight = '';
    operator = '';
}

const updateDisplay = () => {
    currentOperation = numberLeft + operator + numberRight;
    display.textContent = currentOperation;
}

const calculate = () => {
    if (numberLeft === '') {
        alert('First number not selected');
        return '';
    }
    if (operator === '') {
        alert('No operator selected');
        return '';
    }
    if (numberRight === '') {
        alert('Second number not selected');
        return '';
    }
    if (operator === '/' && numberRight === '0') {
        alert('Cannot divide by 0');
        return 'Error';
    }
    switch (operator) {
        case '+':
            return parseInt(numberLeft) + parseInt(numberRight);
        case '-':
            return parseInt(numberLeft) - parseInt(numberRight);
        case '*':
            return parseInt(numberLeft) * parseInt(numberRight);
        case '/':
            return parseInt(numberLeft) / parseInt(numberRight);
        default:
            return 'Error';
    }
}

const displayResult = (result) => {
    clearCalculator();
    result === 'Error'
        ? numberLeft = 'Error'
        : numberLeft = result.toFixed(2).toString();
    updateDisplay();
}

const deleteLastCharacter = () => {
    if (currentOperation === '') {
        return;
    }
    if (numberRight !== '') {
        numberRight = numberRight.slice(0, -1);
    } else if (operator !== '') {
        operator = '';
    } else {
        numberLeft = numberLeft.slice(0, -1);
    }
}

const addDecimal = () => {
    if (numberRight !== '' && !numberRight.includes('.')) {
        numberRight += '.';
    }
    if (numberRight === '' && operator !== '') {
        numberRight = '0.';
    }
    if (numberLeft !== '' && !numberLeft.includes('.') && operator === '') {
        numberLeft += '.';
    }
    if (numberLeft === '' && operator === '') {
        numberLeft = '0.';
    }
}

const handleNumberClick = (e) => {
    if (currentOperation === 'Error') {
        clearCalculator();
        updateDisplay();
    }
    if ((e.target.classList.contains('number') || groupNumbers.includes(e.key)) && operator === '') {
        numberLeft += e.target.classList.contains('number') ? e.target.textContent : e.key;
        updateDisplay();
    }
    if ((e.target.classList.contains('number') || groupNumbers.includes(e.key)) && operator !== '') {
        numberRight += e.target.classList.contains('number') ? e.target.textContent : e.key;
        updateDisplay();
    }
}

const handleOperatorClick = (e) => {
    if (e.target.classList.contains('operator') || groupOperators.includes(e.key)) {
        if (numberRight !== '') {
            displayResult(calculate());
        } else {
            operator = e.target.classList.contains('operator') ? e.target.textContent : e.key;
            updateDisplay();
        }
    }
    if (e.target.classList.contains('function') || groupFunctions.includes(e.key)) {
        if (e.target.innerText === 'C' || e.key === 'Delete') {
            clearCalculator();
            updateDisplay();
        }
        if (e.target.innerText === '=' || e.key === 'Enter') {
            const result = calculate();
            if (result || result === 0) {
                displayResult(result);
            }
        }
        if (e.target.innerText === '⌫' || e.key === 'Backspace') {
            deleteLastCharacter();
            updateDisplay();
        }
        if (e.target.innerText === '.' || e.key === '.') {
            addDecimal();
            updateDisplay();
        }
    }
}

document.addEventListener('mousemove', (e) => {
    flash.style.display = 'block';
    flash.style.left = e.clientX - 75 + 'px';
    flash.style.top = e.clientY - 75 + 'px';
});

document.addEventListener('mouseleave', (e) => {
    flash.style.display = 'none';
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'Backspace') {
        deleteLastCharacter();
        updateDisplay();
    }
    if (e.key === '.') {
        addDecimal();
        updateDisplay();
    }
    if (e.key === 'Delete') {
        clearCalculator();
        updateDisplay();
    }
    if (e.key === 'Enter') {
        const result = calculate();
        if (result || result === 0) {
            displayResult(result);
        }
    }
    if (groupNumbers.includes(e.key)) {
        handleNumberClick(e);
    }
    if (groupOperators.includes(e.key)) {
        handleOperatorClick(e);
    }
});

numbers.addEventListener('click', (e) => {
    handleNumberClick(e);
});

operators.addEventListener('click', (e) => {
    handleOperatorClick(e);
});