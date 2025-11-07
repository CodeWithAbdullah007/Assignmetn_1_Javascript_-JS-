var price1 = parseFloat(prompt("Enter price of item 1 (PKR):"));
var quantity1 = parseInt(prompt("Enter ordered quantity of item 1:"));

var price2 = parseFloat(prompt("Enter price of item 2 (PKR):"));
var quantity2 = parseInt(prompt("Enter ordered quantity of item 2:"));

var shippingCharges = parseFloat(prompt("Enter shipping charges (PKR):"));


var totalCost = (price1 * quantity1) + (price2 * quantity2) + shippingCharges;

document.write("<h2>Shopping Cart Receipt</h2>");
document.write("Price of item 1: " + price1 + " PKR<br>");
document.write("Quantity of item 1: " + quantity1 + "<br><br>");

document.write("Price of item 2: " + price2 + " PKR<br>");
document.write("Quantity of item 2: " + quantity2 + "<br><br>");

document.write("Shipping Charges: " + shippingCharges + " PKR<br><br>");
document.write("<strong>Total Cost of your order is " + totalCost + " PKR</strong>");
