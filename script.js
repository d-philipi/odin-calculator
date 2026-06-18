const title = document.getElementById('title');
const container = document.getElementById('container');
const flash = document.getElementById('flash');
const info = document.querySelector('.info');
const calculator = document.querySelector('.calculator');
const display = document.querySelector('.display');
const numbers = document.querySelector('.numbers');
const operators = document.querySelector('.operators');

title.textContent = 'Calculator';

info.textContent = `
Welcome to the Odin Calculator!

This project is a stylish calculator created for The Odin Project, built with HTML, CSS, and JavaScript. It features a modern, interactive interface with glowing effects and responsive button animations.

You can use the calculator to perform the following operations:
- Basic arithmetic: 
    • Addition (+)
    • Subtraction (-)
    • Multiplication (*)
    • Division (/)

Functions available:
- "C" (Clear): Resets the calculator, clearing all current entries and results.
- "=" (Equals): Calculates and displays the result of the entered expression.

How to use:
- Click directly on the number and operator buttons to build your calculation.
- Only valid mathematical sequences are accepted; invalid inputs will be ignored.
- The display shows your current input and results, and updates as you interact.
- Enjoy the glowing visual feedback as you move your mouse and interact with the calculator!

Feel free to experiment, perform quick math, and experience the interactive design!
`;

operators.innerHTML = `
    <ul class="operator-container">
        <li class="operator">+</li>
        <li class="operator">-</li>
        <li class="operator">*</li>
        <li class="operator">/</li>
    </ul>
    <ul class="functions">
        <li class="function">C</li>
        <li class="function">=</li>
    </ul>
`;

for (let i = 0; i < 10; i++) {
    numbers.innerHTML += `<li class="number">${i}</li>`;
}

document.addEventListener('mousemove', (e) => {
    flash.style.display = 'block';
    flash.style.left = e.clientX - 75 + 'px';
    flash.style.top = e.clientY - 75 + 'px';
});