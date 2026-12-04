// Écran du 301 / 501 : construit toute son interface dans <div id="x01Game">.

import { createX01Game, evaluateVolley, playX01Volley } from "../core/x01.js";
import { findCheckout } from "../core/checkout.js";
import { createDartInput } from "./dartInput.js";
import { formatDart } from "./format.js";
import { showWinner } from "./winnerModal.js";

export function startX01(names, startScore, doubleOut) {
    const root = document.getElementById("x01Game");
    root.innerHTML = "";

    const game = createX01Game(names, startScore, doubleOut);

    // --- éléments de la page ---
    const title = document.createElement("h1");
    if (doubleOut) {
        title.textContent = `${startScore} (double-out)`;
    } else {
        title.textContent = `${startScore}`;
    }

    const turn = document.createElement("p");
    turn.className = "turn";
    const hint = document.createElement("p");
    hint.className = "checkout-hint";
    const list = document.createElement("ul");
    const inputZone = document.createElement("div");

    root.appendChild(title);
    root.appendChild(turn);
    root.appendChild(hint);
    root.appendChild(list);
    root.appendChild(inputZone);

    // les fléchettes déjà lancées dans la volée en cours
    let thrown = [];

    // --- aide à la sortie ---
    // Propose une façon de finir avec les fléchettes qu'il reste dans la volée.
    function renderHint() {
        hint.textContent = "";
        if (game.finished) {
            return;
        }
        const state = evaluateVolley(game, thrown);
        if (state.status !== "ok") {
            return;
        }
        const dartsLeft = 3 - thrown.length;
        const checkout = findCheckout(state.remaining, dartsLeft, game.doubleOut);
        if (checkout === null) {
            return;
        }
        const texts = [];
        for (const dart of checkout) {
            texts.push(formatDart(dart[0], dart[1]));
        }
        hint.textContent = `Pour finir : ${texts.join(", ")}`;
    }

    // --- affichage de la partie ---
    function render() {
        turn.classList.toggle("winner", game.finished);
        if (game.finished) {
            turn.textContent = `Le gagnant est : ${game.winner}`;
        } else {
            turn.textContent = `Au tour de ${game.players[game.currentPlayer].name}`;
        }

        list.innerHTML = "";
        for (let i = 0; i < game.players.length; i++) {
            const player = game.players[i];
            const li = document.createElement("li");
            if (!game.finished && i === game.currentPlayer) {
                li.classList.add("current");
            }
            let text = `${player.name} : ${player.score}`;
            if (player.lastVolley !== "" && (game.finished || i !== game.currentPlayer)) {
                text = text + ` (dernière volée : ${player.lastVolley})`;
            }
            li.textContent = text;
            list.appendChild(li);
        }

        renderHint();
    }

    // --- saisie des fléchettes ---
    createDartInput(inputZone, {
        numbers: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 25],

        // la volée se joue après 3 fléchettes, ou plus tôt si elle gagne ou si c'est un bust
        isVolleyOver: (darts) => {
            return darts.length === 3 || evaluateVolley(game, darts).status !== "ok";
        },

        onVolley: (darts) => {
            const player = game.players[game.currentPlayer];
            const texts = [];
            for (const dart of darts) {
                texts.push(formatDart(dart[0], dart[1]));
            }
            const result = playX01Volley(game, darts);
            player.lastVolley = texts.join(", ");
            if (result.status === "bust") {
                player.lastVolley = player.lastVolley + " (bust)";
            }
            render();
            if (game.finished) {
                showWinner([game.winner]);
            }
        },

        onDartsChange: (darts) => {
            thrown = darts;
            renderHint();
        },

        isFinished: () => game.finished,

        snapshot: () => JSON.parse(JSON.stringify(game)),

        restore: (copy) => {
            Object.assign(game, copy);
            render();
        },
    });

    render();

    return game;
}