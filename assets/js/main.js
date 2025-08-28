const display = document.getElementById('display');

function appendValue(value) {
  if (display.value === "0") display.value = "";
  display.value += value;
}

function clearDisplay() {
  display.value = "";
}

function deleteLast() {
  display.value = display.value.slice(0, -1);
}

function calculateResult() {
  try {
    display.value = eval(display.value) || "0";
  } catch {
    display.value = "Error";
  }
}
