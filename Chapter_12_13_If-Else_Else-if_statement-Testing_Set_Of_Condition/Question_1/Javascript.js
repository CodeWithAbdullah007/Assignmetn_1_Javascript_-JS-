let char = prompt("Enter a single character (letter or number):");

if (char !== null && char !== "") {
  let ascii = char.charCodeAt(0);
  let message = "";

  if (ascii >= 48 && ascii <= 57) {
    message = "The input is a number.";
  } 
  else if (ascii >= 65 && ascii <= 90) {
    message = "The input is an uppercase letter.";
  } 
  else if (ascii >= 97 && ascii <= 122) {
    message = "The input is a lowercase letter.";
  } 
  else {
    message = "The input is not a number or a letter.";
  }

  document.addEventListener("DOMContentLoaded", () => {
    document.getElementById("result").textContent = message;
  });
  alert(message);
} else {
  document.addEventListener("DOMContentLoaded", () => {
    document.getElementById("result").textContent = "❌ You didn't enter anything.";
  });
  alert("You didn't enter anything.");
}
