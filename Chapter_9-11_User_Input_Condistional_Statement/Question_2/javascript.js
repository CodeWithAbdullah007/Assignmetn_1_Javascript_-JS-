var gender = prompt("Enter your gender (male/female):");

var genderLower = gender.toLowerCase();

if (genderLower === "male") {
    document.write("Good Morning Sir.");
} else if (genderLower === "female") {
    document.write("Good Morning Ma'am.");
} else {
    document.write("Good Morning!");
}
