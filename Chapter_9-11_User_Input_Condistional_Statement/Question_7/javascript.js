var secretNumber = 7;
var userGuess = parseInt(prompt("Guess the secret number (1 to 10):"));

if (userGuess === secretNumber) {
    document.write("Bingo! Correct answer");
} else if (userGuess + 1 === secretNumber || userGuess - 1 === secretNumber) {
    document.write("Close enough to the correct answer");
} else {
    document.write("Sorry! Try again");
}
