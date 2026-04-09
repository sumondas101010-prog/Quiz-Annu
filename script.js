const questions = [
  {
    question: "What ANNU loves to do?",
    answers: [
      { text: "Study", correct: false },
      { text: "Sleep", correct: true },
      { text: "Eating", correct: false },
      { text: "Hangout", correct: false },
    ],
  },
  {
    question: "whats ANNU best at it?",
    answers: [
      { text: "Sleep", correct: false },
      { text: "Eat", correct: false },
      { text: "Drawing", correct: true },
      { text: "Mistake", correct: false },
    ],
  },
  {
    question: "What ANNU loves to eat?",
    answers: [
      { text: "Momo", correct: false },
      { text: "Potol chingri", correct: true },
      { text: "Biriyani", correct: false },
      { text: "Fried Rice Chili Chicken", correct: false },
    ],
  },
  {
    question: "Who loves ANNU the most",
    answers: [
      { text: "Maa", correct: false },
      { text: "Didi", correct: false },
      { text: "Suman", correct: false },
      { text: "All of above", correct: true },
    ],
  },
  {
    question: "Is ANNU want to marry SUMAN????",
    answers: [
      { text: "NOO, Nah, Nakko, Never", correct: false },
      { text: "May be not", correct: false },
      { text: "Note sure", correct: false },
      { text: "YES, Haa, Akdom, Oviously, Dying for it ❤️", correct: true },
    ],
  },
];

// const questions = [
//   {
//     question: "What is the capital of India?",
//     answers: [
//       { text: "Mumbai", correct: false },
//       { text: "Delhi", correct: true },
//       { text: "Kolkata", correct: false },
//       { text: "Chennai", correct: false },
//     ],
//   },
//   {
//     question: "Which language is used for web development?",
//     answers: [
//       { text: "Python", correct: false },
//       { text: "Java", correct: false },
//       { text: "JavaScript", correct: true },
//       { text: "C++", correct: false },
//     ],
//   },
//   {
//     question: "2 + 2 = ?",
//     answers: [
//       { text: "3", correct: false },
//       { text: "4", correct: true },
//       { text: "5", correct: false },
//       { text: "6", correct: false },
//     ],
//   },
//   {
//     question: "Which planet is known as the Red Planet?",
//     answers: [
//       { text: "Earth", correct: false },
//       { text: "Mars", correct: true },
//       { text: "Jupiter", correct: false },
//       { text: "Venus", correct: false },
//     ],
//   },
//   {
//     question: "HTML stands for?",
//     answers: [
//       { text: "Hyper Trainer Marking Language", correct: false },
//       { text: "Hyper Text Markup Language", correct: true },
//       { text: "High Text Machine Language", correct: false },
//       { text: "None", correct: false },
//     ],
//   },
// ];

const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-btn");

let currentQuestionIndex = 0;
let score = 0;

function startQuiz() {
  currentQuestionIndex = 0;
  score = 0;
  nextButton.innerHTML = "next";
  showQuestion();
}

function showQuestion() {
  resetState();
  const currentQuestion = questions[currentQuestionIndex];
  const questionNumber = currentQuestionIndex + 1;
  questionElement.innerHTML = questionNumber + ". " + currentQuestion.question;

  currentQuestion.answers.forEach((answer) => {
    const button = document.createElement("button");
    button.innerHTML = answer.text;
    button.classList.add("btn");
    answerButtons.appendChild(button);
    if (answer.correct) {
      button.dataset.correct = answer.correct;
    }
    button.addEventListener("click", selectedAnswer);
  });
}

function resetState() {
  nextButton.style.display = "none";
  while (answerButtons.firstChild) {
    answerButtons.removeChild(answerButtons.firstChild);
  }
}

function selectedAnswer(e) {
  const selectedBtn = e.target;
  const iscorrect = selectedBtn.dataset.correct === "true";
  if (iscorrect) {
    selectedBtn.classList.add("correct");
    score++;
  } else {
    selectedBtn.classList.add("incorrect");
  }
  Array.from(answerButtons.children).forEach((button) => {
    if (button.dataset.correct === "true") {
      button.classList.add("correct");
    }
    button.disabled = true;
  });
  nextButton.style.display = "block";
}

function showScore() {
  resetState();
  questionElement.innerHTML = `You scored ${score} out of ${questions.length}!`;
  nextButton.innerHTML = "Play agian";
  nextButton.style.display = "block";
}

function handleNextButton() {
  currentQuestionIndex++;
  if (currentQuestionIndex < questions.length) {
    showQuestion();
  } else {
    showScore();
  }
}

nextButton.addEventListener("click", () => {
  if (currentQuestionIndex < questions.length) {
    handleNextButton();
  } else {
    startQuiz();
  }
});

startQuiz();
