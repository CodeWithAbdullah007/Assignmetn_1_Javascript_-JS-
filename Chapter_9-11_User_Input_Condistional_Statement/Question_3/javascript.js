var color = prompt("Enter the traffic signal color (Red/Yellow/Green):");

var colorLower = color.toLowerCase();

if (colorLower === "red") {
    document.write("Red color means: Stop");
} else if (colorLower === "yellow") {
    document.write("Yellow color means: Get Ready");
} else if (colorLower === "green") {
    document.write("Green color means: Go Go Go!");
} else {
    document.write("Invalid color! Please enter Red, Yellow, or Green.");
}
