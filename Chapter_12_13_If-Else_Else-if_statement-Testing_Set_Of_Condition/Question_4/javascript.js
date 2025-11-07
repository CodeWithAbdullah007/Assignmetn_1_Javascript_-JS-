var char = prompt("Enter a single character:");

char = char.toLowerCase();

var result = "";

if (!char || char.length !== 1) {
    result = "Please enter exactly one character.";
} 

else if (char == "a" || char == "e" || char == "i" || char == "o" || char == "u") {
    result = "true";
} 
else {
    result = "false";
}

document.addEventListener("DOMContentLoaded", function() {
    document.getElementById("result").textContent = result;
});
alert(result);
