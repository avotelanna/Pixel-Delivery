
export function checkPlatformCollisions(player, platforms) {
    player.onGround = false;

    for (const platform of platforms) {
        const previousRight = player.previousX + player.width;
        const previousBottom = player.previousY + player.height;

        const currentRight = player.x + player.width;
        const currentBottom = player.y + player.height;

        const horizontalOverlap =
            player.x < platform.x + platform.width &&
            currentRight > platform.x;

        const verticalOverlap =
            player.y < platform.y + platform.height &&
            currentBottom > platform.y;

        if (!horizontalOverlap || !verticalOverlap) continue;

        // Приземление сверху
        if (player.velocityY >= 0 &&
            previousBottom <= platform.y) {
            player.y = platform.y - player.height;
            player.velocityY = 0;
            player.onGround = true;
        }
        // Столкновение снизу
        else if (player.velocityY < 0 &&
            player.previousY >= platform.y + platform.height) {
            player.y = platform.y + platform.height;
            player.velocityY = 0;
        }
        // Столкновение слева или справа
        else if (player.velocityX > 0 &&
            previousRight <= platform.x) {
            player.x = platform.x - player.width;
        }
        else if (player.velocityX < 0 &&
            player.previousX >= platform.x + platform.width) {
            player.x = platform.x + platform.width;
        }
    }
}
