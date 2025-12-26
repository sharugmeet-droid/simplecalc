// Simple, readable calculator logic
const d = document.getElementById('display');
const nums = document.querySelectorAll('.number');
const ops = document.querySelectorAll('.operator');
const eq = document.getElementById('equals');
const clr = document.getElementById('clear');

let lastWasResult = false; // if true, next digit should start new input

// Basic math functions
function add(x, y) { return x + y; }
function subtract(x, y) { return x - y; }
function multiply(x, y) { return x * y; }
function divide(x, y) { return y === 0 ? null : x / y; }

// Show text in the display
function show(text) { d.value = String(text); }

// Read display, find a single operator and two operands, call the correct function
function operateFromDisplay() {
	let expr = d.value.replace(/×/g, '*').replace(/÷/g, '/').trim();
	if (!expr) return;

	// Remove trailing operator if user left one
	if (/[+\-*/]$/.test(expr)) expr = expr.slice(0, -1);

	// Find operator position (ignore leading minus as part of first number)
	let opIndex = -1;
	for (let i = 1; i < expr.length; i++) {
		if ('+-*/'.includes(expr[i])) { opIndex = i; break; }
	}

	if (opIndex === -1) return; // no operator found

	const left = expr.slice(0, opIndex);
	const oper = expr[opIndex];
	const right = expr.slice(opIndex + 1);

	const a = parseFloat(left);
	const b = parseFloat(right);

	if (isNaN(a) || isNaN(b)) { show('Error'); lastWasResult = true; return; }

	let result;
	switch (oper) {
		case '+': result = add(a, b); break;
		case '-': result = subtract(a, b); break;
		case '*': result = multiply(a, b); break;
		case '/': result = divide(a, b); break;
		default: result = null;
	}

	if (result === null || !isFinite(result)) {
		show("Can't divide by 0");
		lastWasResult = true;
		return;
	}

	// Format result: integer as-is, decimals limited to 6
	if (Number.isInteger(result)) show(result);
	else show(parseFloat(result.toFixed(6)));

	// After operation, reset state: next number starts fresh
	lastWasResult = true;
}

// Append numbers or decimal to the display
nums.forEach(btn => btn.onclick = () => {
	const v = btn.dataset.number;
	if (lastWasResult) { d.value = ''; lastWasResult = false; }
	// Prevent multiple decimals in the current number chunk
	const lastChunk = d.value.split(/[-+*/×÷]/).pop();
	if (v === '.' && lastChunk.includes('.')) return;
	d.value = (d.value === '0' && v !== '.') ? v : d.value + v;
});

// Append or replace operator
ops.forEach(btn => btn.onclick = () => {
	const o = btn.dataset.op;
	if (d.value === '' && o !== '-') return; // only allow leading minus
	if (/[+\-*/×÷]$/.test(d.value)) {
		// replace last operator with the new one
		d.value = d.value.slice(0, -1) + o;
	} else {
		d.value += o;
	}
	lastWasResult = false;
});

// Equals: compute using operateFromDisplay
eq.onclick = () => operateFromDisplay();

// Clear
clr.onclick = () => { show('0'); lastWasResult = false; };

// initialize
show('0');
