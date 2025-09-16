interface ScoreEntry {
    score: number;
    time: number;
    difficulty: string;
}

export let bestScores: ScoreEntry[] = JSON.parse(localStorage.getItem("bestScores") || "[]");

export function updateScoreboard() {
    const scoreList = document.getElementById("score-list") as HTMLElement;
    scoreList.innerHTML = "";
    bestScores.forEach((entry, index) => {
        const row = document.createElement("tr");
        row.innerHTML = `
            <td>${index + 1}</td>
            <td>${entry.score}</td>
            <td>${entry.time}s</td>
            <td>${entry.difficulty}</td>
        `;
        scoreList.appendChild(row);
    });
}
