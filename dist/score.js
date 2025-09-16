export let bestScores = JSON.parse(localStorage.getItem("bestScores") || "[]");
export function updateScoreboard() {
    const scoreList = document.getElementById("score-list");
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
//# sourceMappingURL=score.js.map