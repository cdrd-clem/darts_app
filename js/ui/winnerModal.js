// Fenêtre du vainqueur avec confettis, commune à tous les modes de jeu.
// Utilisation : showWinner(["Alice"])  ou  showWinner(["Alice", "Bob"]) en cas d'égalité.

const CONFETTI_COLORS = ["#00e5ff", "#ff2ec8", "#ffe132", "#ffffff", "#ff8c00"];
const CONFETTI_COUNT = 70;

export function closeWinner() {
    const old = document.getElementById("winnerOverlay");
    if (old) {
        old.remove();
    }
}

function randomBetween(min, max) {
    return min + Math.random() * (max - min);
}

function buildConfetti() {
    const layer = document.createElement("div");
    layer.className = "confetti-layer";

    for (let i = 0; i < CONFETTI_COUNT; i++) {
        const piece = document.createElement("span");
        piece.className = "confetti";
        piece.style.left = `${randomBetween(0, 100)}%`;
        piece.style.width = `${randomBetween(6, 11)}px`;
        piece.style.height = `${randomBetween(10, 18)}px`;
        piece.style.background = CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)];
        piece.style.animationDuration = `${randomBetween(2.6, 4.8)}s`;
        piece.style.animationDelay = `${randomBetween(0, 2.5)}s`;
        piece.style.setProperty("--drift", `${randomBetween(-80, 80)}px`);
        layer.appendChild(piece);
    }
    return layer;
}

export function showWinner(names) {
    closeWinner();

    const overlay = document.createElement("div");
    overlay.id = "winnerOverlay";
    overlay.className = "winner-overlay";

    const card = document.createElement("div");
    card.className = "winner-card";

    const trophy = document.createElement("div");
    trophy.className = "winner-trophy";
    trophy.textContent = "🏆";

    const label = document.createElement("p");
    label.className = "winner-label";
    if (names.length === 1) {
        label.textContent = "Le gagnant est :";
    } else {
        label.textContent = "Égalité, les gagnants sont :";
    }

    const name = document.createElement("p");
    name.className = "winner-name";
    name.textContent = names.join(", ");

    const actions = document.createElement("div");
    actions.className = "winner-actions";

    const btnMenu = document.createElement("button");
    btnMenu.className = "primary";
    btnMenu.textContent = "Retour au menu";
    btnMenu.addEventListener("click", () => {
        location.reload();
    });

    const btnClose = document.createElement("button");
    btnClose.textContent = "Fermer";
    btnClose.addEventListener("click", closeWinner);

    actions.appendChild(btnMenu);
    actions.appendChild(btnClose);

    card.appendChild(trophy);
    card.appendChild(label);
    card.appendChild(name);
    card.appendChild(actions);

    overlay.appendChild(buildConfetti());
    overlay.appendChild(card);
    document.body.appendChild(overlay);
}