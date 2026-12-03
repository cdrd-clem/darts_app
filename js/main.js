import { createGame, playVolley } from "./core/game.js";
import { render } from "./ui/render.js";
import { formatDart } from "./ui/format.js";
import { createCricketGame } from "./core/cricket.js";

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

const game = createGame(names);
render(game);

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

import {  playCricketVolley } from "./core/cricket.js";

const g = createCricketGame(["Alice", "Bob"], [15, 20]);
playCricketVolley(g, [[20, 3], [0, 1], [0, 1]]);
console.log(g.currentPlayer, g.finished);          // attendu : 1 false
playCricketVolley(g, [[5, 1], [0, 1], [0, 1]]);
console.log(g.currentPlayer, g.finished);          // attendu : 0 false

const h = createCricketGame(["Alice", "Bob"], [15, 20]);
h.players[0].marks[20] = 3;
playCricketVolley(h, [[15, 3], [0, 1], [0, 1]]);
console.log(h.finished, h.winner, h.currentPlayer); // attendu : true "Alice" 0

const k = createCricketGame(["Alice", "Bob"], [15, 20]);
k.players[1].points = 50;
k.players[0].marks[20] = 3;
playCricketVolley(k, [[15, 3], [0, 1], [0, 1]]);
console.log(k.finished, k.currentPlayer);          // attendu : false 1

playCricketVolley(h, [[20, 1], [0, 1], [0, 1]]);   // attendu : erreur « La partie est terminée. »