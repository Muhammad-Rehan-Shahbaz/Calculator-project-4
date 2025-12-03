function displayvalue(value) {
  const display = document.getElementById("display");
  display.value += value;
}

function clearDisplay() {
  const display = document.getElementById("display");
  display.value = "";
}

function calculate() {
  const display = document.getElementById("display");
  let expression = display.value;

  try {
    let result = eval(expression);

    display.value = result;

    saveToHistory(expression, result);
    const sidebar = document.getElementById("historySidebar");
    if (sidebar.classList.contains("show")) {
      showHistory();
    }
  } catch (e) {
    display.value = "Error Invalid expression";
  }
}

function saveToHistory(expression, result) {
  let history = JSON.parse(localStorage.getItem("calculatorHistory")) || [];

  if (history.length >= 8) {
    history.shift();
  }

  history.push(`${expression} = ${result}`);

  localStorage.setItem("calculatorHistory", JSON.stringify(history));
}

function toggleHistoryButton() {
  const sidebar = document.getElementById("historySidebar");
  sidebar.classList.toggle("show");

  if (sidebar.classList.contains("show")) {
    showHistory();
  }
}

function showHistory() {
  const history = JSON.parse(localStorage.getItem("calculatorHistory")) || [];

  const historyList = document.getElementById("historyList");
  historyList.innerHTML = "";

  if (history.length === 0) {
    historyList.innerHTML = "<li>No history available.</li>";
  } else {
    history.forEach((item) => {
      const li = document.createElement("li");
      li.textContent = item;
      historyList.appendChild(li);
    });
  }
}
function clearHistory() {
  localStorage.removeItem("calculatorHistory");
  const historyList = document.getElementById("historyList");
  historyList.innerHTML = "<li>No history available.</li>";
}

function digitdelete() {
  const display = document.getElementById("display");
  display.value = display.value.slice(0, -1);
}

document.addEventListener("keydown", function (event) {
  const key = event.key;

  if (!isNaN(key) || ["+", "-", "*", "/", "%", "."].includes(key)) {
    displayvalue(key);
  } else if (key === "Enter" || key === "=") {
    calculate();
  } else if (key === "Backspace") {
    digitdelete();
  } else if (key.toLowerCase() === "c") {
    clearDisplay();
  }
});

