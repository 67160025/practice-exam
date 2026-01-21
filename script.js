// --- ตัวแปรสำหรับเก็บสถานะ (State Variables) ---
let currentDisplay = "0";  
let operand1 = null;        
let operator = null;        
let shouldResetDisplay = false; 

// ดึง Element จาก HTML
const displayElement = document.getElementById('display');
const historyList = document.getElementById('history-list');

// --- 1. Function: appendDigit ---
function appendDigit(digit) {
    
    if (shouldResetDisplay) {
        currentDisplay = digit.toString();
        shouldResetDisplay = false;
    } else {
        if (currentDisplay === "0") {
            currentDisplay = digit.toString();
        } else {
            currentDisplay += digit.toString();
        }
    }
    updateDisplay();
}

// --- 2. Function: selectOperator ---
function selectOperator(op) {
    // 1. ถ้ามี operator เดิมแล้ว และยังไม่ได้กด = (chaining) → คำนวณเลย
    if (operator !== null && !shouldResetDisplay) {
        calculate();
    }
    
    // 2. เก็บ operand1 และ operator ตัวใหม่
    operand1 = currentDisplay;
    operator = op;
    
    // 3. เตรียม Reset display สำหรับตัวเลขถัดไป
    shouldResetDisplay = true;
}

// --- 3. Function: appendDecimal ---
function appendDecimal() {
    // - ถ้าเพิ่งกด operator ให้เริ่มที่ "0."
    if (shouldResetDisplay) {
        currentDisplay = "0.";
        shouldResetDisplay = false;
        updateDisplay();
        return;
    }
    
    // - ถ้ามี "." แล้ว → ห้ามเพิ่ม
    if (!currentDisplay.includes(".")) {
        currentDisplay += ".";
        updateDisplay();
    }
}

// --- 4. Function: calculate ---
function calculate() {
    // ถ้าไม่มี operator หรือไม่มี operand1 ให้จบการทำงาน
    if (operator === null || shouldResetDisplay) return;

    const num1 = parseFloat(operand1);
    const num2 = parseFloat(currentDisplay);
    let result = 0;

    // Rules: ตรวจสอบ Division by Zero
    if (operator === '/' && num2 === 0) {
        alert("Cannot divide by zero");
        clearAll();
        return;
    }

    // 4. ทำการคำนวณ
    switch (operator) {
        case '+': result = num1 + num2; break;
        case '-': result = num1 - num2; break;
        case '*': result = num1 * num2; break;
        case '/': result = num1 / num2; break;
    }

    // 5. บันทึกลง history "a op b = result"
    addHistory(operand1, operator, currentDisplay, result);

    // 6. อัพเดท display และ State
    currentDisplay = result.toString();
    operand1 = result; // เก็บผลลัพธ์ไว้เผื่อคำนวณต่อ
    operator = null;
    shouldResetDisplay = true;
    updateDisplay();
}

// --- 5. Function: clearAll ---
function clearAll() {
    currentDisplay = "0";
    operand1 = null;
    operator = null;
    shouldResetDisplay = false;
    updateDisplay();
}

// --- Helper Functions (ฟังก์ชันเสริม) ---

function updateDisplay() {
    displayElement.innerText = currentDisplay;
}

function addHistory(a, op, b, res) {
    // แปลงเครื่องหมายให้สวยงามสำหรับการแสดงผล
    let visualOp = op;
    if (op === '*') visualOp = '×';
    if (op === '/') visualOp = '÷';

    const historyItem = document.createElement('div');
    historyItem.innerText = `• ${a} ${visualOp} ${b} = ${res}`;

    historyList.appendChild(historyItem);
    
    historyList.scrollTop = historyList.scrollHeight;
}

// ปุ่มตัวเลข 0-9
for (let i = 0; i <= 9; i++) {
    document.getElementById(`btn-${i}`).addEventListener('click', () => appendDigit(i));
}

// ปุ่มจุดทศนิยม
document.getElementById('btn-decimal').addEventListener('click', appendDecimal);

// ปุ่ม Operators
document.getElementById('btn-add').addEventListener('click', () => selectOperator('+'));
document.getElementById('btn-subtract').addEventListener('click', () => selectOperator('-'));
document.getElementById('btn-multiply').addEventListener('click', () => selectOperator('*'));
document.getElementById('btn-divide').addEventListener('click', () => selectOperator('/'));

// ปุ่มเท่ากับ และ AC
document.getElementById('btn-equals').addEventListener('click', calculate);
document.getElementById('btn-clear').addEventListener('click', clearAll);