var correctPassword = "12345";

var userPassword = prompt("Enter your password:");

var result = "";

if (!userPassword) {
    result = "Please enter your password.";
}
else if (userPassword === correctPassword) {
    result = "Correct! The password you entered matches the original password.";
} 
else {
    result = "Incorrect password.";
}

document.addEventListener("DOMContentLoaded", function() {
    document.getElementById("result").textContent = result;
});
alert(result);
