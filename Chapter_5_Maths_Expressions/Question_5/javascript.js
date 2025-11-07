var num = parseInt(prompt("Enter a number to display its multiplication table:"));

document.write("<h2>Multiplication Table of " + num + "</h2>");

for (var i = 1; i <= 10; i++) {
    var result = num * i;
    document.write(num + " × " + i + " = " + result + "<br>");
}
