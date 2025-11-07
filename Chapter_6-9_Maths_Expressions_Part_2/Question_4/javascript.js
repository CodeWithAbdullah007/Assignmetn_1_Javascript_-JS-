var num = prompt("Enter a number for multiplication table:");

if (num === "" || num === null) {
    num = 5;
} else {
    num = parseInt(num);
}

document.write("<h2>Multiplication Table of " + num + "</h2>");

for (var i = 1; i <= 10; i++) {
    document.write(num + " × " + i + " = " + (num * i) + "<br>");
}
