const display = document.getElementById("display");
const buttons = document.querySelectorAll(".btn");
const clearBtn = document.getElementById("clear");
const equalsBtn = document.getElementById("equals");

let currentInput = "";

// Update display
function updateDisplay() {
  display.value = currentInput;
}

// Handle button clicks
buttons.forEach(button => {
  button.addEventListener("click", () => {
    currentInput += button.getAttribute("data-value");
    updateDisplay();
  });
});

// Clear input
clearBtn.addEventListener("click", () => {
  currentInput = "";
  updateDisplay();
});

// Calculate result
equalsBtn.addEventListener("click", () => {
  try {
    currentInput = eval(currentInput).toString();
  } catch (error) {
    currentInput = "Error";
  }
  updateDisplay();
});

// Keyboard input handling
document.addEventListener("keydown", (event) => {
  const allowedKeys = "0123456789+-*/.";
  if (allowedKeys.includes(event.key)) {
    currentInput += event.key;
    updateDisplay();
  } else if (event.key === "Enter") {
    try {
      currentInput = eval(currentInput).toString();
    } catch {
      currentInput = "Error";
    }
    updateDisplay();
  } else if (event.key === "Backspace") {
    currentInput = currentInput.slice(0, -1);
    updateDisplay();
  } else if (event.key === "Escape") {
    currentInput = "";
    updateDisplay();
  }
});
