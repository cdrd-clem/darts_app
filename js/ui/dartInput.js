// Zone de saisie réutilisable : multiplicateurs, pavé de numéros, volée en cours, annulation.
// Chaque mode de jeu l'utilise en lui donnant ses règles via "options" :
//   numbers        : les numéros proposés sur le pavé (le 0 = manqué est ajouté automatiquement)
//   isVolleyOver   : (darts) => true quand la volée doit être jouée (ex. 3 fléchettes)
//   onVolley       : (darts) => joue la volée dans la partie et réaffiche
//   isFinished     : () => true quand la partie est terminée
//   snapshot       : () => une copie de la partie, pour pouvoir annuler
//   restore        : (copie) => remet la partie dans l'état de la copie et réaffiche
//   onDartsChange  : (facultatif) (darts) => appelé à chaque changement de la volée en cours

import { formatDart } from "./format.js";

export function createDartInput(container, options) {
    container.innerHTML = "";

    let multiplier = 1;
    let darts = [];
    let savedSnapshot = null; // la partie avant la dernière volée jouée
    let lastDarts = [];       // les fléchettes de la dernière volée jouée

    // --- construction des éléments ---
    const multipliersBox = document.createElement("div");
    multipliersBox.className = "dart-multipliers";

    const btnSimple = document.createElement("button");
    btnSimple.textContent = "Simple";
    const btnDouble = document.createElement("button");
    btnDouble.textContent = "Double";
    const btnTriple = document.createElement("button");
    btnTriple.textContent = "Triple";
    const btnUndo = document.createElement("button");
    btnUndo.textContent = "Annuler";

    multipliersBox.appendChild(btnSimple);
    multipliersBox.appendChild(btnDouble);
    multipliersBox.appendChild(btnTriple);
    multipliersBox.appendChild(btnUndo);

    const pad = document.createElement("div");
    pad.className = "dart-pad";

    const volleyText = document.createElement("p");
    volleyText.className = "volley";

    container.appendChild(multipliersBox);
    container.appendChild(pad);
    container.appendChild(volleyText);

    // --- affichage ---
    function updateMultiplierButtons() {
        btnSimple.classList.toggle("active", multiplier === 1);
        btnDouble.classList.toggle("active", multiplier === 2);
        btnTriple.classList.toggle("active", multiplier === 3);
    }

    function dartsTexts() {
        const texts = [];
        for (const dart of darts) {
            texts.push(formatDart(dart[0], dart[1]));
        }
        return texts;
    }

    function showVolley() {
        if (darts.length === 0) {
            volleyText.textContent = "";
        } else {
            volleyText.textContent = `Volée : ${dartsTexts().join(", ")}`;
        }
        if (options.onDartsChange) {
            options.onDartsChange(darts);
        }
    }

    // --- multiplicateurs ---
    btnSimple.addEventListener("click", () => {
        multiplier = 1;
        updateMultiplierButtons();
    });
    btnDouble.addEventListener("click", () => {
        multiplier = 2;
        updateMultiplierButtons();
    });
    btnTriple.addEventListener("click", () => {
        multiplier = 3;
        updateMultiplierButtons();
    });

    // --- pavé de numéros ---
    function onNumber(n) {
        if (options.isFinished()) {
            return;
        }
        if (n === 25 && multiplier === 3) {
            volleyText.textContent = "Pas de triple bull.";
            multiplier = 1;
            updateMultiplierButtons();
            return;
        }
        if (n === 0) {
            multiplier = 1;
        }

        darts.push([n, multiplier]);
        savedSnapshot = null;
        multiplier = 1;
        updateMultiplierButtons();

        if (options.isVolleyOver(darts)) {
            savedSnapshot = options.snapshot();
            lastDarts = darts;
            darts = [];
            showVolley();
            options.onVolley(lastDarts);
        } else {
            showVolley();
        }
    }

    const padNumbers = [0, ...options.numbers];
    for (const n of padNumbers) {
        const b = document.createElement("button");
        b.textContent = n;
        b.addEventListener("click", () => onNumber(n));
        pad.appendChild(b);
    }

    // --- annulation ---
    // Si la volée vient d'être jouée, on la restaure puis on retire sa dernière fléchette.
    btnUndo.addEventListener("click", () => {
        if (savedSnapshot !== null) {
            options.restore(savedSnapshot);
            darts = lastDarts;
            savedSnapshot = null;
        }
        if (options.isFinished() || darts.length === 0) {
            return;
        }
        darts.pop();
        multiplier = 1;
        updateMultiplierButtons();
        showVolley();
    });

    updateMultiplierButtons();
}