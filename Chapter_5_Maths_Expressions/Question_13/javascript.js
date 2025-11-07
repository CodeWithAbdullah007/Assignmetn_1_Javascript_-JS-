// Store favorite snack
var favoriteSnack = "Chocolate";

// Store current age
var currentAge = parseInt(prompt("Enter your current age:"));

// Store maximum age
var maxAge = parseInt(prompt("Enter your estimated maximum age:"));

// Store estimated amount per day
var amountPerDay = parseInt(prompt("Enter estimated amount of " + favoriteSnack + " you eat per day:"));

// Calculate total needed for the rest of life
var totalNeeded = (maxAge - currentAge) * 365 * amountPerDay;

// Display result
document.write("<h2>Lifetime Supply Calculator</h2>");
document.write("You will need " + totalNeeded + " " + favoriteSnack + 
               " to last you until the ripe old age of " + maxAge + ".");
