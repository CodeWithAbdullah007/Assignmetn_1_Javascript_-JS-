var city = prompt("Enter your city name:");

var cityLower = city.toLowerCase();

if (cityLower === "karachi") {
    document.write("<h2>Welcome to the city of lights!</h2>");
} else {
    document.write("<h2>Welcome to " + city + "!</h2>");
}
