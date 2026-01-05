let questions = [];
let currentIndex = 0;
let score = 0;

const questionText = document.getElementById("questionText");
const optionsEl = document.getElementById("options");
const scoreEl = document.getElementById("score");
const progressEl = document.getElementById("progress");
const resultEl = document.getElementById("result");

// FAOL QUIZ ID
const QUIZ_ID = "quiz-js-1";

// Quizga tegishli savollarni olish
fetch(`http://localhost:3000/questions?quizId=${QUIZ_ID}`)
  .then(res => res.json())
  .then(data => {
    questions = data;
    showQuestion();
  });

function showQuestion() {
  if (currentIndex >= questions.length) {
    resultEl.classList.remove("d-none");
    resultEl.innerText = `Test tugadi! Natija: ${score} / ${questions.length}`;
    questionText.innerText = "Test yakunlandi";
    optionsEl.innerHTML = "";
    return;
  }

  const q = questions[currentIndex];

  // UI yangilash
  questionText.innerText = q.question;
  scoreEl.innerText = score;
  progressEl.innerText = `${currentIndex + 1}/${questions.length}`;

  optionsEl.innerHTML = "";

  q.options.forEach((option, index) => {
    const btn = document.createElement("button");
    btn.className = "list-group-item list-group-item-action";
    btn.innerText = option;

    btn.onclick = () => {
      if (index === q.correctAnswer) {
        score += q.points; 
      }
      currentIndex++;
      showQuestion();
    };

    optionsEl.appendChild(btn);
  });
}
