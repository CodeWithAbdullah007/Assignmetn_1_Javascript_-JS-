var a = 2;
var b = 1;

document.write("<h2>Increment/Decrement Expression Evaluation</h2>");
document.write("Initial values: a = " + a + ", b = " + b + "<br><br>");


var step1 = --a;
document.write("Step 1 (--a): a = " + a + ", value of --a = " + step1 + "<br>");


var step2 = step1 - (--b);
document.write("Step 2 (--a - --b): a = " + a + ", b = " + b + ", value = " + step2 + "<br>");


var step3 = step2 + (++b);
document.write("Step 3 (--a - --b + ++b): a = " + a + ", b = " + b + ", value = " + step3 + "<br>");


var result = step3 + (b--);
document.write("Step 4 (--a - --b + ++b + b--): a = " + a + ", b = " + b + ", result = " + result + "<br><br>");

document.write("<strong>Final Values:</strong><br>");
document.write("a = " + a + "<br>");
document.write("b = " + b + "<br>");
document.write("result = " + result);
