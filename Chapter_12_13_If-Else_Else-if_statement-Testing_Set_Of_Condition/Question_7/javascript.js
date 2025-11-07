var time = prompt("Enter time in 24-hour format (e.g., 1900 for 7 PM):");
time = Number(time);

var result = "";

if (isNaN(time) || time < 0 || time > 2359 || (time % 100) >= 60) {
    result = "Invalid time format!";
} 
else {
    var hours = Math.floor(time / 100);
    var minutes = time % 100;
    var period = "";

    if (hours == 0) {
        hours = 12;
        period = "AM";
    } else if (hours < 12) {
        period = "AM";
    } else if (hours == 12) {
        period = "PM";
    } else {
        hours = hours - 12;
        period = "PM";
    }

    result = "The time is " + hours + ":" + (minutes < 10 ? "0" + minutes : minutes) + " " + period;
}

document.addEventListener("DOMContentLoaded", function() {
    document.getElementById("result").textContent = result;
});
alert(result);
