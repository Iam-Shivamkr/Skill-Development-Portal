// ===== Screens =====
const screenOne = document.querySelector(".screen-one");
const screenTwo = document.querySelector(".screen-two");
const screenThree = document.querySelector(".screen-three");
const screenFour = document.querySelector(".screen-four");

// ===== Messages =====
const skillError = document.querySelector("#error-message");
const difficultyError = document.querySelector("#difficulty-error");
const answerError = document.querySelector("#answer-error");

// ===== Quiz elements =====
const progress = document.querySelector("#progress");
const questionText = document.querySelector("#question-text");
const optionsBox = document.querySelector("#options");
const nextQuestion = document.querySelector("#next-question");

// ===== What we need to remember between clicks =====
let skill = "";
let level = "";
let current = 0; // index of the question on screen
let score = 0;

// Show one screen and hide the rest
function showScreen(screen) {
  screenOne.hidden = true;
  screenTwo.hidden = true;
  screenThree.hidden = true;
  screenFour.hidden = true;
  screen.hidden = false;
}

// Put the current question and its options on the page
function showQuestion() {
  const questions = quiz[skill][level];
  const question = questions[current];

  progress.textContent =
    "Question " + (current + 1) + " of " + questions.length;
  questionText.textContent = question.text;
  optionsBox.textContent = ""; // remove the previous options
  answerError.textContent = "";

  for (let i = 0; i < question.options.length; i++) {
    const label = document.createElement("label");
    const radio = document.createElement("input");

    radio.type = "radio";
    radio.name = "answer";
    radio.value = i;

    label.append(radio, question.options[i]);
    optionsBox.appendChild(label);
  }

  nextQuestion.textContent =
    current === questions.length - 1 ? "Finish" : "Next";
}

// Turn the score into a level
function getResultLevel(percentage) {
  if (percentage >= 80) {
    return "Advanced";
  }
  if (percentage >= 50) {
    return "Intermediate";
  }
  return "Beginner";
}

function showResults() {
  const total = quiz[skill][level].length;
  const percentage = Math.round((score / total) * 100);
  const resultLevel = getResultLevel(percentage);

  document.querySelector("#result-topic").textContent =
    skill.toUpperCase() + " (" + level + " quiz)";
  document.querySelector("#result-score").textContent =
    score + " / " + total + " (" + percentage + "%)";
  document.querySelector("#result-level").textContent =
    "Your level: " + resultLevel;

  saveResult(total, percentage, resultLevel);
  showScreen(screenFour);
}

// Save the latest result per skill so other modules can read it
function saveResult(total, percentage, resultLevel) {
  try {
    const results = JSON.parse(localStorage.getItem("assessmentResults")) || {};
    results[skill] = {
      quizDifficulty: level,
      score: score,
      total: total,
      percentage: percentage,
      level: resultLevel,
    };
    localStorage.setItem("assessmentResults", JSON.stringify(results));
  } catch (error) {
    console.log("Could not save the result", error);
  }
}

// ===== Button clicks =====
document.querySelector("#next-screen").addEventListener("click", function () {
  const picked = document.querySelector('input[name="choice"]:checked');
  skillError.textContent = "";

  if (picked === null) {
    skillError.textContent = "Please select a skill";
    return;
  }

  skill = picked.value;
  showScreen(screenTwo);
});

document
  .querySelector("#previous-screen")
  .addEventListener("click", function () {
    difficultyError.textContent = "";
    showScreen(screenOne);
  });

document.querySelector("#start-quiz").addEventListener("click", function () {
  const picked = document.querySelector('input[name="difficulty"]:checked');
  difficultyError.textContent = "";

  if (picked === null) {
    difficultyError.textContent = "Please select a difficulty level";
    return;
  }

  level = picked.value;
  current = 0;
  score = 0;
  showQuestion();
  showScreen(screenThree);
});

nextQuestion.addEventListener("click", function () {
  const picked = document.querySelector('input[name="answer"]:checked');

  if (picked === null) {
    answerError.textContent = "Please select an answer";
    return;
  }

  // radio values are text, so convert before comparing
  if (Number(picked.value) === quiz[skill][level][current].correct) {
    score++;
  }

  current++;

  if (current < quiz[skill][level].length) {
    showQuestion();
  } else {
    showResults();
  }
});

document.querySelector("#restart").addEventListener("click", function () {
  // clear the old selections
  const radios = document.querySelectorAll("input[type='radio']");
  for (let i = 0; i < radios.length; i++) {
    radios[i].checked = false;
  }
  showScreen(screenOne);
});
