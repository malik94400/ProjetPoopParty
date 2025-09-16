var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
import { spawnEnemy, moveEnemies } from "./enemy.js";
import { moveLasers } from "./laser.js";
import { updateScoreboard, bestScores } from "./score.js";
import { generateStars } from "./stars.js";
import { startTimer } from "./timer.js";
import { setupControls } from "./controls.js";
window.onload = () => {
    const spaceship = document.getElementById("spaceship");
    spaceship.textContent = "🧻";
    const container = document.querySelector(".game-container");
    const timerElement = document.getElementById("timer");
    const scoreElement = document.getElementById("score");
    const startMenu = document.getElementById("start-menu");
    const difficultyButtons = document.querySelectorAll(".difficulty");
    const bgMusic = document.getElementById("bg-music");
    const btnMute = document.getElementById("toggle-music");
    // Musique
    if (bgMusic) {
        bgMusic.volume = 0.1;
        bgMusic.loop = true;
        bgMusic.play().catch((error) => {
            console.log("Autoplay bloqué par le navigateur :", error);
        });
    }
    // Bouton mute musique
    if (bgMusic && btnMute) {
        btnMute.addEventListener("click", () => {
            if (bgMusic.paused) {
                bgMusic.play();
                btnMute.textContent = "🔊 Son";
            }
            else {
                bgMusic.pause();
                btnMute.textContent = "🔇 Muet";
            }
        });
    }
    updateScoreboard();
    const state = {
        enemies: [],
        lasers: [],
        enemyGenerationId: null,
        timerId: null,
        gameOver: false,
        enemySpeed: 0,
        difficultyLabel: "Medium",
        currentTime: 0,
    };
    // Score via contexte
    const context = { score: 0 };
    // Config des niveaux
    const difficultyConfig = {
        Easy: { spawnRate: 2000, chanceExtra: 0.0 },
        Medium: { spawnRate: 1800, chanceExtra: 0.3 },
        Hard: { spawnRate: 1500, chanceExtra: 0.5 },
    };
    // Choisir la difficulté
    difficultyButtons.forEach((button) => {
        button.addEventListener("click", (event) => {
            const target = event.target;
            state.enemySpeed = parseInt(target.dataset.speed || "2", 10);
            state.difficultyLabel = target.textContent || "Medium";
            startMenu.style.display = "none";
            startGame();
        });
    });
    // Fond étoilé
    generateStars(container, 100);
    //  Clavier
    setupControls(spaceship, container, state.lasers);
    function startGame() {
        // reset score
        context.score = 0;
        scoreElement.textContent = "Score: 0";
        state.gameOver = false;
        if (bgMusic) {
            bgMusic.volume = 0.3;
            bgMusic.loop = true;
            bgMusic.play().catch((error) => {
                console.log("Autoplay bloqué par le navigateur :", error);
            });
        }
        // reset spaceship
        spaceship.style.left = `${(container.clientWidth / 2) - (spaceship.offsetWidth / 2) + 10}px`;
        spaceship.style.bottom = "20px";
        // démarrage timer
        state.timerId = startTimer(timerElement, () => state.gameOver, (t) => (state.currentTime = t));
        // config difficulté
        const { spawnRate, chanceExtra } = difficultyConfig[state.difficultyLabel];
        // génération ennemis
        state.enemyGenerationId = window.setInterval(() => {
            let enemiesPerWave = 1;
            if (state.difficultyLabel === "Medium") {
                enemiesPerWave = Math.random() < chanceExtra ? 2 : 1;
            }
            else if (state.difficultyLabel === "Hard") {
                const rand = Math.random();
                if (rand < 0.2)
                    enemiesPerWave = 1;
                else if (rand < 0.7)
                    enemiesPerWave = 2;
                else
                    enemiesPerWave = 3;
            }
            for (let i = 0; i < enemiesPerWave; i++) {
                spawnEnemy(container, state.enemies);
            }
        }, spawnRate);
        gameLoop();
    }
    function gameLoop() {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                while (!state.gameOver) {
                    state.gameOver = moveEnemies(container, state.enemies, state.enemySpeed, context.score, state.currentTime, state.difficultyLabel);
                    moveLasers.call(context, container, state.lasers, state.enemies);
                    yield new Promise(requestAnimationFrame);
                }
                resetGame(context.score);
            }
            catch (err) {
                console.error("Erreur dans gameLoop :", err);
            }
        });
    }
    function resetGame(finalScore) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                // Jouer le son Game Over
                const gameOverSound = document.getElementById("gameover-sound");
                if (gameOverSound) {
                    gameOverSound.volume = 0.5;
                    gameOverSound.play().catch(err => console.log("Erreur lecture gameover :", err));
                }
                if (state.enemyGenerationId)
                    clearInterval(state.enemyGenerationId);
                if (state.timerId)
                    clearInterval(state.timerId);
                // nettoyage
                state.enemies.forEach((enemy) => { var _a; return (_a = enemy.parentNode) === null || _a === void 0 ? void 0 : _a.removeChild(enemy); });
                state.lasers.forEach((laser) => { var _a; return (_a = laser.parentNode) === null || _a === void 0 ? void 0 : _a.removeChild(laser); });
                state.enemies = [];
                state.lasers = [];
                // sauvegarder score
                bestScores.push({
                    score: finalScore,
                    time: state.currentTime,
                    difficulty: state.difficultyLabel,
                });
                bestScores.sort((a, b) => b.score - a.score);
                bestScores.splice(10);
                localStorage.setItem("bestScores", JSON.stringify(bestScores));
                updateScoreboard();
                timerElement.textContent = "Time: 0";
                // délai
                yield new Promise((resolve) => setTimeout(resolve, 2000));
                startMenu.style.display = "block";
            }
            catch (err) {
                console.error("Erreur dans resetGame :", err);
            }
        });
    }
};
//# sourceMappingURL=main.js.map