let display = document.getElementById('display');
let currentExpression = '';

function appendToDisplay(value) {
    currentExpression += value;
    display.value = currentExpression;
}

function clearDisplay() {
    currentExpression = '';
    display.value = '';
}

function calculate() {
    try {
        let result = eval(currentExpression);
        display.value = result;
        currentExpression = result.toString();
    } catch (error) {
        display.value = 'Error';
        currentExpression = '';
    }
}