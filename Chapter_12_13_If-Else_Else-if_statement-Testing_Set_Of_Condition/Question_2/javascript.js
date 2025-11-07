let num1 = prompt("Enter the first integer:");
let num2 = prompt("Enter the second integer:");

num1 = Number(num1);
num2 = Number(num2);

let result = "";

if (isNaN(num1) || isNaN(num2)) {
  result = "Invalid input! Please enter valid integers.";
} else {
  if (num1 > num2) {
    result = `The larger number is ${num1}.`;
  } else if (num2 > num1) {
    result = `The larger number is ${num2}.`;
  } else {
    result = "Both numbers are equal.";
  }
}

document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("result").textContent = result;
});
alert(result);
