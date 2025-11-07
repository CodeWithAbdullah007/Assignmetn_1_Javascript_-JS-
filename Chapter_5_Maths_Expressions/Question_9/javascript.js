var dollars = 10;
var riyals = 25;

var usdToPkr = 104.80;
var sarToPkr = 28;


var totalPkr = (dollars * usdToPkr) + (riyals * sarToPkr);

document.write("<h2>Currency in PKR</h2>");
document.write("Total currency in Pakistani Rupees: " + totalPkr + " PKR");
