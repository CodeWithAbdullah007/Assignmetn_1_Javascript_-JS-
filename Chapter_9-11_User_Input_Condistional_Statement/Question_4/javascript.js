var fuel = parseFloat(prompt("Enter remaining fuel in your car (in litres):"));

if (fuel < 0.25) {
    document.write("Please refill the fuel in your car");
} else {
    document.write("Fuel level is sufficient");
}
