// ===== IMPORTS =====
import { createGame, playVolley } from "./core/game.js";
import { render } from "./ui/render.js";
import { formatDart } from "./ui/format.js";
import { createCricketGame, applyDart } from "./core/cricket.js";
import { renderCricket } from "./ui/renderCricket.js";

// ==== FONCTIONS PARTAGEE ====
function askNames(){
    const reponse = prompt("Noms des joueurs, séparés par des virgules");
    let names = [];
    
    if (reponse !== null) {
        const morceaux = reponse.split(",");
        for (const morceau of morceaux) {
            const nom = morceau.trim();
            if (nom !== "") {
                names.push(nom);
            }
        }
    }
    if (names.length === 0) {
        names = ["Joueur 1", "Joueur 2"];
    }
    return names;
}

// ==== CAPS ====
let game = null;

let currentMultiplier = 1;
const btnSimple = document.getElementById("btnSimple");
btnSimple.addEventListener("click", () => {
    currentMultiplier = 1;
    updateMultiplierButtons();
});

const btnDouble = document.getElementById("btnDouble");
btnDouble.addEventListener("click", () => {
    currentMultiplier = 2;
    updateMultiplierButtons();
});

const btnTriple = document.getElementById("btnTriple");
btnTriple.addEventListener("click", () => {
    currentMultiplier = 3;
    updateMultiplierButtons();
});

function updateMultiplierButtons() {
    btnSimple.classList.toggle("active", currentMultiplier === 1);
    btnDouble.classList.toggle("active", currentMultiplier === 2);
    btnTriple.classList.toggle("active", currentMultiplier === 3);
}

updateMultiplierButtons();

let currentDarts = [];
let snapshot = null; // l'état de la partie avant la dernière volée
let lastDarts = []; // les fléchettes de la dernière volée jouée

function currentTexts() {
    const textes = [];
    for (const dart of currentDarts) {
        textes.push(formatDart(dart[0], dart[1]));
    }
    return textes;
}

const pad = document.getElementById("pad");
const volleyText = document.getElementById("volley");      // ← geste 1 : ici, une seule fois
const numbers = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 25];


for (const n of numbers) {
    const b = document.createElement("button");
    b.textContent = n;
    b.addEventListener("click", () => {
        if (game.finished) {
            return;
        }
        if (n === 25 && currentMultiplier === 3) {
            volleyText.textContent = "Pas de triple bull.";
            currentMultiplier = 1;
            updateMultiplierButtons();
            return;
        }
        if (n === 0) {
            currentMultiplier = 1;
            updateMultiplierButtons();
        }
        currentDarts.push([n, currentMultiplier]);
        snapshot = null;
        currentMultiplier = 1;
        updateMultiplierButtons();
        const textes = currentTexts();
        volleyText.textContent = `Volée : ${currentTexts().join(", ")}`;
        if (currentDarts.length === 3) {
            snapshot = JSON.parse(JSON.stringify(game));
            lastDarts = currentDarts;
            const player = game.players[game.currentPlayer];
            player.lastVolley = textes.join(", ");
            playVolley(game, currentDarts);
            currentDarts = [];
            volleyText.textContent = "";
            render(game);
        }
    });
    pad.appendChild(b);
}

const btnUndo = document.getElementById("btnUndo");
btnUndo.addEventListener("click", () => {
    //Cas 1 : la volée vient d'^tre jouée, on la restaure
    if (snapshot !== null) {
        Object.assign(game, snapshot);
        currentDarts = lastDarts;
        snapshot = null;
        currentMultiplier = 1;
        updateMultiplierButtons();
        render(game);
        volleyText.textContent = `VOlée : ${currentTexts().join(", ")}`
    }
    // Cas 2 : annulation normale
    if (game.finished || currentDarts.length === 0) {
        return;
    };
    currentDarts.pop();
    currentMultiplier = 1;
    updateMultiplierButtons();
    if (currentDarts.length === 0) {
        volleyText.textContent = "";
    } else {
        volleyText.textContent = `Volée : ${currentTexts().join(", ")}`;
    }
})

// ==== CRICKET ====
let cricketState = null;


// ==== MENU ====

const menu = document.getElementById("menu");
const capsGame = document.getElementById("capsGame");
const cricketGame = document.getElementById("cricketGame");
const btnCaps = document.getElementById("btnCaps");
const btnCricket = document.getElementById("btnCricket");

btnCaps.addEventListener("click", function(){
    menu.classList.add("hidden");
    capsGame.classList.remove("hidden");
    const names = askNames();
    game = createGame(names);
    render(game);
});

btnCricket.addEventListener("click", function(){
    menu.classList.add("hidden");
    cricketGame.classList.remove("hidden");
    const names = askNames();
    cricketState =createCricketGame(names,[15, 16, 17, 18, 19, 20, 25]);
    renderCricket(cricketState)
});




