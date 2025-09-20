let score = 0;
const scoreDisplay = document.getElementById("score");
const highScoreDisplay = document.getElementById("highScore");
const clickBtn = document.getElementById("clickBtn");
const restartBtn = document.getElementById("restart");

// استرجاع أفضل نتيجة محفوظة
let highScore = localStorage.getItem("highScore") || 0;
highScoreDisplay.textContent = `🏆 أفضل نتيجة: ${highScore}`;

// عند الضغط بالماوس (ضغطة واحدة فقط)
clickBtn.addEventListener("mousedown", function(event) {
  if (event.button === 0) { // الزر الأيسر للفأرة فقط
    score++;
    updateScore();
  }
});

// عند الضغط بالكيبورد (المسافة أو إنتر)
document.addEventListener("keydown", function(event) {
  if (event.code === "Space" || event.code === "Enter") {
    score++;
    updateScore();
  }
});

// تحديث السكور وأفضل نتيجة
function updateScore() {
  scoreDisplay.textContent = `🔥 نقاطك: ${score}`;

  if (score > highScore) {
    highScore = score;
    localStorage.setItem("highScore", highScore);
    highScoreDisplay.textContent = `🏆 أفضل نتيجة: ${highScore}`;
  }

  if (score > 0) {
    restartBtn.style.display = "inline-block";
  }
}

// إعادة التصفير
restartBtn.addEventListener("click", function() {
  score = 0;
  scoreDisplay.textContent = "🔥 نقاطك: 0";
  restartBtn.style.display = "none";
});
