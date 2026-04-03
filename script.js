const history = [];

function saveToHistory(num1, num2, operator, result) {
  const record = {
    num1: num1,
    num2: num2,
    operator: operator,
    result: result
  };

  history.push(record);
}

function add(a, b) {
  const result = a + b;
  saveToHistory(a, b, "+", result);
  return result;
}

function subtract(a, b) {
  const result = a - b;
  saveToHistory(a, b, "-", result);
  return result;
}

function multiply(a, b) {
  const result = a * b;
  saveToHistory(a, b, "*", result);
  return result;
}

function divide(a, b) {
  if (b === 0) {
    console.log("Error: Cannot divide by zero");
    return null;
  }
  const result = a / b;
  saveToHistory(a, b, "/", result);
  return result;
}

function displayHistory() {
  console.log("Calculation History:");

  history.forEach((item, index) => {
    console.log(
      `${index + 1}: ${item.num1} ${item.operator} ${item.num2} = ${item.result}`
    );
  });
}

add(5, 3);
subtract(10, 4);
multiply(6, 2);
divide(8, 2);

displayHistory();