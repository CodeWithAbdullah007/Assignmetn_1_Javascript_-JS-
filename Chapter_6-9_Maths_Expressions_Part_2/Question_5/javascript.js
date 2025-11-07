var subject1 = prompt("Enter name of subject 1:");
var subject2 = prompt("Enter name of subject 2:");
var subject3 = prompt("Enter name of subject 3:");

var totalMarks = 100;

var marks1 = parseFloat(prompt("Enter obtained marks for " + subject1 + ":"));
var marks2 = parseFloat(prompt("Enter obtained marks for " + subject2 + ":"));
var marks3 = parseFloat(prompt("Enter obtained marks for " + subject3 + ":"));


var totalObtained = marks1 + marks2 + marks3;
var totalPossible = totalMarks * 3;
var percentage = (totalObtained / totalPossible) * 100;

document.write("<h2>Student Marks Sheet</h2>");
document.write("<table border='1' cellpadding='5' cellspacing='0'>");
document.write("<tr><th>Subject</th><th>Total Marks</th><th>Obtained Marks</th><th>Percentage</th></tr>");
document.write("<tr><td>" + subject1 + "</td><td>" + totalMarks + "</td><td>" + marks1 + "</td><td>" + ((marks1/totalMarks)*100).toFixed(2) + "%</td></tr>");
document.write("<tr><td>" + subject2 + "</td><td>" + totalMarks + "</td><td>" + marks2 + "</td><td>" + ((marks2/totalMarks)*100).toFixed(2) + "%</td></tr>");
document.write("<tr><td>" + subject3 + "</td><td>" + totalMarks + "</td><td>" + marks3 + "</td><td>" + ((marks3/totalMarks)*100).toFixed(2) + "%</td></tr>");
document.write("<tr><th>Total</th><th>" + totalPossible + "</th><th>" + totalObtained + "</th><th>" + percentage.toFixed(2) + "%</th></tr>");
document.write("</table>");
