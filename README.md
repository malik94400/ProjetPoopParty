# 💩 Poop Party - Space Invaders Remix

Bienvenue dans **Poop Party**, une version  fun de **Space Invaders** où les ennemis sont remplacés par… des 💩 !
Prends le contrôle de ton vaisseau (🧻), tire du papier toilette et détruis tous les cacas envahisseurs avant qu’ils n’atteignent le bas de l’écran. 🚽

---

## ⚙️ Installation & Lancement

1. Clone le projet :
   ```bash
   git clone git@github.com:ThomasPaul01/projetSpaceInvaders.git
    ```
2. Installe les dépendances TypeScript : (optionnel si tu veux modifier le code)
      ```bash
      npm install
      ```
3. Compile le TypeScript en JavaScript (optionnel si tu veux modifier le code) :
      ```bash
      npx tsc
      ```
4. Ouvre `index.html` dans ton navigateur préféré (Chrome, Firefox, Edge, etc.).
5. Amuse-toi bien ! 🎉

---

## 🎮 Fonctionnalités

- 🚀 **Contrôle du vaisseau** avec les touches :
    - `←` ou `Q` : gauche
    - `→` ou `D` : droite
    - `↑` ou `Z` : tirer du papier toilette 🧻
- 💩 **Ennemis cacas** qui descendent progressivement.
- 🧻 **Lasers en papier toilette** pour les éliminer.
- 🔊 **Sons intégrés** :
    - Musique d’ambiance
    - Bruit de tir
    - Explosion “splat” quand un ennemi est touché
    - Son de **Game Over**
- 🌟 **Fond étoilé animé** pour l’ambiance arcade.
- 🏆 **Scoreboard avec sauvegarde locale** (jusqu’aux 10 meilleurs scores avec temps et difficulté).
- 💥 **Animation “poop explosion”** quand tu touches un ennemi.

---

## 🕹️ Difficultés

Trois niveaux disponibles depuis le menu :
- **Easy** 🟢 (ennemis lents)
- **Medium** 🟡 (ennemis normaux)
- **Hard** 🔴 (ennemis rapides 💨)

---

## 📂 Structure du projet

📦 poop-party\
┣ 📂 assets        # musiques & sons\
┃ ┣ background.mp3\
┃ ┣ shoot.mp3\
┃ ┣ hit.mp3\
┃ ┗ gameover.mp3\
┣ 📂 dist          # fichiers compilés (JS)\
┣ 📂 src           # code source TypeScript\
┃ ┣ controls.ts\
┃ ┣ enemy.ts\
┃ ┣ laser.ts\
┃ ┣ score.ts\
┃ ┣ stars.ts\
┃ ┣ timer.ts\
┃ ┗ main.ts\
┣ index.html       # page principale\
┣ style.css        # style arcade fun\
┗ README.md        # ce fichier ✨

---

## 📋 Contraintes Techniques Obligatoires

[📄 Le projet](./assets/projet.pdf)

---

## 🛠️ Technologies Utilisées

- TypeScript
- HTML5 & CSS3
- LocalStorage pour le scoreboard
- Animation avec `requestAnimationFrame`
- Contrôle de version : GitHub
- Éditeur de code : Visual Studio Code/PHPStorm
- Gestion des dépendances : npm

---

## 👨‍💻 Auteur

Développé par **PAUL Thomas** et **MUHAMMAD Malik**

Projet réalisé dans le cadre d’un apprentissage TypeScript / JavaScript.