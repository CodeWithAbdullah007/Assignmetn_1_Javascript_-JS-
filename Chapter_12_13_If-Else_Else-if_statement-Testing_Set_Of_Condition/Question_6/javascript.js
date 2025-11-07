var hour = prompt("Enter current hour (0-23):");
hour = Number(hour);

var greeting = "";

if (isNaN(hour) || hour < 0 || hour > 23) {
    greeting = "Invalid hour!";
} 
else if (hour >= 0 && hour < 12) {
    greeting = "Good morning";
} 
else if (hour >= 12 && hour < 18) {
    greeting = "Good afternoon";
} 
else if (hour >= 18 && hour < 21) {
    greeting = "Good evening";
} 
else {
    greeting = "Good night";
}


document.addEventListener("DOMContentLoaded", function() {
    document.getElementById("result").textContent = greeting;
});
alert(greeting);
