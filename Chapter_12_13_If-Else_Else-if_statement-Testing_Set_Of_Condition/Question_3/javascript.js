var num = prompt("Enter a number:");

num = Number(num);

var result = "";

if (isNaN(num)) {
  result = "Please enter a valid number.";
} else if (num > 0) {
  result = "The number is positive.";
} else if (num < 0) {
  result = "The number is negative.";
} else {
  result = "The number is zero.";
}

document.addEventListener("DOMContentLoaded", function() {
  document.getElementById("result").textContent = result;
});
alert(result);
