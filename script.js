const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const scoreElement = document.getElementById('score');

const TILE_SIZE = 20;
const GRID_SIZE = canvas.width / TILE_SIZE;

let snake = [{ x: 10, y: 10 }];
let food = {};
let dx = 0;
let dy = 0;
let score = 0;
let isGameOver = false;
let gameInterval;

function createFood() {
    food = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE)
    };
}

function draw() {
    // Bersihkan canvas
    ctx.fillStyle = '#222';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Gambar makanan
    ctx.fillStyle = 'red';
    ctx.fillRect(food.x * TILE_SIZE, food.y * TILE_SIZE, TILE_SIZE, TILE_SIZE);

    // Gambar ular
    ctx.fillStyle = 'lime';
    snake.forEach(segment => {
        ctx.fillRect(segment.x * TILE_SIZE, segment.y * TILE_SIZE, TILE_SIZE, TILE_SIZE);
    });
}

function update() {
    if (isGameOver) return;

    // Buat kepala baru
    const head = { x: snake[0].x + dx, y: snake[0].y + dy };

    // Periksa tabrakan dengan dinding
    if (head.x < 0 || head.x >= GRID_SIZE || head.y < 0 || head.y >= GRID_SIZE) {
        gameOver();
        return;
    }

    // Periksa tabrakan dengan diri sendiri
    for (let i = 1; i < snake.length; i++) {
        if (head.x === snake[i].x && head.y === snake[i].y) {
            gameOver();
            return;
        }
    }

    snake.unshift(head);

    // Periksa jika ular makan makanan
    if (head.x === food.x && head.y === food.y) {
        score++;
        scoreElement.textContent = `Skor: ${score}`;
        createFood();
    } else {
        snake.pop(); // Hapus ekor jika tidak makan
    }

    draw();
}

function gameOver() {
    isGameOver = true;
    clearInterval(gameInterval);
    alert(`Game Over! Skor Anda: ${score}`);
}

function handleKeyPress(e) {
    const key = e.key;
    if (key === 'ArrowUp' && dy === 0) {
        dx = 0;
        dy = -1;
    } else if (key === 'ArrowDown' && dy === 0) {
        dx = 0;
        dy = 1;
    } else if (key === 'ArrowLeft' && dx === 0) {
        dx = -1;
        dy = 0;
    } else if (key === 'ArrowRight' && dx === 0) {
        dx = 1;
        dy = 0;
    }
}

function startGame() {
    // Reset game state
    snake = [{ x: 10, y: 10 }];
    dx = 0;
    dy = 0;
    score = 0;
    isGameOver = false;
    scoreElement.textContent = `Skor: 0`;

    if (gameInterval) clearInterval(gameInterval);
    createFood();
    draw();
    gameInterval = setInterval(update, 100);
}

document.addEventListener('keydown', handleKeyPress);
startGame();