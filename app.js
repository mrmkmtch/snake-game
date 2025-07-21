const board = document.querySelector('.game-board');
const gameOverMessage = document.getElementById('game-over-message');
const resetBtn = document.getElementById('reset-btn');
const scoreDisplay = document.getElementById('score');
const highScoreDisplay = document.getElementById('high-score');
const startMessage = document.getElementById('start-message');

let hasGameStarted = false;
let score = 0;
let highscore = localStorage.getItem('highscore') || 0;
highScoreDisplay.textContent = highscore;

for (let i = 0; i < 400; i++) {
  const cell = document.createElement('div');
  board.appendChild(cell);
}

const cells = document.querySelectorAll('.game-board div');
const snake = [180, 181, 182];
snake.forEach(index => cells[index].classList.add('snake'));

let direction = 1;
let gameIntervals;

function generateFood() {
  let foodIndex;
  do {
    foodIndex = Math.floor(Math.random() * 400);
  } while (snake.includes(foodIndex));
  cells[foodIndex].classList.add('food');
}
generateFood();

function movesnake() {
  const head = snake[snake.length - 1];
  const newHead = head + direction;

  const hitLeftWall = direction === -1 && head % 20 === 0;
  const hitRightWall = direction === 1 && head % 20 === 19;
  const hitTop = newHead < 0;
  const hitBottom = newHead >= 400;

  if (hitLeftWall || hitRightWall || hitTop || hitBottom || snake.includes(newHead)) {
    clearInterval(gameIntervals);
    gameOverMessage.textContent = "💥 Game over! You crashed!";
    gameOverMessage.style.display = "block";
    resetBtn.style.display = "inline-block";
    return;
  }

  // Remove old head
  cells[snake[snake.length - 1]].classList.remove('head');

  const isFood = cells[newHead].classList.contains("food");

  if (isFood) {
    cells[newHead].classList.remove("food");
    generateFood();
    score++;
    scoreDisplay.textContent = score;

    if (score > highscore) {
      highscore = score;
      highScoreDisplay.textContent = highscore;
      localStorage.setItem('highscore', highscore);
    }
  } else {
    const tail = snake.shift();
    cells[tail].classList.remove('snake');
  }

  snake.push(newHead);
  cells[newHead].classList.add('snake', 'head');

  if (snake.length >= 20) {
    clearInterval(gameIntervals);
    gameOverMessage.textContent = "🎉 YOU WIN!";
    gameOverMessage.style.display = "block";
    resetBtn.style.display = "inline-block";
  }
}

function changeDirection(e) {
  if (!hasGameStarted) {
    hasGameStarted = true;
    startMessage.style.display = "none";
    gameIntervals = setInterval(movesnake, 100);
  }

  if (e.key === "ArrowUp" && direction !== 20) {
    direction = -20;
  } else if (e.key === "ArrowDown" && direction !== -20) {
    direction = 20;
  } else if (e.key === "ArrowLeft" && direction !== 1) {
    direction = -1;
  } else if (e.key === "ArrowRight" && direction !== -1) {
    direction = 1;
  }
}

document.addEventListener('keydown', changeDirection);

function resetGame() {
  clearInterval(gameIntervals);
  hasGameStarted = false;
  startMessage.style.display = "block";

  cells.forEach(cell => {
    cell.classList.remove('snake', 'food', 'head');
  });

  snake.length = 0;
  snake.push(180, 181, 182);
  snake.forEach(index => cells[index].classList.add('snake'));

  direction = 1;
  score = 0;
  scoreDisplay.textContent = score;
  gameOverMessage.style.display = "none";
  resetBtn.style.display = "none";

  generateFood();
}

resetBtn.addEventListener('click', resetGame);
