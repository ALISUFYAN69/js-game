// // Step 1: Welcome message
alert("Welcome to the Guessing Game!");

// Step 2: Secret number (1 to 100)
var secretNumber = Math.floor(Math.random() * 100) + 1;

// Step 3: Get user's guessed number
var userGuess = parseInt(prompt("Guess a number between 1 and 100"));

// Step 4: Conditions
if (userGuess === secretNumber) {
    alert(" Congratulations! You guessed the right number!");
} 
else if (userGuess >= 1 && userGuess <= 100) {
    alert(" Better luck next time! The number was " + secretNumber);
} 
else {
    alert(" Invalid input! Please enter a number between 1 and 100.");
}