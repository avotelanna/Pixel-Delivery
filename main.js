import { Player } from "./Player.js";
import { keys } from "./input.js";
import { checkPlatformCollisions } from "./collision.js";

const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const player = new Player();

const platforms = [
    { x: 0, y: 420, width: 300, height: 80 },
    { x: 420, y: 420, width: 480, height: 80 },
    { x: 170, y: 340, width: 150, height: 18 },
    { x: 380, y: 280, width: 150, height: 18 },
    { x: 590, y: 340, width: 130, height: 18 },
    { x: 740, y: 260, width: 130, height: 18 }
];

// Собираемые предметы
const originalItems = [
    { x: 220, y: 305, collected: false },
    { x: 430, y: 245, collected: false },
    { x: 780, y: 225, collected: false }
];

let items = originalItems.map(item => ({ ...item }));

// Опасная зона
const danger = {
    x: 340,
    y: 405,
    width: 90,
    height: 15
};

// Финиш
const finish = {
    x: 820,
    y: 180,
    width: 55,
    height: 80
};

let score = 0;
let gameState = "ready";
let lastTime = 0;

// Фон

function drawBackground() {
    // Небо
    ctx.fillStyle = "#9ac6bd";
    ctx.fillRect(0, 0, 900, 500);

    // Солнце
    ctx.fillStyle = "#f5d77b";
    ctx.fillRect(750, 55, 65, 65);
    ctx.fillStyle = "#ffe9a3";
    ctx.fillRect(765, 40, 35, 15);
    ctx.fillRect(765, 120, 35, 15);
    ctx.fillRect(735, 70, 15, 35);
    ctx.fillRect(815, 70, 15, 35);

    // Облака
    ctx.fillStyle = "#eaf1d5";
    ctx.fillRect(100, 70, 70, 20);
    ctx.fillRect(120, 50, 40, 20);
    ctx.fillRect(500, 100, 100, 20);
    ctx.fillRect(530, 80, 40, 20);

    // Дальние холмы
    ctx.fillStyle = "#82a98a";
    ctx.fillRect(0, 300, 180, 100);
    ctx.fillRect(100, 270, 180, 130);
    ctx.fillRect(300, 310, 200, 90);
    ctx.fillRect(500, 280, 200, 120);
    ctx.fillRect(680, 300, 220, 100);

    // Деревья на заднем плане
    ctx.fillStyle = "#476e4e";

    // Первое дерево
    ctx.fillRect(65, 235, 12, 165);
    ctx.fillRect(35, 220, 70, 35);
    ctx.fillRect(45, 195, 50, 25);

    // Второе дерево
    ctx.fillRect(650, 245, 12, 155);
    ctx.fillRect(620, 220, 70, 35);
    ctx.fillRect(630, 195, 50, 25);

    // Кусты
    ctx.fillStyle = "#5e8c61";
    ctx.fillRect(220, 350, 45, 25);
    ctx.fillRect(250, 335, 35, 40);
    ctx.fillRect(700, 350, 50, 25);
    ctx.fillRect(735, 335, 35, 40);
}


// Земля и платформы
function drawPlatforms() {
    for (const platform of platforms) {
        ctx.fillStyle = "#476e4e";
        ctx.fillRect(
            platform.x,
            platform.y,
            platform.width,
            platform.height
        );

        ctx.fillStyle = "#a5bc75";
        ctx.fillRect(platform.x, platform.y, platform.width, 8);
    }
}

// Опасная зона
function drawDanger() {
    ctx.fillStyle = "#a54e35";
    ctx.fillRect(danger.x, danger.y, danger.width, danger.height);

    ctx.fillStyle = "#f0c66d";

    for (let i = 0; i < 5; i++) {
        ctx.fillRect(danger.x + i * 20, danger.y, 8, 8);
    }
}

// Рисуем предметы
function drawItems() {
    for (const item of items) {
        if (item.collected) continue;

        // Почтовая марка
        ctx.fillStyle = "#f5d77b";
        ctx.fillRect(item.x, item.y, 22, 22);

        ctx.fillStyle = "#a54e35";
        ctx.fillRect(item.x + 5, item.y + 5, 12, 12);

        ctx.fillStyle = "#ffffff";
        ctx.fillRect(item.x + 9, item.y + 8, 4, 6);
    }
}

// Финиш
function drawFinish() {
    ctx.fillStyle = "#62412e";
    ctx.fillRect(finish.x, finish.y, 10, finish.height);

    ctx.fillStyle = "#d9a84e";
    ctx.fillRect(finish.x + 10, finish.y, 45, 30);

    ctx.fillStyle = "#f5d77b";
    ctx.fillRect(finish.x + 18, finish.y + 8, 20, 14);
}

// Проверка пересечения объектов
function isColliding(a, b) {
    return (
        a.x < b.x + b.width &&
        a.x + a.width > b.x &&
        a.y < b.y + b.height &&
        a.y + a.height > b.y
    );
}

// Проверка предметов
let particles = [];

function checkItems() {
    for (const item of items) {
        if (item.collected) continue;

        const itemBox = {
            x: item.x,
            y: item.y,
            width: 22,
            height: 22
        };

        if (isColliding(player, itemBox)) {
            item.collected = true;
            score++;
            saveRecord();
            for (let i = 0; i < 8; i++) {
    particles.push({
        x: item.x + 11,
        y: item.y + 11,
        vx: (Math.random() - 0.5) * 180,
        vy: (Math.random() - 0.5) * 180,
        life: 0.5
    });
}
        }
    }
}

function updateParticles(dt) {
    for (const particle of particles) {
        particle.x += particle.vx * dt;
        particle.y += particle.vy * dt;
        particle.life -= dt;
    }

    particles = particles.filter(particle => particle.life > 0);
}

function drawParticles() {
    for (const particle of particles) {
        ctx.globalAlpha = Math.max(0, particle.life / 0.5);
        ctx.fillStyle = "#f5d77b";
        ctx.fillRect(particle.x, particle.y, 6, 6);
    }

    ctx.globalAlpha = 1;
}

// Интерфейс
function updateInfo() {
    document.querySelector(".game-info").innerHTML =
        `<span>📦 Марки: ${score} / 3</span>
         <span>⭐ Рекорд: ${getBestScore()}</span>`;
}

// Проверка рекорда
function getBestScore() {
    try {
        return Number(localStorage.getItem("deliveryRecord")) || 0;
    } catch {
        return 0;
    }
}

// Обновление рекорда
function saveRecord() {
    try {
        const best = getBestScore();

        if (score > best) {
            localStorage.setItem("deliveryRecord", score);
        }
    } catch (error) {
        console.warn("Не удалось сохранить рекорд", error);
    }
}

// Результат игры

function drawMessage(message, color) {
    // Затемнение игрового поля
    ctx.fillStyle = "rgba(20, 40, 35, 0.75)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Панель сообщения
    ctx.fillStyle = "#263f35";
    ctx.fillRect(150, 165, 600, 170);

    // Декоративная рамка
    ctx.strokeStyle = "#d9a84e";
    ctx.lineWidth = 5;
    ctx.strokeRect(150, 165, 600, 170);

    // Заголовок
    ctx.fillStyle = color;
    ctx.font = "bold 30px Arial";
    ctx.textAlign = "center";
    ctx.fillText(message, 450, 230);

    // Дополнительный текст
    ctx.fillStyle = "#eaf1d5";
    ctx.font = "20px Arial";

    if (gameState === "won") {
        ctx.fillText("Все марки собраны! Посылка доставлена!", 450, 275);
    } else if (gameState === "lost") {
        ctx.fillText("Попробуй ещё раз!", 450, 275);
    } else if (gameState === "paused") {
        ctx.fillText("Нажми «Продолжить», чтобы вернуться", 450, 275);
    } else {
        ctx.fillText("Нажми кнопку «Старт», чтобы начать", 450, 275);
    }

    ctx.textAlign = "left";
}


// Обновление игры
function update(dt) {
    if (gameState !== "playing") return;

    player.update(dt, keys, canvas);

    checkPlatformCollisions(player, platforms);

    
    // Сбор предметов
    checkItems();
updateParticles(dt);
    // Падение за пределы уровня
    if (player.y > canvas.height) {
        gameState = "lost";
        saveRecord();
    }

    // Столкновение с опасностью
    if (isColliding(player, danger)) {
        gameState = "lost";
        saveRecord();
    }

    // Победа
    if (isColliding(player, finish) && score === 3) {
        gameState = "won";
        saveRecord();
    }

    updateInfo();
}

// Отрисовка
function render() {
    drawBackground();
    drawPlatforms();
    drawDanger();
    drawItems();
    drawParticles();
    drawFinish();
    player.draw(ctx);

    if (gameState === "won") {
        drawMessage("ДОСТАВКА ВЫПОЛНЕНА!", "#f5d77b");
    }

    if (gameState === "lost") {
        drawMessage("ДОСТАВКА ПРОВАЛЕНА!", "#ff8c70");
    }

    if (gameState === "ready") {
    drawMessage("НАЖМИТЕ СТАРТ", "#f5d77b");
}

if (gameState === "paused") {
    drawMessage("ПАУЗА", "#f5d77b");
}
}

// Игровой цикл
function gameLoop(timestamp) {
    const dt = Math.min((timestamp - lastTime) / 1000, 0.05);
    lastTime = timestamp;

    update(dt);
    render();

    requestAnimationFrame(gameLoop);
}

requestAnimationFrame((timestamp) => {
    lastTime = timestamp;
    gameLoop(timestamp);
});

// Кнопка старта
document.getElementById("startButton").addEventListener("click", () => {
    if (gameState === "ready" || gameState === "paused") {
        gameState = "playing";
        lastTime = performance.now();
    }
});

// Кнопка паузы
document.getElementById("pauseButton").addEventListener("click", () => {
    if (gameState === "playing") {
        gameState = "paused";

        keys.left = false;
        keys.right = false;
        keys.jump = false;
    }
});

// Полный перезапуск игры
function restartGame() {
    player.x = 100;
    player.y = 300;

    player.velocityX = 0;
    player.velocityY = 0;
    player.onGround = false;

    items = originalItems.map(item => ({ ...item }));

    score = 0;
    gameState = "ready";

    keys.left = false;
    keys.right = false;
    keys.jump = false;

    lastTime = performance.now();

    updateInfo();
    render();
}

// Кнопка заново
document.getElementById("restartButton").addEventListener("click", restartGame);

// Пауза при переключении вкладки
document.addEventListener("visibilitychange", () => {
    if (document.hidden && gameState === "playing") {
        gameState = "paused";

        keys.left = false;
        keys.right = false;
        keys.jump = false;
    }
});