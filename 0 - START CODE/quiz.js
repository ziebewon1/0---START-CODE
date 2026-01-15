// DOMS ELEMENTS  ---------------------------------------------------------
const dom_quiz = document.querySelector("#quiz");
const dom_question = document.querySelector("#question");
const dom_choiceA = document.querySelector("#A");
const dom_choiceB = document.querySelector("#B");
const dom_choiceC = document.querySelector("#C");
const dom_choiceD = document.querySelector("#D");
const dom_score = document.querySelector("#score");
const dom_start = document.querySelector("#start");

dom_start.addEventListener("click", onStart);

// DATA  ---------------------------------------------------------
let questions = [
  {
    title: "What does HTML stand for?",
    choiceA: "Hi Thierry More Laught",
    choiceB: "How To move Left",
    choiceC: "Ho Theary Missed the Laundry !",
    choiceD: "Hypertext Markup Language",
    correct: "D",
  },
  {
    title: "What does CSS stand for?",
    choiceA: "Cisco and Super Start",
    choiceB: "Ci So Sa",
    choiceC: "Cascading Style Sheets ",
    choiceD: "I don't know !",
    correct: "C",
  },
  {
    title: "What does JS stand for?",
    choiceA: "Junior stars",
    choiceB: "Justing Star",
    choiceC: "Javascript",
    choiceD: "RonanScript",
    correct: "C",
  },
];
let runningQuestionIndex = 0;
let score = 0;

// FUNCTIONS ---------------------------------------------------------

// Hide a given element
function hide(element) {
  // TODO
  if (element) {
    element.style.display = "none";
  }
}

function show(element) {
  // TODO
  if (element) {
    element.style.display = "block";
  }
}

function onStart() {
  // Render the current question
  // Display the quiz view,
  hide(dom_start);
  show(dom_quiz);
  
  hide(dom_score);
  renderQuestion();
}

function renderQuestion() {
  // Render the current question on the quiz view
  let question = questions[runningQuestionIndex];
  dom_question.innerHTML = "<p>" + question.title + "</p>";
  dom_choiceA.innerHTML = question.choiceA;
  dom_choiceB.innerHTML = question.choiceB;
  dom_choiceC.innerHTML = question.choiceC;
  dom_choiceD.innerHTML = question.choiceD;

}

function onPlayerSubmit(answer) {
  // Update the score, display the next question or the score view
  if (answer == questions[runningQuestionIndex].correct) {
    score++;
  }
 
  if (runningQuestionIndex < questions.length-1) { 
    runningQuestionIndex++; 
    renderQuestion(); 
  } else {
   renderScore();
  }
}

function renderScore() {
  // Use scoreContainer for displaying the score
  hide(dom_quiz);
  show(dom_score);

  const scorePercent = Math.round((score / questions.length) * 100);

  dom_score.innerHTML = `
    <h2>Quiz Finished!</h2>
    <p>Score: ${scorePercent}%</p>
    <p>${score} correct out of ${questions.length}</p>`;
}

// FUNCTIONS ---------------------------------------------------------
show(dom_start);
hide(dom_quiz);
hide(dom_score);
