
export class Game {
    constructor(update, render) {
        this.update = update;
        this.render = render;

        this.lastTime = 0;
        this.isRunning = false;

        this.loop = this.loop.bind(this);
    }

    start() {
        // Не допускаем создания второго игрового цикла
        if (this.isRunning) return;

        this.isRunning = true;
        this.lastTime = performance.now();

        requestAnimationFrame(this.loop);
    }

    loop(timestamp) {
        if (!this.isRunning) return;

        // Время между кадрами в секундах
        const dt = Math.min(
            (timestamp - this.lastTime) / 1000,
            0.05
        );

        this.lastTime = timestamp;

        // Сначала обновляем игру, затем рисуем кадр
        this.update(dt);
        this.render();

        requestAnimationFrame(this.loop);
    }

    resetTime() {
        this.lastTime = performance.now();
    }
}
