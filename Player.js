
export class Player {
    constructor() {
        this.x = 100;
        this.y = 300;
        this.width = 48;
        this.height = 120;
        this.speed = 280;
        this.jumpPower = -650;
        this.gravity = 1600;
        this.velocityX = 0;
        this.velocityY = 0;
        this.onGround = false;
        this.animationTime = 0;
    }

    update(dt, keys, canvas) {
        this.previousX = this.x;
        this.previousY = this.y;

        this.velocityX = 0;

        if (keys.left) this.velocityX = -this.speed;
        if (keys.right) this.velocityX = this.speed;

        if (keys.jump && this.onGround) {
            this.velocityY = this.jumpPower;
            this.onGround = false;
        }

        this.velocityY += this.gravity * dt;

        this.x += this.velocityX * dt;
        if (this.velocityX !== 0 && this.onGround) {
    this.animationTime += dt * 12;
} else {
    this.animationTime = 0;
}
        this.y += this.velocityY * dt;

        this.x = Math.max(
            0,
            Math.min(canvas.width - this.width, this.x)
        );
    }

    draw(ctx) {
        const running = this.velocityX !== 0 && this.onGround;
const jumping = !this.onGround && this.velocityY < 0;
const falling = !this.onGround && this.velocityY > 0;

let legOffset = 0;
let armOffset = 0;

if (running) {
    legOffset = Math.sin(this.animationTime) * 10;
    armOffset = Math.sin(this.animationTime) * 7;
}

if (jumping) {
    legOffset = -5;
    armOffset = -12;
}

if (falling) {
    legOffset = 5;
    armOffset = 5;
}
        // Тень
        ctx.fillStyle = "rgba(30, 50, 35, 0.2)";
        ctx.fillRect(this.x - 5, this.y + 116, 58, 6);

       // Ноги
ctx.fillStyle = "#384b3d";
ctx.fillRect(this.x + 5, this.y + 88 + legOffset, 15, 27);
ctx.fillRect(this.x + 29, this.y + 88 - legOffset, 15, 27);

// Обувь
ctx.fillStyle = "#26372c";
ctx.fillRect(this.x + 2, this.y + 110 + legOffset, 20, 10);
ctx.fillRect(this.x + 27, this.y + 110 - legOffset, 20, 10);

        // Тело
        ctx.fillStyle = "#e5a34b";
        ctx.fillRect(this.x + 3, this.y + 42, 42, 48);

        // Рубашка
        ctx.fillStyle = "#c77c3e";
        ctx.fillRect(this.x + 18, this.y + 43, 12, 45);

        // Руки
ctx.fillStyle = "#f1c59b";
ctx.fillRect(this.x - 2, this.y + 48 + armOffset, 7, 30);
ctx.fillRect(this.x + 43, this.y + 48 - armOffset, 7, 30);
        
        // Рюкзак
        ctx.fillStyle = "#a54e35";
        ctx.fillRect(this.x + 40, this.y + 48, 13, 35);
        ctx.fillStyle = "#d9a84e";
        ctx.fillRect(this.x + 43, this.y + 58, 7, 5);

        // Голова
        ctx.fillStyle = "#f1c59b";
        ctx.fillRect(this.x + 6, this.y + 5, 36, 38);

        // Волосы
        ctx.fillStyle = "#62412e";
        ctx.fillRect(this.x + 3, this.y, 42, 12);
        ctx.fillRect(this.x + 3, this.y + 8, 7, 18);

        // Лицо
        ctx.fillStyle = "#26372c";
        ctx.fillRect(this.x + 32, this.y + 20, 5, 5);

        // Козырёк курьера
        ctx.fillStyle = "#d9a84e";
        ctx.fillRect(this.x + 2, this.y - 5, 48, 8);
        ctx.fillRect(this.x + 12, this.y - 10, 28, 7);
    }
}
