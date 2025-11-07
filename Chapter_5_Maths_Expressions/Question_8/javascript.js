var totalMarks = parseFloat(prompt("Enter total marks:"));
var obtainedMarks = parseFloat(prompt("Enter marks obtained by the student:"));


var percentage = (obtainedMarks / totalMarks) * 100;

document.write("<h2>Student Result</h2>");
document.write("Total Marks: " + totalMarks + "<br>");
document.write("Marks Obtained: " + obtainedMarks + "<br>");
document.write("Percentage: " + percentage.toFixed(2) + "%");
