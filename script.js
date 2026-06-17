const title = document.getElementById('title');
const container = document.getElementById('container');
const flash = document.getElementById('flash');
const info = document.querySelector('.info');
const calculator = document.querySelector('.calculator');
const display = document.querySelector('.display');
const numbers = document.querySelector('.numbers');
const operators = document.querySelector('.operators');

title.textContent = 'Calculator';

info.textContent = `This is a calculator
The calculator is a project for The Odin Project.
It is a simple calculator that can be used to perform basic arithmetic operations.
The calculator is built using HTML, CSS, and JavaScript.
`;

numbers.innerHTML = `
    <li class="number">0</li>
    <li class="number">1</li>
    <li class="number">2</li>
    <li class="number">3</li>
    <li class="number">4</li>
    <li class="number">5</li>
    <li class="number">6</li>
    <li class="number">7</li>
    <li class="number">8</li>
    <li class="number">9</li>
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

document.addEventListener('mousemove', (e) => {
    flash.style.display = 'block';
    flash.style.left = e.clientX - 75 + 'px';
    flash.style.top = e.clientY - 75 + 'px';
});