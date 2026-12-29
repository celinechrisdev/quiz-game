const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");
const startBtn = document.getElementById("start-btn");
const questionText = document.getElementById("question-text");
const currentQuestionSpan = document.getElementById("current-question");
const answersContainer = document.getElementById("answers-container");
const totalQuestionsSpan = document.getElementById("total-questions");
const scoreSpan = document.getElementById("score");
const finalScoreSpan = document.getElementById("final-score");
const maxScoreSpan = document.getElementById("max-score");
const resultMessage = document.getElementById("result-message");
const restartBtn = document.getElementById("restart-btn");
const progressBar = document.getElementById("progress");

const quizQuestions = [
  {
    question: "What is the capital of France?",
    answer: [
      { text: "London", correct: false },
      { text: "Berlin", correct: false },
      { text: "Paris", correct: true },
      { text: "Madrid", correct: false },
    ],
  },
  {
    question: "Which of these foods is a junk food?",
    answer: [
      { text: "Hot Dog 🌭", correct: true },
      { text: "Salad 🥗", correct: false },
      { text: "Juice 🧃", correct: false },
      { text: "Milk 🥛", correct: false },
    ],
  },
  {
    question: "What is the blue colour mean in the baby gender reveal?",
    answer: [
      { text: "The babies are twins", correct: false },
      { text: "Baby Girl", correct: false },
      { text: "Baby Boy", correct: true },
      { text: "Has no meaning", correct: false },
    ],
  },
  {
    question: "Which planet is known as 'The Red Planet'?",
    answer: [
      { text: "Venus", correct: false },
      { text: "Mars", correct: true },
      { text: "Earth", correct: false },
      { text: "Jupiter", correct: false },
    ],
  },
  {
    question: "Are you looking for someone to work with as a web developer?",
    answer: [
      { text: "Yes, then please hire me :)", correct: true },
      { text: "Maybe, sure take your time to hire me soon", correct: true },
      {
        text: "No, ok maybe you will change your mind after playing this quiz game.",
        correct: true,
      },
      {
        text: "I don't know. What do you mean you don't know, don't you just enjoy my quiz game right now? just hire me already!",
        correct: true,
      },
    ],
  },
];

// QUIZ STATE VARS
let currentQuestionIndex = 0;
let score = 0;
let answerDisabled = false;

totalQuestionsSpan.textContent = quizQuestions.length;
maxScoreSpan.textContent = quizQuestions.length;

startBtn.addEventListener("click", startQuiz);

function startQuiz() {
  currentQuestionIndex = 0;
  score = 0;
  scoreSpan.textContent = score;

  startScreen.classList.remove("active");
  resultScreen.classList.remove("active");
  quizScreen.classList.add("active");

  showQuestion();
}

function showQuestion() {
  answerDisabled = false;

  const currentQuestion = quizQuestions[currentQuestionIndex];

  currentQuestionSpan.textContent = currentQuestionIndex + 1;

  const progressPercent = (currentQuestionIndex / quizQuestions.length) * 100;
  progressBar.style.width = progressPercent + "%";

  questionText.textContent = currentQuestion.question;

  answersContainer.innerHTML = "";

  currentQuestion.answer.forEach((answer) => {
    const button = document.createElement("button");
    button.textContent = answer.text;
    button.classList.add("answer-btn");

    button.dataset.correct = answer.correct;

    button.addEventListener("click", selectAnswer);

    answersContainer.appendChild(button);
  });
}

function selectAnswer(e) {
  if (answerDisabled) return;

  answerDisabled = true;

  const selectedButton = e.target;
  const isCorrect = selectedButton.dataset.correct === "true";

  Array.from(answersContainer.children).forEach((button) => {
    if (button.dataset.correct === "true") {
      button.classList.add("correct");
    } else if (button === selectedButton) {
      button.classList.add("incorrect");
    }
  });

  if (isCorrect) {
    score++;
    scoreSpan.textContent = score;
  }

  setTimeout(() => {
    currentQuestionIndex++;

    if (currentQuestionIndex < quizQuestions.length) {
      showQuestion();
    } else {
      showResults();
    }
  }, 1000);
}

function showResults() {
  quizScreen.classList.remove("active");
  resultScreen.classList.add("active");

  finalScoreSpan.textContent = score;

  const percentage = (score / quizQuestions.length) * 100;

  if (percentage === 100) {
    resultMessage.textContent = "Perfect! You're a genius!";
  } else if (percentage >= 80) {
    resultMessage.textContent = "Great job! You know your stuff!";
  } else if (percentage >= 60) {
    resultMessage.textContent = "Good effort! Keep practice!";
  } else if (percentage >= 40) {
    resultMessage.textContent = "Not bad! Try again to improve";
  } else {
    resultMessage.textContent = "Keep studying! You'll get better!";
  }
}

restartBtn.addEventListener("click", restartQuiz);

function restartQuiz() {
  resultScreen.classList.remove("active");

  startQuiz();
}
