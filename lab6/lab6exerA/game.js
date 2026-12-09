// ---------- Global variables ----------
var gameStarted = false;   // becomes true after a valid name is entered
var wins = 0;              // scoreboard counters
var losses = 0;
var draws = 0;
var results = [];          // stores "Win", "Lose" or "Draw" for every round
var round = 0;             // current round number

// ---------- startGame(): validate name and begin ----------
function startGame() {
  var name = document.getElementById("playerName").value.trim();

  // Stop if the name is empty
  if (name === "") {
    alert("Please enter your name.");
    return;
  }

  // Show welcome message
  document.getElementById("welcome").innerHTML = "Welcome, " + name + "!";

  // Show start date and time using Date()
  var startTime = new Date();
  document.getElementById("startTime").innerHTML = "Game started: " + startTime.toLocaleString();

  gameStarted = true;
}

// ---------- getComputerChoice(): random choice from array ----------
function getComputerChoice() {
  var choices = ["rock", "paper", "scissors"];
  return choices[Math.floor(Math.random() * 3)];
}

// ---------- playRound(): play one round ----------
function playRound(playerChoice) {
  // The game must be started first
  if (!gameStarted) {
    alert("Click Start Game first.");
    return;
  }

  var computerChoice = getComputerChoice();
  var outcome;

  // Decide the result: rock > scissors > paper > rock
  if (playerChoice === computerChoice) {
    outcome = "Draw";
  } else if (
    (playerChoice === "rock" && computerChoice === "scissors") ||
    (playerChoice === "scissors" && computerChoice === "paper") ||
    (playerChoice === "paper" && computerChoice === "rock")
  ) {
    outcome = "Win";
  } else {
    outcome = "Lose";
  }

  // Change the images
  document.getElementById("playerImg").src = playerChoice + ".png";
  document.getElementById("computerImg").src = computerChoice + ".png";

  // Show the result message and change its colour
  var resultEl = document.getElementById("result");
  resultEl.innerHTML = "You " + outcome + "! (" + playerChoice + " vs " + computerChoice + ")";
  if (outcome === "Win") {
    resultEl.style.color = "green";
    wins++;
  } else if (outcome === "Lose") {
    resultEl.style.color = "red";
    losses++;
  } else {
    resultEl.style.color = "grey";
    draws++;
  }

  // Update the scoreboard
  document.getElementById("wins").innerHTML = wins;
  document.getElementById("losses").innerHTML = losses;
  document.getElementById("draws").innerHTML = draws;

  // Store the result and add a row to the history table
  results.push(outcome);
  round++;
  document.getElementById("historyBody").innerHTML +=
    "<tr><td>" + round + "</td><td>" + playerChoice + "</td><td>" +
    computerChoice + "</td><td>" + outcome + "</td></tr>";
}

// ---------- showSummary(): count wins with a for loop ----------
function showSummary() {
  var total = results.length;
  var winCount = 0;

  for (var i = 0; i < total; i++) {
    if (results[i] === "Win") {
      winCount++;
    }
  }

  if (total === 0) {
    alert("No rounds played yet.");
    return;
  }

  var percent = Math.round((winCount / total) * 100);
  alert("You played " + total + " rounds and won " + percent + "%.");
}

// ---------- resetGame(): put everything back to the start ----------
function resetGame() {
  wins = 0;
  losses = 0;
  draws = 0;
  round = 0;
  results = [];

  document.getElementById("wins").innerHTML = 0;
  document.getElementById("losses").innerHTML = 0;
  document.getElementById("draws").innerHTML = 0;
  document.getElementById("historyBody").innerHTML = "";
  document.getElementById("result").innerHTML = "";
  document.getElementById("playerImg").src = "rock.png";
  document.getElementById("computerImg").src = "rock.png";
}
