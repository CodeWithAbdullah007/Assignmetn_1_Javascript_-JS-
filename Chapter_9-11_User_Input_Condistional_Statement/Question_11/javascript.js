var num1 = parseFloat(prompt("Enter the first number:"));

var num2 = parseFloat(prompt("Enter the second number:"));

var operator = prompt("Enter operation (+, -, *, /, %):");

var result;

if (operator === "+") {
    result = num1 + num2;
} else if (operator === "-") {
    result = num1 - num2;
} else if (operator === "*") {
    result = num1 * num2;
} else if (operator === "/") {
    if(num2 === 0){
        result = "Error! Division by zero";
    } else {
        result = num1 / num2;
    }
} else if (operator === "%") {
    if(num2 === 0){
        result = "Error! Division by zero";
    } else {
        result = num1 % num2;
    }
} else {
    result = "Invalid operator";
}

document.write("<h2>Calculator Result</h2>");
document.write(num1 + " " + operator + " " + num2 + " = " + result);
