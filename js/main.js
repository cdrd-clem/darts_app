// ===== IMPORTS =====
import { createGame, playVolley, getWinners } from "./core/game.js";
import { createCricketGame, playCricketVolley } from "./core/cricket.js";
import { render } from "./ui/render.js";
import { renderCricket } from "./ui/renderCricket.js";
import { formatDart } from "./ui/format.js";
import { startX01 } from "./ui/x01Game.js";
import { startClock, startShanghai, startBaseball } from "./ui/modes.js";
import { showWinner, closeWinner } from "./ui/winnerModal.js";
import { showSetup, CLASSIC_NUMBERS } from "./ui/setupScreen.js";
import { askConfirm, closeConfirm } from "./ui/confirmDialog.js";
import { showRules, closeRules } from "./ui/rulesDialog.js";


// ==== ÉCRANS ====
// Un seul écran est visible à la fois : menu, setup ou l'un des écrans de jeu.
const screens = {
    menu: document.getElementById("menu"),
    setup: document.getElementById("setup"),
    capsGame: document.getElementById("capsGame"),
    cricketGame: document.getElementById("cricketGame"),
    x01Game: document.getElementById("x01Game"),
    simpleGame: document.getElementById("simpleGame"),
};
const btnBack = document.getElementById("btnBack");
const btnRules = document.getElementById("btnRules");
const topBar = document.getElementById("topBar");

function showScreen(name) {
    for (const key of Object.keys(screens)) {
        screens[key].classList.toggle("hidden", key !== name);
    }
    // la barre "Menu / Règles" n'existe que pendant une partie
    const inGame = name !== "menu" && name !== "setup";
    topBar.classList.toggle("hidden", !inGame);
    closeWinner();
    closeConfirm();
    closeRules();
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
const volleyText = document.getElementById("volley");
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
        volleyText.textContent = `Volée : ${textes.join(", ")}`;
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
    // Cas 1 : la volée vient d'être jouée, on la restaure
    if (snapshot !== null) {
        Object.assign(game, snapshot);
        currentDarts = lastDarts;
        snapshot = null;
        currentMultiplier = 1;
        updateMultiplierButtons();
        render(game);
        volleyText.textContent = `Volée : ${currentTexts().join(", ")}`;
    }
    // Cas 2 : annulation normale
    if (game.finished || currentDarts.length === 0) {
        return;
    }
    currentDarts.pop();
    currentMultiplier = 1;
    updateMultiplierButtons();
    if (currentDarts.length === 0) {
        volleyText.textContent = "";
    } else {
        volleyText.textContent = `Volée : ${currentTexts().join(", ")}`;
    }
});

// Lance une nouvelle partie de Caps (tout est remis à zéro)
function startCaps(names) {
    showScreen("capsGame");
    currentMode = "caps";
    game = createGame(names);
    currentDarts = [];
    snapshot = null;
    lastDarts = [];
    currentMultiplier = 1;
    updateMultiplierButtons();
    volleyText.textContent = "";
    render(game);
}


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

cricketSimple.addEventListener("click", () => {
    cricketMultiplier = 1;
    updateMultiplierButtonsCricket();
});

cricketDouble.addEventListener("click", () => {
    cricketMultiplier = 2;
    updateMultiplierButtonsCricket();
});

cricketTriple.addEventListener("click", () => {
    cricketMultiplier = 3;
    updateMultiplierButtonsCricket();
});

const cricketPad = document.getElementById("cricketPad");
const cricketVolley = document.getElementById("cricketVolley");

function cricketTexts() {
    const textes = [];
    for (const dart of cricketDarts) {
        textes.push(formatDart(dart[0], dart[1]));
    }
    return textes;
}

// Construit le pavé avec les numéros de la partie (le 0 = manqué est ajouté)
function buildCricketPad(cricketNumbers) {
    cricketPad.innerHTML = "";
    const padNumbers = [0, ...cricketNumbers];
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

const cricketUndo = document.getElementById("cricketUndo");
cricketUndo.addEventListener("click", () => {
    // Cas 1 : la volée vient d'être jouée, on la restaure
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
    }
    cricketDarts.pop();
    cricketMultiplier = 1;
    updateMultiplierButtonsCricket();
    if (cricketDarts.length === 0) {
        cricketVolley.textContent = "";
    } else {
        cricketVolley.textContent = `Volée : ${cricketTexts().join(", ")}`;
    }
});

// Lance une nouvelle partie de Cricket avec ces numéros (tout est remis à zéro)
function startCricket(cricketNumbers, names) {
    showScreen("cricketGame");
    currentMode = "cricket";
    cricketState = createCricketGame(names, cricketNumbers);
    cricketDarts = [];
    cricketSnapshot = null;
    cricketLastDarts = [];
    cricketMultiplier = 1;
    updateMultiplierButtonsCricket();
    cricketVolley.textContent = "";
    buildCricketPad(cricketNumbers);
    renderCricket(cricketState);
}


// ==== 301 / 501 ====
let x01State = null;

function startX01Game(startScore, names, doubleOut) {
    showScreen("x01Game");
    currentMode = "x01";
    x01State = startX01(names, startScore, doubleOut);
}


// ==== AROUND THE CLOCK, SHANGHAI, BASEBALL ====
let simpleState = null;

// "starter" est une fonction qui lance le mode et renvoie sa partie
function startSimpleMode(starter) {
    showScreen("simpleGame");
    currentMode = "simple";
    simpleState = starter();
}


// ==== RETOUR AU MENU ====
let currentMode = null; // "caps", "cricket", "x01" ou "simple"

function isGameOver() {
    if (currentMode === "caps") {
        return game === null || game.finished;
    }
    if (currentMode === "cricket") {
        return cricketState === null || cricketState.finished;
    }
    if (currentMode === "x01") {
        return x01State === null || x01State.finished;
    }
    if (currentMode === "simple") {
        return simpleState === null || simpleState.finished;
    }
    return true;
}

btnBack.addEventListener("click", () => {
    if (isGameOver()) {
        showScreen("menu");
    } else {
        askConfirm("Quitter la partie en cours ?", "Quitter", () => {
            showScreen("menu");
        });
    }
});


// ==== RÈGLES ====
let currentRulesKey = null; // les règles du mode en cours (clé de rules.js)

btnRules.addEventListener("click", () => {
    showRules(currentRulesKey);
});


// ==== MENU ====
function backToMenu() {
    showScreen("menu");
}

// Ouvre l'écran de configuration d'un mode.
// rulesKey : la clé des règles de ce mode ; options : voir setupScreen.js
function openSetup(rulesKey, options) {
    showScreen("setup");
    showSetup({
        ...options,
        rulesKey: rulesKey,
        onCancel: backToMenu,
        onStart: (result) => {
            currentRulesKey = rulesKey;
            options.onStart(result);
        },
    });
}

document.getElementById("btnCaps").addEventListener("click", () => {
    openSetup("caps", {
        title: "Caps",
        onStart: (result) => startCaps(result.names),
    });
});

document.getElementById("btnCricket").addEventListener("click", () => {
    openSetup("cricket", {
        title: "Cricket",
        onStart: (result) => startCricket(CLASSIC_NUMBERS, result.names),
    });
});

document.getElementById("btnCricketCustom").addEventListener("click", () => {
    openSetup("cricket", {
        title: "Cricket personnalisé",
        numbersOption: true,
        onStart: (result) => startCricket(result.numbers, result.names),
    });
});

function openX01Setup(startScore) {
    openSetup("x01", {
        title: `${startScore}`,
        doubleOutOption: true,
        onStart: (result) => startX01Game(startScore, result.names, result.doubleOut),
    });
}

document.getElementById("btn301").addEventListener("click", () => openX01Setup(301));
document.getElementById("btn501").addEventListener("click", () => openX01Setup(501));

document.getElementById("btnClock").addEventListener("click", () => {
    openSetup("clock", {
        title: "Around the Clock",
        choices: [
            {
                key: "jump",
                title: "Doubles et triples",
                values: [
                    { label: "Comptent comme un simple", value: false },
                    { label: "Font avancer de 2 ou 3", value: true },
                ],
            },
        ],
        onStart: (result) => startSimpleMode(() => startClock(result.names, result.choices.jump)),
    });
});

document.getElementById("btnShanghai").addEventListener("click", () => {
    openSetup("shanghai", {
        title: "Shanghai",
        choices: [
            {
                key: "rounds",
                title: "Nombre de tours",
                values: [
                    { label: "7 tours", value: 7 },
                    { label: "20 tours", value: 20 },
                ],
            },
        ],
        onStart: (result) => startSimpleMode(() => startShanghai(result.names, result.choices.rounds)),
    });
});

document.getElementById("btnBaseball").addEventListener("click", () => {
    openSetup("baseball", {
        title: "Baseball",
        choices: [
            {
                key: "innings",
                title: "Nombre de manches",
                values: [
                    { label: "9", value: 9 },
                    { label: "6", value: 6 },
                    { label: "3", value: 3 },
                ],
            },
        ],
        onStart: (result) => startSimpleMode(() => startBaseball(result.names, result.choices.innings)),
    });
});

showScreen("menu");

// Mode hors ligne : enregistre le service worker (sw.js, à la racine du projet)
if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("sw.js").catch((err) => console.warn("Service worker non enregistré :", err));
}