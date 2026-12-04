// Écran commun aux modes "simples" (Around the Clock, Shanghai, Baseball).
// Il se construit dans <div id="simpleGame"> et utilise la zone de saisie dartInput.js.
//
// startSimpleGame({
//     title: "Shanghai",
//     game: la partie (créée par le moteur du mode),
//     play: (darts) => résultat      joue la volée dans la partie,
//     isVolleyOver: (darts) => bool  (facultatif, par défaut : 3 fléchettes),
//     infoText: (darts) => texte     ligne d'aide (la cible), darts = fléchettes déjà lancées,
//     playerText: (player) => texte  la ligne de chaque joueur,
//     resultNote: (résultat) => texte (facultatif) note ajoutée à la dernière volée,
//     winners: () => ["Alice"]       les gagnants, une fois la partie finie,
// })
// Renvoie la partie (pour savoir si elle est terminée).

import { createDartInput } from "./dartInput.js";
import { formatDart } from "./format.js";
import { showWinner } from "./winnerModal.js";

const PAD_NUMBERS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 25];

export function startSimpleGame(config) {
    const root = document.getElementById("simpleGame");
    root.innerHTML = "";

    const game = config.game;

    // --- éléments de la page ---
    const title = document.createElement("h1");
    title.textContent = config.title;

    const turn = document.createElement("p");
    turn.className = "turn";
    const info = document.createElement("p");
    info.className = "target-info";
    const list = document.createElement("ul");
    const inputZone = document.createElement("div");

    root.appendChild(title);
    root.appendChild(turn);
    root.appendChild(info);
    root.appendChild(list);
    root.appendChild(inputZone);

    // les fléchettes déjà lancées dans la volée en cours
    let thrown = [];

    function renderInfo() {
        if (game.finished) {
            info.textContent = "";
        } else {
            info.textContent = config.infoText(thrown);
        }
    }

    // --- affichage de la partie ---
    function render() {
        turn.classList.toggle("winner", game.finished);
        if (game.finished) {
            turn.textContent = "Partie terminée";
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
            let text = config.playerText(player);
            if (player.lastVolley !== "" && (game.finished || i !== game.currentPlayer)) {
                text = text + ` (dernière volée : ${player.lastVolley})`;
            }
            li.textContent = text;
            list.appendChild(li);
        }

        renderInfo();
    }

    // --- saisie des fléchettes ---
    createDartInput(inputZone, {
        numbers: PAD_NUMBERS,

        isVolleyOver: (darts) => {
            if (config.isVolleyOver) {
                return config.isVolleyOver(darts);
            }
            return darts.length === 3;
        },

        onVolley: (darts) => {
            const player = game.players[game.currentPlayer];
            const texts = [];
            for (const dart of darts) {
                texts.push(formatDart(dart[0], dart[1]));
            }
            const result = config.play(darts);
            player.lastVolley = texts.join(", ");
            if (config.resultNote) {
                const note = config.resultNote(result);
                if (note !== "") {
                    player.lastVolley = player.lastVolley + ` (${note})`;
                }
            }
            render();
            if (game.finished) {
                showWinner(config.winners());
            }
        },

        onDartsChange: (darts) => {
            thrown = darts;
            renderInfo();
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