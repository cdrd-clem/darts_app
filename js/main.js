// ===== IMPORTS =====
import { render } from "./ui/render.js";
import { formatDart } from "./ui/format.js";
import { createCricketGame, playCricketVolley } from "./core/cricket.js";
import { renderCricket } from "./ui/renderCricket.js";
import { startX01 } from "./ui/x01Game.js";
import { createGame, playVolley, getWinners } from "./core/game.js";
import { showWinner } from "./ui/winnerModal.js";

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

const CLASSIC_NUMBERS = [15, 16, 17, 18, 19, 20, 25];

function askNumbers() {
    const reponse = prompt("Numéros à jouer (de 1 à 20, 25 pour le bull), séparés par des virgules");
    const numbers = [];
    
    if (reponse !== null) {
        const morceaux = reponse.split(",");
        for (const morceau of morceaux) {
            const n = Number(morceau.trim());
            const valid = Number.isInteger(n) && ((n >= 1 && n <= 20) || n === 25);
            if (valid && !numbers.includes(n)) {
                numbers.push(n);
            }
        }
    }
    
    if (numbers.length === 0) {
        return CLASSIC_NUMBERS;
    }
    
    numbers.sort((a, b) => a - b);
    return numbers;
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
            if (game.finished) {
                showWinner(getWinners(game));
            }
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
let cricketMultiplier = 1;
let cricketDarts = [];
let cricketSnapshot = null;
let cricketLastDarts = [];

const cricketSimple = document.getElementById("cricketSimple");
const cricketDouble = document.getElementById("cricketDouble");
const cricketTriple = document.getElementById("cricketTriple");

function updateMultiplierButtonsCricket() {
    cricketSimple.classList.toggle("active", cricketMultiplier === 1);
    cricketDouble.classList.toggle("active", cricketMultiplier === 2);
    cricketTriple.classList.toggle("active", cricketMultiplier === 3);
}

updateMultiplierButtonsCricket();

cricketSimple.addEventListener("click", () =>{
    cricketMultiplier =1;
    updateMultiplierButtonsCricket();
}
)

cricketDouble.addEventListener("click", () =>{
    cricketMultiplier =2;
    updateMultiplierButtonsCricket();
}
)

cricketTriple.addEventListener("click", () =>{
    cricketMultiplier =3;
    updateMultiplierButtonsCricket();
}
)

const cricketPad = document.getElementById("cricketPad");
const cricketVolley = document.getElementById("cricketVolley");
const cricketNumbers = [0,15,16,17,18,19,20,25];

function cricketTexts() {
    const textes = [];
    for (const dart of cricketDarts) {
        textes.push(formatDart(dart[0], dart[1]));
    }
    return textes;
}

function buildCricketPad(numbers) {
    cricketPad.innerHTML = "";
    const padNumbers = [0, ...numbers];
    for (const n of padNumbers) {
        const b = document.createElement("button");
        b.textContent = n;
        b.addEventListener("click", () => {
            if (cricketState.finished) {
                return;
            }
            if (n === 25 && cricketMultiplier === 3) {
                cricketVolley.textContent = "Pas de triple bull.";
                cricketMultiplier = 1;
                updateMultiplierButtonsCricket();
                return;
            }
            if (n === 0) {
                cricketMultiplier = 1;
            }
            cricketDarts.push([n, cricketMultiplier]);
            cricketSnapshot = null;
            cricketMultiplier = 1;
            updateMultiplierButtonsCricket();
            cricketVolley.textContent = `Volée : ${cricketTexts().join(", ")}`;
            
            if (cricketDarts.length === 3) {
                cricketSnapshot = JSON.parse(JSON.stringify(cricketState));
                cricketLastDarts = cricketDarts;
                playCricketVolley(cricketState, cricketDarts);
                cricketDarts = [];
                cricketVolley.textContent = "";
                renderCricket(cricketState);
                if (cricketState.finished) {
                    showWinner([cricketState.winner]);
                }
            }
        });
        cricketPad.appendChild(b);
    }
}

function startCricket(numbers) {
    menu.classList.add("hidden");
    cricketGame.classList.remove("hidden");
    const names = askNames();
    cricketState = createCricketGame(names, numbers);
    cricketDarts = [];
    cricketSnapshot = null;
    cricketVolley.textContent = "";
    buildCricketPad(numbers);
    renderCricket(cricketState);
}

const cricketUndo = document.getElementById("cricketUndo");
cricketUndo.addEventListener("click", () => {
    //Cas 1 : la volée vient d'^tre jouée, on la restaure
    if (cricketSnapshot !== null) {
        Object.assign(cricketState, cricketSnapshot);
        cricketDarts = cricketLastDarts;
        cricketSnapshot = null;
        cricketMultiplier = 1;
        updateMultiplierButtonsCricket();
        renderCricket(cricketState);
        cricketVolley.textContent = `Volée : ${cricketTexts().join(", ")}`;
    }
    // Cas 2 : annulation normale
    if (cricketState.finished || cricketDarts.length === 0) {
        return;
    };
    cricketDarts.pop();
    cricketMultiplier = 1;
    updateMultiplierButtonsCricket();
    if (cricketDarts.length === 0) {
        cricketVolley.textContent = "";
    } else {
        cricketVolley.textContent = `Volée : ${cricketTexts().join(", ")}`;
    }
});

// ==== MENU ====

const menu = document.getElementById("menu");
const capsGame = document.getElementById("capsGame");
const cricketGame = document.getElementById("cricketGame");
const btnCaps = document.getElementById("btnCaps");
const btnCricket = document.getElementById("btnCricket");
const x01Game = document.getElementById("x01Game");
const btn301 = document.getElementById("btn301");
const btn501 = document.getElementById("btn501");

btnCaps.addEventListener("click", function(){
    menu.classList.add("hidden");
    capsGame.classList.remove("hidden");
    const names = askNames();
    game = createGame(names);
    render(game);
});

const btnCricketCustom = document.getElementById("btnCricketCustom");

btnCricket.addEventListener("click", function () {
    startCricket(CLASSIC_NUMBERS);
});

btnCricketCustom.addEventListener("click", function () {
    const numbers = askNumbers();
    startCricket(numbers);
});


function launchX01(startScore) {
    const doubleOut = confirm("Double-out obligatoire (finir sur un double) ?");
    const names = askNames();
    menu.classList.add("hidden");
    x01Game.classList.remove("hidden");
    startX01(names, startScore, doubleOut);
}

btn301.addEventListener("click", function () { launchX01(301); });
btn501.addEventListener("click", function () { launchX01(501); });



