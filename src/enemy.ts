export function spawnEnemy(container: HTMLElement, enemies: HTMLElement[]) {
    const enemy = document.createElement("div");
    enemy.className = "enemy";
    enemy.textContent = "💩";
    enemy.style.left = `${Math.random() * (container.clientWidth - 50)}px`;
    enemy.style.top = "0px";
    container.appendChild(enemy);
    enemies.push(enemy);
}
export function moveEnemies(container: HTMLElement, enemies: HTMLElement[], speed: number, score: number, time: number, difficulty: string): boolean {
    for (let i = enemies.length - 1; i >= 0; i--) {
        const enemy = enemies[i];
        const newTop = enemy.offsetTop + speed;
        enemy.style.top = `${newTop}px`;

        if (newTop > container.clientHeight - enemy.offsetHeight) {
            // Nettoyer les ennemis
            enemies.forEach((enemy) => container.removeChild(enemy));
            enemies.length = 0;

            // Message de Game Over
            const gameOverMessage = document.createElement("div");
            gameOverMessage.className = "game-over";
            gameOverMessage.innerHTML = `
                <h2 style="margin:0; color:red;">Game Over!</h2>
                <p>Score: ${score}</p>
                <p>Time: ${time}s</p>
                <p>Difficulty: ${difficulty}</p>
            `;
            container.appendChild(gameOverMessage);

            // Recharger après 3s
            setTimeout(() => window.location.reload(), 3000);
            return true;
        }
    }
    return false;
}


export function removeEnemy(container: HTMLElement, enemies: HTMLElement[], enemy: HTMLElement) {
    container.removeChild(enemy);
    const index = enemies.indexOf(enemy);
    if (index > -1) enemies.splice(index, 1);
}
