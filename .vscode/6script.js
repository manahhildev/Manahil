const player = document.getElementById('player');
const enemy = document.getElementById('enemy');
const scoreText = document.getElementById('score');
const startBtn = document.getElementById('startBtn');

let playerLeft = 125;
let score = 0;
let gameRunning = false;
let enemySpeed = 5;

function movePlayer(e) {
  if (!gameRunning) return;

  if (e.key === 'ArrowLeft' || e.key === 'a') {
    playerLeft -= 25;
    if (playerLeft < 0) playerLeft = 0;
  } else if (e.key === 'ArrowRight' || e.key === 'd') {
    playerLeft += 25;
    if (playerLeft > 250) playerLeft = 250;
  }

  player.style.left = `${playerLeft}px`;
}

function checkCollision() {
  const playerRect = player.getBoundingClientRect();
  const enemyRect = enemy.getBoundingClientRect();

  return !(
    playerRect.top > enemyRect.bottom ||
    playerRect.bottom < enemyRect.top ||
    playerRect.right < enemyRect.left ||
    playerRect.left > enemyRect.right
  );
}

function resetEnemy() {
  enemy.style.top = '-100px';
  const left = Math.floor(Math.random() * 6) * 50; // 0 to 250
  enemy.style.left = `${left}px`;
}

function gameLoop() {
  if (!gameRunning) return;

  let top = parseInt(enemy.style.top);
  top += enemySpeed;
  enemy.style.top = `${top}px`;

  if (top > 500) {
    score++;
    scoreText.textContent = `Score: ${score}`;
    resetEnemy();
    if (score % 5 === 0) enemySpeed += 1; // Increase speed every 5 points
  }

  if (checkCollision()) {
    alert('💥 Game Over! Your score: ' + score);
    gameRunning = false;
    startBtn.disabled = false;
    return;
  }

  requestAnimationFrame(gameLoop);
}

function startGame() {
  score = 0;
  enemySpeed = 5;
  scoreText.textContent = `Score: ${score}`;
  playerLeft = 125;
  player.style.left = `${playerLeft}px`;
  resetEnemy();
  gameRunning = true;
  startBtn.disabled = true;
  requestAnimationFrame(gameLoop);
}

document.addEventListener('keydown', movePlayer);
startBtn.addEventListener('click', startGame);
