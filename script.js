// grabbing everything I need from the page
const guessinput = document.getElementById("guess-input");
const gamePage = document.getElementById("game-page");
const victoryPage = document.getElementById("victory-page");
const guessButton = document.getElementById("guess-btn");
const feedback = document.getElementById("feedback");
const finalAttempts = document.getElementById("final-attempts");
const restartButton = document.getElementById("restart-btn");
const secretNumberDisplay = document.getElementById("secret-number");
const attemptsDisplay = document.getElementById("attempts");
const defeatPage = document.getElementById("defeat-page");
const retryButton = document.getElementById("retry-btn");
const defeatNumber = document.getElementById("defeat-number");
const maxAttempts = 8; // 7 is the minimum to always win, so 8 leaves a little room

const winSound = document.getElementById("win");
const clickSound = document.getElementById("click");
const defeatSound = document.getElementById("defeat")
const bgMusic = document.getElementById("music");
bgMusic.loop = true;

let attempts = 0;
let secretNumber;
selectTheNumber();

// picks a random number from 1 to 100, but 67 gets a little boost :)
function selectTheNumber() {
    
    if(Math.random() < 0.1) {
        secretNumber = 67;
    } else {
    secretNumber = Math.floor(Math.random()*100) + 1;
    }
    console.log(secretNumber);
}

// browsers block music until the user does something, so it starts on focus
function playMusic() {
        bgMusic.play().catch(error => console.log("music error:", error));
    }

    guessinput.addEventListener("focus", playMusic, { once: true });

// plays a sound from the start every time
function playSound(sound) {
    sound.currentTime = 0;
    sound.play().catch(() => {});
}


function checkGuess() {
    const guess = Number(guessinput.value);

    // empty, out of range or decimal means stop here
    if (
        guessinput.value.trim()  === "" || 
        guess < 1 ||
        guess > 100 ||
        !Number.isInteger(guess)
    ) {
        alert("Enter a number between 1 and 100!!");
        return;
    }

    attempts++;
    attemptsDisplay.textContent = "Attempts: " + attempts + " / " + maxAttempts;

    // checking the win first so guessing on the last try still counts
    if (guess === secretNumber) {
        showVictory();
        return;
    }

    if (attempts >= maxAttempts) {
        showDefeat();
        return;
    }

    // how far off the guess is
    const difference = Math.abs(guess - secretNumber);
    const direction = guess < secretNumber ? "higher" : "lower";

     // the closer the guess, the hotter the message
    if (difference <= 3) {
        showFeedback("So close, I can feel it. Just a hair " + direction, "hot");
    } else if (difference <= 10) {

        showFeedback("Close! Nudge it " + direction, "close");
    } else if (difference <= 25){

        showFeedback("Warmer. Try " + direction,"warm");
    } else {

        showFeedback("Nope, way off. Go much " + direction,"cold");
    }
}

guessButton.addEventListener("click", checkGuess);
// click sound on every press
guessButton.addEventListener("click", () => playSound(clickSound));


// shows the message and restarts the animation every time
function showFeedback(message, type) {
    feedback.textContent = message;
    feedback.className = "";
    void feedback.offsetWidth; // the offsetWidth line is a trick so the animation plays again on every guess
    feedback.className = type;
}

function showVictory() {

    bgMusic.pause()

    playSound(winSound);

    secretNumberDisplay.textContent = secretNumber;

    finalAttempts.textContent = "Found in " + attempts + " attempts!";

    // swap the game screen for the victory one
    gamePage.classList.add("hidden");
    victoryPage.classList.remove("hidden");
}

restartButton.addEventListener("click", playAgain);

function showDefeat() {

    // stop the music, the defeat sound goes next
    bgMusic.pause()

    playSound(defeatSound);
    
    gamePage.classList.add("hidden");

    defeatPage.classList.remove("hidden");

    defeatNumber.textContent = secretNumber;

}

retryButton.addEventListener("click", playAgain);

// resets everything so the game starts fresh
function playAgain() {
    playMusic();
    selectTheNumber();
    attempts = 0;

    defeatPage.classList.add("hidden");
    guessinput.value = "";
    attemptsDisplay.textContent = "Attempts: 0 / " + maxAttempts;
    feedback.className = "";

    gamePage.classList.remove("hidden");
    victoryPage.classList.add("hidden");
}