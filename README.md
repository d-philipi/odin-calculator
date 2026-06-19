# Odin Calculator

Final project for [The Odin Project](https://www.theodinproject.com/) **Foundations** course. A browser-based calculator built with vanilla HTML, CSS, and JavaScript — no frameworks or libraries.

## Overview

This project applies core web fundamentals learned throughout the Foundations curriculum: semantic HTML structure, CSS layout and visual design, DOM manipulation, event handling, and JavaScript logic. The calculator supports basic arithmetic, keyboard input, and a styled info panel that explains how to use the app.

## Live Demo

Open `index.html` in any modern browser, or serve the folder locally:

```bash
# Example with Python
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Project Structure

```
odin-calculator/
├── index.html          # Page skeleton and DOM hooks
├── style.css           # Layout, theme, animations, and button styles
├── script.js           # Calculator logic, DOM updates, and event listeners
├── fonts/
│   └── digital-7.regular.ttf
└── README.md
```

## HTML

The markup is intentionally minimal. Most of the UI is generated dynamically in JavaScript.

| Element | Role |
|---------|------|
| `#title` | Page heading, set via JS |
| `.info` | Welcome panel with usage instructions |
| `.display` | Shows the current expression and results |
| `.numbers` | Container for digit buttons (0–9) |
| `.operators` | Container for operator and utility buttons |
| `#flash` | Cursor-following glow effect behind the UI |

The HTML provides structure and hook points; content is injected at runtime.

## CSS & Design

The visual style uses a **dark, neon-inspired theme** with interactive feedback.

### Layout

- **Flexbox** centers the page and arranges the info panel beside the calculator (`#container` uses `display: flex`).
- The calculator uses a column layout: display on top, buttons below.
- Number keys sit in a wrapped flex row; operators and functions share a second row.

### Typography & Color

- **Digital-7** custom font (`@font-face`) on the title and display for a retro LCD look.
- Background: deep navy (`#02000e`).
- Accent blue (`#007bff`, `rgb(0, 40, 184)`) for highlights and glow.
- Function keys use color-coded glows: red for **Clear**, green for **Equals**.

### Effects & Animations

- **`pulse-glow`** keyframe animation on the main container for a subtle breathing glow.
- **`#flash`** follows the mouse with a blurred radial gradient (`mousemove` / `mouseleave` in JS).
- Buttons use **`::before` pseudo-elements** with radial gradients that fade in on `:hover`.
- **`transform: scale(1.1)`** and **`box-shadow`** transitions give tactile hover feedback.

### CSS Features Used

- CSS nesting (`.calculator { .display { ... } }`)
- Custom properties via hard-coded palette
- Transitions and keyframe animations
- Pseudo-elements for glow overlays

## JavaScript Architecture

### State

The calculator tracks a simple three-part expression:

```js
let numberLeft = '';   // First operand
let numberRight = '';  // Second operand
let operator = '';     // Selected operator (+, -, *, /)
```

`currentOperation` is derived as `numberLeft + operator + numberRight` and shown on the display.

### Data Arrays

Button groups are defined as arrays and rendered programmatically:

```js
const groupNumbers   = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'];
const groupOperators = ['+', '-', '*', '/'];
const groupFunctions = ['.', '⌫', 'C', '='];
```

### Functions

| Function | Purpose |
|----------|---------|
| `clearCalculator()` | Resets `numberLeft`, `numberRight`, and `operator` to empty strings |
| `updateDisplay()` | Rebuilds `currentOperation` and writes it to the display element |
| `calculate()` | Validates inputs, handles divide-by-zero, and returns the result via a `switch` on the operator |
| `displayResult(result)` | Clears state after a calculation; stores the result (or `"Error"`) in `numberLeft` and refreshes the display |
| `deleteLastCharacter()` | Backspace: removes the last character from the rightmost active segment (right number → operator → left number) |
| `addDecimal()` | Appends a decimal point to the active operand, preventing duplicate dots |
| `handleNumberClick(e)` | Routes digit input (click or keyboard) to `numberLeft` or `numberRight` depending on whether an operator is set |
| `handleOperatorClick(e)` | Handles operators, clear, equals, backspace, and decimal from button clicks or keyboard |

### Higher-Order Functions (HOFs)

Higher-order functions take other functions as arguments or return functions. This project uses several patterns from the Foundations curriculum:

#### `Array.prototype.map()`

Used to transform arrays into HTML strings for operators and utility buttons:

```js
groupOperators.map(operator => `<li class="operator">${operator}</li>`).join('')
groupFunctions.map(operator => `<li class="function">${operator}</li>`).join('')
```

`map` applies a callback to each item and returns a new array — here, an array of `<li>` strings that are joined and injected into the DOM.

#### `Array.prototype.forEach()`

Used to build the number pad one button at a time:

```js
groupNumbers.forEach(number => {
    numbers.innerHTML += `<li class="number">${number}</li>`;
});
```

`forEach` runs a callback for every element without returning a new array — suitable when the goal is a side effect (appending to the DOM).

#### Callbacks with `addEventListener()`

Event listeners receive arrow functions as callbacks — another common HOF pattern:

```js
document.addEventListener('mousemove', (e) => { /* move flash glow */ });
document.addEventListener('keydown', (e) => { /* keyboard input */ });
numbers.addEventListener('click', (e) => { handleNumberClick(e); });
operators.addEventListener('click', (e) => { handleOperatorClick(e); });
```

The browser calls these functions when events fire, which is the same callback model underlying `map` and `forEach`.

#### Other Array Methods

- **`includes()`** — checks whether a pressed key belongs to `groupNumbers`, `groupOperators`, or `groupFunctions`.
- **`slice()`** — removes the last character during backspace.

### Event Handling

| Input | Action |
|-------|--------|
| Number keys (0–9) | Append to active operand |
| `+`, `-`, `*`, `/` | Set operator; chains calculation if a full expression already exists |
| `.` | Add decimal to active operand |
| `Enter` | Calculate and show result |
| `Backspace` | Delete last character |
| `Delete` | Clear all |
| Mouse move | Position the background glow |

Click events on `.numbers` and `.operators` delegate to `handleNumberClick` and `handleOperatorClick`, which inspect `e.target` to determine what was pressed.

## Features

- Addition, subtraction, multiplication, and division
- Chained operations (pressing a new operator after entering a second number evaluates the current expression first)
- Decimal support
- Backspace and full clear
- Divide-by-zero guard with user feedback
- Results formatted to two decimal places via `toFixed(2)`
- Full keyboard support alongside mouse clicks
- Info panel describing usage and available operations

## What I Learned (Foundations)

This project consolidates skills from across the Foundations path:

- **HTML** — semantic structure and linking assets
- **CSS** — flexbox, custom fonts, animations, pseudo-elements, and responsive hover states
- **JavaScript** — variables, functions, conditionals, `switch`, DOM APIs (`querySelector`, `getElementById`, `textContent`, `innerHTML`)
- **Arrays & HOFs** — `map`, `forEach`, and callback-based event handling
- **Events** — click and keyboard listeners, event object properties (`e.target`, `e.key`, `e.clientX`)

## License

See [LICENSE](./LICENSE).
