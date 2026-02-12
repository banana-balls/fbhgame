const gameArea = document.getElementById("gameArea");
const player = document.getElementById("player");
const scoreText = document.getElementById("score");

let playerX = 180;
let score = 0;
let gameOver = false;

// Different enemy types
const enemyTypes = [
  { emoji: "😡", speed: [3, 5], points: 1 },
  { emoji: "🤬", speed: [4, 7], points: 2 },
  { emoji: "👿", speed: [6, 9], points: 3 }
];

// Move player with arrow keys
document.addEventListener("keydown", (e) => {
  if (gameOver) return;

  if (e.key === "ArrowLeft" && playerX > 0) {
    playerX -= 20;
  }
  if (e.key === "ArrowRight" && playerX < 360) {
    playerX += 20;
  }

  player.style.left = playerX + "px";
});

// Create falling emoji
function createEmoji() {
  if (gameOver) return;

  const type = enemyTypes[Math.floor(Math.random() * enemyTypes.length)];

  const emoji = document.createElement("div");
  emoji.classList.add("emoji");
  emoji.textContent = type.emoji;

  emoji.style.left = Math.random() * 360 + "px";
  gameArea.appendChild(emoji);

  let fallSpeed =
    type.speed[0] + Math.random() * (type.speed[1] - type.speed[0]);

  function fall() {
    if (gameOver) return;

    let top = emoji.offsetTop;
    emoji.style.top = top + fallSpeed + "px";

    // Collision detection
    if (
      top > 520 &&
      emoji.offsetLeft < playerX + 40 &&
      emoji.offsetLeft + 30 > playerX
    ) {
      endGame();
      return;
    }

    // Passed safely
    if (top > 600) {
      emoji.remove();
      score += type.points;
      scoreText.textContent = "Score: " + score;
      return;
    }

    requestAnimationFrame(fall);
  }

  requestAnimationFrame(fall);
}

// Spawn emojis repeatedly (gets faster over time)
let spawnRate = 800;

function startSpawner() {
  return setInterval(() => {
    createEmoji();

    if (spawnRate > 300) {
      spawnRate -= 10;
      clearInterval(spawner);
      spawner = startSpawner();
    }
  }, spawnRate);
}

let spawner = startSpawner();

function endGame() {
  gameOver = true;

  // Change player emoji
 player.src = "lei.jpg";
player.style.cursor = "pointer";

player.onclick = () => location.reload();


  alert("Game Over! Your score: " + score);
}

