var celsius = parseFloat(prompt("Enter temperature in Celsius:"));

var fahrenheitFromC = (celsius * 9/5) + 32;
document.write(celsius + "°C is " + fahrenheitFromC + "°F<br>");


var fahrenheit = parseFloat(prompt("Enter temperature in Fahrenheit:"));


var celsiusFromF = (fahrenheit - 32) * 5/9;
document.write(fahrenheit + "°F is " + celsiusFromF + "°C");
