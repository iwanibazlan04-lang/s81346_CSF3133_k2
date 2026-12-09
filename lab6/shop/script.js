// Questions Array: stores the questions, possible options, and the correct answer
const questions = [
  { question: "What does HTML stand for?",
    options: ["Hyper Text Markup Language", "High Tech Modern Language", "Hyperlinks and Text Markup Language", "Home Tool Markup Language"],
    answer: "Hyper Text Markup Language" },
  { question: "Which CSS property changes the text colour?",
    options: ["font-style", "color", "text-align", "background"],
    answer: "color" },
  { question: "Which tag links an external JavaScript file?",
    options: ["<link>", "<style>", "<script>", "<js>"],
    answer: "<script>" },
  { question: "Which symbol is used for an ID selector in CSS?",
    options: [".", "#", "*", "&"],
    answer: "#" },
  { question: "Which method converts a string to an integer in JavaScript?",
    options: ["parseInt()", "toString()", "Math.round()", "String()"],
    answer: "parseInt()" }
];

const TIME_LIMIT = 15;
let currentIndex = 0;
let score = 0;
let timeLeft = TIME_LIMIT;
let timerId = null;
let answered = false;

const startScreen = document.getElementById("start-screen");
const quizSection = document.getElementById("quiz-section");
const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const feedbackEl = document.getElementById("feedback");
const timerEl = document.getElementById("timer");
const progressEl = document.getElementById("progress");
const scoreEl = document.getElementById("score");
const nextBtn = document.getElementById("next-btn");

// Randomly shuffles the questions (Fisher-Yates)
function shuffleQuestions() {
  for (let i = questions.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [questions[i], questions[j]] = [questions[j], questions[i]];
  }
}

// Sets a countdown timer for each question
function startTimer() {
  clearInterval(timerId);
  timeLeft = TIME_LIMIT;
  updateTimer();
  timerId = setInterval(() => {
    timeLeft--;
    updateTimer();
    if (timeLeft <= 0) {
      clearInterval(timerId);
      checkAnswer(null); // time ran out
    }
  }, 1000);
}

function updateTimer() {
  timerEl.textContent = "Time left: " + timeLeft + "s";
  timerEl.classList.toggle("low", timeLeft <= 5);
}

// Displays the current question and answer options
function displayQuestion() {
  answered = false;
  const q = questions[currentIndex];
  progressEl.textContent = "Question " + (currentIndex + 1) + " of " + questions.length;
  questionEl.textContent = q.question;
  feedbackEl.textContent = "";
  feedbackEl.className = "";
  nextBtn.classList.add("hidden");
  optionsEl.innerHTML = "";

  q.options.forEach(opt => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "option";
    btn.textContent = opt;
    btn.addEventListener("click", () => checkAnswer(opt));
    optionsEl.appendChild(btn);
  });
}

// Checks whether the selected answer is correct and updates the score
function checkAnswer(selected) {
  if (answered) return;
  answered = true;
  clearInterval(timerId);

  const correct = questions[currentIndex].answer;
  document.querySelectorAll(".option").forEach(btn => {
    btn.disabled = true;
    if (btn.textContent === correct) btn.classList.add("correct");
    else if (btn.textContent === selected) btn.classList.add("wrong");
  });

  if (selected === correct) {
    score++;
    feedbackEl.textContent = "Correct!";
    feedbackEl.className = "correct";
  } else if (selected === null) {
    feedbackEl.textContent = "Time's up! The answer is: " + correct;
    feedbackEl.className = "wrong";
  } else {
    feedbackEl.textContent = "Incorrect. The answer is: " + correct;
    feedbackEl.className = "wrong";
  }

  scoreEl.textContent = "Score: " + score;
  nextBtn.textContent = currentIndex === questions.length - 1 ? "Finish quiz" : "Next question";
  nextBtn.classList.remove("hidden");
}

// Moves to the next question, resetting the timer and updating the score
function nextQuestion() {
  currentIndex++;
  if (currentIndex < questions.length) {
    displayQuestion();
    startTimer();
  } else {
    endQuiz();
  }
}

function endQuiz() {
  clearInterval(timerId);
  progressEl.textContent = "Quiz finished";
  timerEl.textContent = "";
  questionEl.textContent = "You scored " + score + " out of " + questions.length + ".";
  optionsEl.innerHTML = "";
  feedbackEl.textContent = "";
  feedbackEl.className = "";
  scoreEl.textContent = "Final score: " + score + " / " + questions.length;
  nextBtn.textContent = "Play again";
  nextBtn.classList.remove("hidden");
  nextBtn.onclick = startQuiz;
}

// Starts the quiz: shuffles questions, shows the first one, starts the timer
function startQuiz() {
  currentIndex = 0;
  score = 0;
  scoreEl.textContent = "Score: 0";
  shuffleQuestions();
  startScreen.classList.add("hidden");
  quizSection.classList.remove("hidden");
  nextBtn.onclick = nextQuestion;
  displayQuestion();
  startTimer();
}

document.getElementById("start-btn").addEventListener("click", startQuiz);
