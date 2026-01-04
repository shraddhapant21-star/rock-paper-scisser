// Scores
let playerScore = 0;
let computerScore = 0;

// DOM elements
const playerScoreEl = document.getElementById("player-score");
const computerScoreEl = document.getElementById("computer-score");
const resultMsg = document.getElementById("results-msg");
const winnerMsg = document.getElementById("winner-msg");
const resetBtn = document.getElementById("reset-game-btn");

// Buttons
const rockBtn = document.getElementById("rock-btn");
const paperBtn = document.getElementById("paper-btn");
const scissorsBtn = document.getElementById("scissors-btn");

// Options
const choices = ["Rock", "Paper", "Scissors"];

// Computer choice
function getComputerChoice() {
  const randomIndex = Math.floor(Math.random() * choices.length);
  return choices[randomIndex];
}

// Game logic
function playRound(playerChoice) {
  if (playerScore === 3 || computerScore === 3) return;

  const computerChoice = getComputerChoice();

  resultMsg.textContent = `You chose ${playerChoice}. Computer chose ${computerChoice}.`;

  if (playerChoice === computerChoice) {
    resultMsg.textContent += " It's a tie!";
    return;
  }

  if (
    (playerChoice === "Rock" && computerChoice === "Scissors") ||
    (playerChoice === "Scissors" && computerChoice === "Paper") ||
    (playerChoice === "Paper" && computerChoice === "Rock")
  ) {
    playerScore++;
    resultMsg.textContent += " You win this round!";
  } else {
    computerScore++;
    resultMsg.textContent += " Computer wins this round!";
  }

  playerScoreEl.textContent = playerScore;
  computerScoreEl.textContent = computerScore;

  checkWinner();
}

// Check winner
function checkWinner() {
  if (playerScore === 3) {
    winnerMsg.textContent = "🎉 You won the game!";
    endGame();
  } else if (computerScore === 3) {
    winnerMsg.textContent = "😞 Computer won the game!";
    endGame();
  }
}

// End game
function endGame() {
  resetBtn.style.display = "block";
}

// Reset game
function resetGame() {
  playerScore = 0;
  computerScore = 0;

  playerScoreEl.textContent = 0;
  computerScoreEl.textContent = 0;
  resultMsg.textContent = "";
  winnerMsg.textContent = "";
  resetBtn.style.display = "none";
}

// Event listeners
rockBtn.addEventListener("click", () => playRound("Rock"));
paperBtn.addEventListener("click", () => playRound("Paper"));
scissorsBtn.addEventListener("click", () => playRound("Scissors"));
resetBtn.addEventListener("click", resetGame);
