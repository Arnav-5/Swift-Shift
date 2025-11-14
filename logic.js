const gameArea = document.getElementById("gameArea");
const player = document.getElementById("player");
const gameOverText = document.getElementById("gameOver");
const rightBtn = document.getElementById("right");
const leftBtn = document.getElementById("left");
const restartBtn = document.getElementById("restart"); // Added restart button
const scoredisplay = document.querySelector(".score");

let gameRunning = false;
let playerX = 130;
const playerSpeed = 7;
let blocks = [];
let blockSpeed = 3;
let score = 0;
let moveRight = false;
let moveLeft = false;
let spawnInterval;

function startGame() {
    gameRunning = true;
    score = 0;
    blockSpeed = 3;
    playerX = 130;
    blocks.forEach(b => b.remove());
    blocks = [];
    gameOverText.classList.add("hidden");
    scoredisplay.textContent = "Score: 0";
    player.style.left = playerX + "px";
    requestAnimationFrame(updateGame);
    spawnInterval = setInterval(spawnBlock, 440);
}

function spawnBlock() {
    if (!gameRunning) return;
    const block = document.createElement("div");
    block.classList.add("block");
    block.style.left = Math.floor(Math.random() * (gameArea.clientWidth - 50)) + "px";
    block.style.top = "0px";
    block.y = 0;
    gameArea.appendChild(block);
    blocks.push(block);
}

function updateGame() {
    if (!gameRunning) return;
    if (moveRight) playerX += playerSpeed;
    if (moveLeft) playerX -= playerSpeed;
    if (playerX < 0) playerX = 0;
    if (playerX > gameArea.clientWidth - player.offsetWidth) {
        playerX = gameArea.clientWidth - player.offsetWidth;
    }
    player.style.left = playerX + "px";

    for (let i = 0; i < blocks.length; i++) {
        let block = blocks[i];
        block.y += blockSpeed;
        block.style.top = block.y + "px";
        if (checkCollision(player, block)) {
            endGame();
            return;
        }
        if (block.y > gameArea.clientHeight) {
            block.remove();
            blocks.splice(i, 1);
            i--;
        }
    }
    score++;
    if (score % 300 === 0) blockSpeed += 1;

    scoredisplay.textContent = "Score: " + score;

    requestAnimationFrame(updateGame);
}

function checkCollision(a, b) {
    const aRect = a.getBoundingClientRect();
    const bRect = b.getBoundingClientRect();
    return !(
        aRect.top > bRect.bottom ||
        aRect.bottom < bRect.top ||
        aRect.left > bRect.right ||
        aRect.right < bRect.left
    );
}

function endGame() {
    gameRunning = false;
    clearInterval(spawnInterval);
    blocks.forEach(b => b.remove());
    blocks = [];
    gameOverText.classList.remove("hidden");
}

// PC/Mouse controls
rightBtn.addEventListener("mousedown", () => moveRight = true);
rightBtn.addEventListener("mouseup", () => moveRight = false);
rightBtn.addEventListener("mouseleave", () => moveRight = false);

leftBtn.addEventListener("mousedown", () => moveLeft = true);
leftBtn.addEventListener("mouseup", () => moveLeft = false);
leftBtn.addEventListener("mouseleave", () => moveLeft = false);

// Mobile/Touch controls
rightBtn.addEventListener("touchstart", (e) => { moveRight = true; e.preventDefault(); });
rightBtn.addEventListener("touchend", (e) => { moveRight = false; e.preventDefault(); });

leftBtn.addEventListener("touchstart", (e) => { moveLeft = true; e.preventDefault(); });
leftBtn.addEventListener("touchend", (e) => { moveLeft = false; e.preventDefault(); });

// Restart button
restartBtn.addEventListener("click", startGame);

// Start game automatically
startGame();
