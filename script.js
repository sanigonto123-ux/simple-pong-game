const canvas = document.getElementById('gameCanvas');
const context = canvas.getContext('2d');

canvas.width = 800;
canvas.height = 600;

const paddleWidth = 10;
const paddleHeight = 100;
const ballSize = 10;
const netWidth = 2;
const playArea = { width: canvas.width, height: canvas.height };

const leftPaddle = { x: 0, y: playArea.height / 2 - paddleHeight / 2 };
const rightPaddle = { x: playArea.width - paddleWidth, y: playArea.height / 2 - paddleHeight / 2 };
const ball = { x: playArea.width / 2, y: playArea.height / 2, vx: 5, vy: 5 };

function drawRect(x, y, width, height, color) {
    context.fillStyle = color;
    context.fillRect(x, y, width, height);
}

function drawNet() {
    for (let y = 0; y <= playArea.height; y += 25) {
        drawRect(playArea.width / 2 - netWidth / 2, y, netWidth, 10, "#fff");
    }
}

function clearCanvas() {
    context.fillStyle = "#000";
    context.fillRect(0, 0, playArea.width, playArea.height);
}

function updateBallPosition() {
    ball.x += ball.vx;
    ball.y += ball.vy;

    if (ball.y <= 0 || ball.y >= playArea.height - ballSize) {
        ball.vy *= -1;
    }

    if (
        ball.x <= leftPaddle.x + paddleWidth &&
        ball.y > leftPaddle.y &&
        ball.y < leftPaddle.y + paddleHeight
    ) {
        ball.vx *= -1;
    }

    if (
        ball.x >= rightPaddle.x - paddleWidth &&
        ball.y > rightPaddle.y &&
        ball.y < rightPaddle.y + paddleHeight
    ) {
        ball.vx *= -1;
    }
}

function drawPaddle(x, y) {
    drawRect(x, y, paddleWidth, paddleHeight, "#fff");
}

function drawBall() {
    drawRect(ball.x, ball.y, ballSize, ballSize, "#fff");
}

function gameLoop() {
    clearCanvas();
    drawNet();
    drawPaddle(leftPaddle.x, leftPaddle.y);
    drawPaddle(rightPaddle.x, rightPaddle.y);
    drawBall();
    updateBallPosition();

    requestAnimationFrame(gameLoop);
}

gameLoop();