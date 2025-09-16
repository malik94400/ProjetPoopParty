import { shootLaser } from "./laser.js";

export function setupControls(spaceship: HTMLElement, container: HTMLElement, lasers: HTMLElement[]) {
    window.addEventListener("keydown", (event: KeyboardEvent) => {
        if (event.key === "q" || event.key === "ArrowLeft") {
            spaceship.style.left = `${Math.max(spaceship.offsetLeft - 10, 0)}px`;
        }
        if (event.key === "d" || event.key === "ArrowRight") {
            spaceship.style.left = `${Math.min(spaceship.offsetLeft + 10, container.clientWidth - spaceship.offsetWidth)}px`;
        }
        if (event.key === "z" || event.key === "ArrowUp") {
            shootLaser(container, lasers, spaceship);
        }
    });
}