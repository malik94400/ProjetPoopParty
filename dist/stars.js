// src/stars.ts
export function generateStars(container, count = 100) {
    for (let i = 0; i < count; i++) {
        const star = document.createElement("div");
        star.className = "star";
        star.style.left = `${Math.random() * 100}%`;
        star.style.top = `${Math.random() * 100}%`;
        star.style.width = `${Math.random() * 3 + 1}px`;
        star.style.height = star.style.width;
        container.appendChild(star);
    }
}
//# sourceMappingURL=stars.js.map