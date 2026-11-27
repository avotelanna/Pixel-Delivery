
export const keys = {
    left: false,
    right: false,
    jump: false
};

const blockedKeys = [
    "ArrowLeft",
    "ArrowRight",
    "ArrowUp",
    "ArrowDown",
    "Space"
];

window.addEventListener("keydown", (event) => {
    if (blockedKeys.includes(event.code)) {
        event.preventDefault();
    }

    if (event.code === "ArrowLeft" || event.code === "KeyA") {
        keys.left = true;
    }

    if (event.code === "ArrowRight" || event.code === "KeyD") {
        keys.right = true;
    }

    if (event.code === "Space" || event.code === "KeyW" ||
        event.code === "ArrowUp") {
        keys.jump = true;
    }
});

window.addEventListener("keyup", (event) => {
    if (event.code === "ArrowLeft" || event.code === "KeyA") {
        keys.left = false;
    }

    if (event.code === "ArrowRight" || event.code === "KeyD") {
        keys.right = false;
    }

    if (event.code === "Space" || event.code === "KeyW" ||
        event.code === "ArrowUp") {
        keys.jump = false;
    }
});

// Экранное управление
function setupTouchButton(id, key) {
    const button = document.getElementById(id);

    button.addEventListener("pointerdown", (event) => {
        event.preventDefault();
        keys[key] = true;
    });

    function release() {
        keys[key] = false;
    }

    button.addEventListener("pointerup", release);
    button.addEventListener("pointerleave", release);
    button.addEventListener("pointercancel", release);
}

setupTouchButton("leftButton", "left");
setupTouchButton("rightButton", "right");
setupTouchButton("jumpButton", "jump");
