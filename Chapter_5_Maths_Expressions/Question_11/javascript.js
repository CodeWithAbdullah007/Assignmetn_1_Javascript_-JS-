var currentYear = parseInt(prompt("Enter the current year:"));
var birthYear = parseInt(prompt("Enter your birth year:"));

var age1 = currentYear - birthYear;
var age2 = age1 - 1; 


document.write("<h2>Age Calculator</h2>");
document.write("They are either " + age2 + " or " + age1 + " years old.");
