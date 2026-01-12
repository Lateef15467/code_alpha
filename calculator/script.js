const display = document.querySelector(".calculator-screen");
const buttons = document.querySelectorAll(".buttons button");

let currentValue = "0";
let previousValue = null;
let operator = null;
let resetNext = false;

/* ===== UPDATE DISPLAY ===== */
function updateDisplay() {
  display.value = currentValue;
}

/* ===== NUMBER INPUT ===== */
function inputNumber(num) {
  if (currentValue === "0" || resetNext) {
    currentValue = num;
    resetNext = false;
  } else {
    currentValue += num;
  }
}

/* ===== DECIMAL ===== */
function inputDecimal() {
  if (resetNext) {
    currentValue = "0.";
    resetNext = false;
    return;
  }
  if (!currentValue.includes(".")) {
    currentValue += ".";
  }
}

/* ===== OPERATOR ===== */
function setOperator(op) {
  if (operator !== null && !resetNext) {
    calculate();
  }
  previousValue = currentValue;
  operator = op;
  resetNext = true;
}

/* ===== CALCULATION ===== */
function calculate() {
  if (operator === null || previousValue === null) return;

  const prev = parseFloat(previousValue);
  const curr = parseFloat(currentValue);
  let result;

  switch (operator) {
    case "+":
      result = prev + curr;
      break;
    case "-":
      result = prev - curr;
      break;
    case "×":
      result = prev * curr;
      break;
    case "÷":
      result = curr === 0 ? "Error" : prev / curr;
      break;
    default:
      return;
  }

  currentValue = result.toString();
  operator = null;
  previousValue = null;
  resetNext = true;
}

/* ===== CLEAR ===== */
function clearAll() {
  currentValue = "0";
  previousValue = null;
  operator = null;
  resetNext = false;
}

/* ===== DELETE ===== */
function deleteDigit() {
  if (resetNext || currentValue.length === 1) {
    currentValue = "0";
    resetNext = false;
  } else {
    currentValue = currentValue.slice(0, -1);
  }
}

/* ===== PERCENT ===== */
function percent() {
  currentValue = (parseFloat(currentValue) / 100).toString();
}

/* ===== BUTTON EVENTS ===== */
buttons.forEach((button) => {
  button.addEventListener("click", () => {
    const value = button.dataset.value;
    const action = button.dataset.action;

    if (value !== undefined) {
      value === "." ? inputDecimal() : inputNumber(value);
    } else {
      switch (action) {
        case "clear":
          clearAll();
          break;
        case "delete":
          deleteDigit();
          break;
        case "percent":
          percent();
          break;
        case "operator":
          setOperator(button.textContent === "−" ? "-" : button.textContent);
          break;
        case "equals":
          calculate();
          break;
      }
    }

    updateDisplay();
  });
});

/* ===== KEYBOARD SUPPORT ===== */
document.addEventListener("keydown", (e) => {
  if (!isNaN(e.key)) inputNumber(e.key);
  if (e.key === ".") inputDecimal();
  if (["+", "-", "*", "/"].includes(e.key)) {
    const map = { "*": "×", "/": "÷", "-": "-" };
    setOperator(map[e.key] || e.key);
  }
  if (e.key === "Enter" || e.key === "=") calculate();
  if (e.key === "Backspace") deleteDigit();
  if (e.key === "Escape") clearAll();

  updateDisplay();
});

/* ===== INIT ===== */
updateDisplay();
