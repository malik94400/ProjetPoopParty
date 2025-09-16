import { removeEnemy } from "./enemy.js";

const scoreElement = document.getElementById("score") as HTMLElement;

export function shootLaser(container: HTMLElement, lasers: HTMLElement[], spaceship: HTMLElement) {
    const laser = document.createElement("div");
    laser.className = "laser";
    laser.textContent = "🧻";
    laser.style.left = `${spaceship.offsetLeft + spaceship.offsetWidth / 2 - 37}px`;  //centrer le laser par rapport au vaisseau
    laser.style.top = `${spaceship.offsetTop - 10}px`;
    container.appendChild(laser);
    lasers.push(laser);
}

export function moveLasers(this: { score: number }, container: HTMLElement, lasers: HTMLElement[], enemies: HTMLElement[]) {
    for (let i = lasers.length - 1; i >= 0; i--) {
        const laser = lasers[i];
        const newTop = laser.offsetTop - 5;
        laser.style.top = `${newTop}px`;

        if (newTop < 0) {
            container.removeChild(laser);
            lasers.splice(i, 1);
            continue;
        }

        // Vérifier collision avec ennemis
        for (let j = enemies.length - 1; j >= 0; j--) {
            const enemy = enemies[j];
            const lRect = laser.getBoundingClientRect();
            const eRect = enemy.getBoundingClientRect();

            if (
                lRect.top < eRect.bottom &&
                lRect.bottom > eRect.top &&
                lRect.left < eRect.right &&
                lRect.right > eRect.left
            ) {

                // Explosion effect
                const explosion = document.createElement("div");
                explosion.className = "explosion";
                explosion.style.left = enemy.style.left;
                explosion.style.top = enemy.style.top;
                container.appendChild(explosion);

                // Remove explosion after animation
                setTimeout(() => {
                    if (explosion.parentNode) {
                        explosion.parentNode.removeChild(explosion);
                    }
                }, 400);

                removeEnemy(container, enemies, enemy);
                container.removeChild(laser);
                lasers.splice(i, 1);

                // Play hit sound
                const hitSound = document.getElementById("hit-sound") as HTMLAudioElement;
                if (hitSound) {
                    hitSound.currentTime = 0;
                    hitSound.volume = 0.5;
                    hitSound.play().catch(err => console.log("Hit sound blocked:", err));
                }

                // Increment Score
                this.score++;
                scoreElement.textContent = `Score: ${this.score}`;
                break;
            }
        }
    }
}
