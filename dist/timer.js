export function startTimer(timerElement, gameOverCheck, onTick) {
    let time = 0;
    const timerInterval = window.setInterval(() => {
        if (!gameOverCheck()) {
            time++;
            timerElement.textContent = `Time: ${time}`;
            onTick(time); // mettre à jour currentTime dans main.ts
        }
    }, 1000);
    return timerInterval;
}
//# sourceMappingURL=timer.js.map