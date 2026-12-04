// Écran de configuration d'une partie : joueurs, double-out, numéros du Cricket personnalisé.
// Il se construit dans <div id="setup">.
//
// showSetup({
//     title: "301",
//     rulesKey: "x01",         // affiche le bouton "Règles" (clé de rules.js)
//     doubleOutOption: true,   // affiche le bouton double-out (301 / 501)
//     numbersOption: true,     // affiche le choix des numéros (Cricket personnalisé)
//     choices: [               // réglages au choix (un bouton par valeur)
//         { key: "rounds", title: "Nombre de tours",
//           values: [{ label: "7 tours", value: 7 }, { label: "20 tours", value: 20 }] },
//     ],
//     onStart: (result) => ...,   result = { names, doubleOut, numbers, choices }
//                                 (result.choices.rounds vaut 7 ou 20)
//     onCancel: () => ...,
// })

import { showRules } from "./rulesDialog.js";

export const CLASSIC_NUMBERS = [15, 16, 17, 18, 19, 20, 25];

const MAX_PLAYERS = 8;
const ALL_NUMBERS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 25];

function createElement(tag, className, text) {
    const element = document.createElement(tag);
    if (className) {
        element.className = className;
    }
    if (text !== undefined) {
        element.textContent = text;
    }
    return element;
}

// Deux joueurs ne doivent pas porter le même nom : on ajoute (2), (3)...
function makeNamesUnique(names) {
    const seen = {};
    const result = [];
    for (const name of names) {
        if (seen[name] === undefined) {
            seen[name] = 1;
            result.push(name);
        } else {
            seen[name] = seen[name] + 1;
            result.push(`${name} (${seen[name]})`);
        }
    }
    return result;
}

export function showSetup(options) {
    const root = document.getElementById("setup");
    root.innerHTML = "";

    root.appendChild(createElement("h1", "", options.title));

    if (options.rulesKey) {
        const btnRules = createElement("button", "setup-rules", "ⓘ Règles du jeu");
        btnRules.addEventListener("click", () => {
            showRules(options.rulesKey);
        });
        root.appendChild(btnRules);
    }

    // ---------- joueurs ----------
    root.appendChild(createElement("h2", "", "Joueurs"));

    const rowsBox = createElement("div", "setup-rows");
    root.appendChild(rowsBox);

    const rows = []; // chaque élément : { row, input, remove }
    const btnAdd = createElement("button", "setup-add", "+ Ajouter un joueur");

    function refreshRows() {
        for (let i = 0; i < rows.length; i++) {
            rows[i].input.placeholder = `Joueur ${i + 1}`;
            rows[i].remove.disabled = rows.length === 1;
        }
        btnAdd.disabled = rows.length >= MAX_PLAYERS;
    }

    function addRow() {
        const row = createElement("div", "setup-row");
        const input = createElement("input");
        input.type = "text";
        input.maxLength = 20;
        input.autocomplete = "off";
        const remove = createElement("button", "setup-remove", "✕");
        remove.setAttribute("aria-label", "Retirer ce joueur");

        const item = { row: row, input: input, remove: remove };
        remove.addEventListener("click", () => {
            const index = rows.indexOf(item);
            rows.splice(index, 1);
            row.remove();
            refreshRows();
        });
        input.addEventListener("keydown", (event) => {
            if (event.key === "Enter" && !btnStart.disabled) {
                btnStart.click();
            }
        });

        row.appendChild(input);
        row.appendChild(remove);
        rowsBox.appendChild(row);
        rows.push(item);
        refreshRows();
    }

    btnAdd.addEventListener("click", addRow);
    root.appendChild(btnAdd);

    // ---------- double-out ----------
    let doubleOut = true;
    if (options.doubleOutOption) {
        root.appendChild(createElement("h2", "", "Règle de fin"));
        const btnDoubleOut = createElement("button", "setup-toggle active", "Double-out : oui");
        btnDoubleOut.addEventListener("click", () => {
            doubleOut = !doubleOut;
            btnDoubleOut.classList.toggle("active", doubleOut);
            if (doubleOut) {
                btnDoubleOut.textContent = "Double-out : oui";
            } else {
                btnDoubleOut.textContent = "Double-out : non";
            }
        });
        root.appendChild(btnDoubleOut);
        root.appendChild(createElement("p", "setup-help", "Oui : il faut finir sur un double. Non : on finit à 0 pile, avec n'importe quelle fléchette."));
    }

    // ---------- réglages au choix ----------
    const choiceValues = {};
    if (options.choices) {
        for (const choice of options.choices) {
            choiceValues[choice.key] = choice.values[0].value; // la première valeur est le défaut

            root.appendChild(createElement("h2", "", choice.title));
            const group = createElement("div", "setup-choice");
            group.style.gridTemplateColumns = `repeat(${choice.values.length}, 1fr)`;

            const buttons = [];
            for (let i = 0; i < choice.values.length; i++) {
                const button = createElement("button", "", choice.values[i].label);
                button.classList.toggle("active", i === 0);
                button.addEventListener("click", () => {
                    choiceValues[choice.key] = choice.values[i].value;
                    for (let j = 0; j < buttons.length; j++) {
                        buttons[j].classList.toggle("active", j === i);
                    }
                });
                buttons.push(button);
                group.appendChild(button);
            }
            root.appendChild(group);
        }
    }

    // ---------- numéros du Cricket personnalisé ----------
    const selected = new Set(CLASSIC_NUMBERS);
    let counter = null;
    if (options.numbersOption) {
        root.appendChild(createElement("h2", "", "Numéros à jouer"));
        const chips = createElement("div", "setup-chips");
        for (const n of ALL_NUMBERS) {
            const label = n === 25 ? "Bull" : String(n);
            const chip = createElement("button", "setup-chip", label);
            chip.classList.toggle("active", selected.has(n));
            chip.addEventListener("click", () => {
                if (selected.has(n)) {
                    selected.delete(n);
                } else {
                    selected.add(n);
                }
                chip.classList.toggle("active", selected.has(n));
                refreshStart();
            });
            chips.appendChild(chip);
        }
        root.appendChild(chips);
        counter = createElement("p", "setup-help");
        root.appendChild(counter);
    }

    // ---------- boutons ----------
    const actions = createElement("div", "setup-actions");
    const btnStart = createElement("button", "primary", "Commencer");
    const btnCancel = createElement("button", "", "Retour");
    actions.appendChild(btnStart);
    actions.appendChild(btnCancel);
    root.appendChild(actions);

    function refreshStart() {
        if (options.numbersOption) {
            btnStart.disabled = selected.size === 0;
            counter.textContent = `${selected.size} numéro(s) choisi(s)`;
        }
    }

    btnStart.addEventListener("click", () => {
        const names = [];
        for (let i = 0; i < rows.length; i++) {
            const typed = rows[i].input.value.trim();
            names.push(typed !== "" ? typed : `Joueur ${i + 1}`);
        }

        const numbers = [...selected].sort((a, b) => a - b);
        options.onStart({
            names: makeNamesUnique(names),
            doubleOut: doubleOut,
            numbers: numbers,
            choices: choiceValues,
        });
    });

    btnCancel.addEventListener("click", () => {
        options.onCancel();
    });

    // deux joueurs au départ
    addRow();
    addRow();
    refreshStart();
}