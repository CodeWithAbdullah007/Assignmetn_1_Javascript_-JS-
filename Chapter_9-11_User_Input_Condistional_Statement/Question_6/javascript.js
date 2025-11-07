var totalMarks = parseFloat(prompt("Enter total marks for each subject:"));

var marks1 = parseFloat(prompt("Enter marks obtained in subject 1:"));
var marks2 = parseFloat(prompt("Enter marks obtained in subject 2:"));
var marks3 = parseFloat(prompt("Enter marks obtained in subject 3:"));

var obtainedMarks = marks1 + marks2 + marks3;

var percentage = (obtainedMarks / (totalMarks * 3)) * 100;

var grade, remarks;

if (percentage >= 80) {
    grade = "A-one";
    remarks = "Excellent";
} else if (percentage >= 70) {
    grade = "A";
    remarks = "Good";
} else if (percentage >= 60) {
    grade = "B";
    remarks = "You need to improve";
} else {
    grade = "Fail";
    remarks = "Sorry";
}


document.write("<h2>Student Grade Report</h2>");
document.write("<table border='1' cellpadding='5' cellspacing='0'>");
document.write("<tr><th>Total Marks</th><th>Marks Obtained</th><th>Percentage</th><th>Grade</th><th>Remarks</th></tr>");
document.write("<tr>");
document.write("<td>" + (totalMarks*3) + "</td>");
document.write("<td>" + obtainedMarks + "</td>");
document.write("<td>" + percentage.toFixed(2) + "%</td>");
document.write("<td>" + grade + "</td>");
document.write("<td>" + remarks + "</td>");
document.write("</tr>");
document.write("</table>");
