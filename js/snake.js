const canvas = document.getElementById('snakeCanvas');
const scoreElement = document.getElementById('score');
const startButton = document.getElementById('startGame');
const resetButton = document.getElementById('resetGame');

if (canvas) {
  const ctx = canvas.getContext('2d');
  const grid = 20;
  const tileCount = 18;
  let snake = [{ x: 9, y: 9 }];
  let velocity = { x: 0, y: 0 };
  let apple = { x: 5, y: 5 };
  let score = 0;
  let gameLoopId = null;
  let playing = false;

  function resetGameState() {
    snake = [{ x: 9, y: 9 }];
    velocity = { x: 0, y: 0 };
    apple = { x: Math.floor(Math.random() * tileCount), y: Math.floor(Math.random() * tileCount) };
    score = 0;
    updateScore();
    drawGame();
    playing = false;
  }

  function updateScore() {
    if (scoreElement) scoreElement.textContent = String(score);
  }

  function drawGame() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = '#0b1226';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.strokeStyle = 'rgba(255,255,255,0.08)';
    for (let i = 0; i <= tileCount; i += 1) {
      const pos = i * grid;
      ctx.beginPath();
      ctx.moveTo(pos, 0);
      ctx.lineTo(pos, canvas.height);
      ctx.moveTo(0, pos);
      ctx.lineTo(canvas.width, pos);
      ctx.stroke();
    }

    ctx.fillStyle = '#ff7af3';
    ctx.beginPath();
    ctx.arc(
      apple.x * grid + grid / 2,
      apple.y * grid + grid / 2,
      grid * 0.45,
      0,
      Math.PI * 2
    );
    ctx.fill();

    ctx.shadowColor = '#77e6ff';
    ctx.shadowBlur = 16;
    ctx.fillStyle = '#68d4ff';
    snake.forEach(segment => {
      ctx.fillRect(segment.x * grid + 2, segment.y * grid + 2, grid - 4, grid - 4);
    });
    ctx.shadowBlur = 0;
  }

  function advanceSnake() {
    const head = { x: snake[0].x + velocity.x, y: snake[0].y + velocity.y };

    if (head.x < 0) head.x = tileCount - 1;
    if (head.x >= tileCount) head.x = 0;
    if (head.y < 0) head.y = tileCount - 1;
    if (head.y >= tileCount) head.y = 0;

    if (snake.some(segment => segment.x === head.x && segment.y === head.y)) {
      endGame();
      return;
    }

    snake.unshift(head);

    if (head.x === apple.x && head.y === apple.y) {
      score += 1;
      updateScore();
      apple = {
        x: Math.floor(Math.random() * tileCount),
        y: Math.floor(Math.random() * tileCount),
      };
    } else {
      snake.pop();
    }
  }

  function gameTick() {
    if (!playing) return;
    advanceSnake();
    drawGame();
    gameLoopId = window.setTimeout(gameTick, 120);
  }

  function endGame() {
    playing = false;
    if (gameLoopId) {
      window.clearTimeout(gameLoopId);
      gameLoopId = null;
    }
  }

  function startGame() {
    if (!playing) {
      if (velocity.x === 0 && velocity.y === 0) {
        velocity = { x: 1, y: 0 };
      }
      playing = true;
      gameTick();
    }
  }

  function handleKeydown(event) {
    const key = event.key;
    if (!playing && ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'w', 'a', 's', 'd'].includes(key)) {
      startGame();
    }

    const next = { x: velocity.x, y: velocity.y };
    if (key === 'ArrowUp' || key === 'w') next.y = -1, next.x = 0;
    if (key === 'ArrowDown' || key === 's') next.y = 1, next.x = 0;
    if (key === 'ArrowLeft' || key === 'a') next.x = -1, next.y = 0;
    if (key === 'ArrowRight' || key === 'd') next.x = 1, next.y = 0;

    if (snake.length > 1 && next.x === -velocity.x && next.y === -velocity.y) {
      return;
    }

    velocity = next;
  }

  document.addEventListener('keydown', handleKeydown);

  if (startButton) startButton.addEventListener('click', startGame);
  if (resetButton) resetButton.addEventListener('click', () => {
    endGame();
    resetGameState();
  });

  resetGameState();
}
