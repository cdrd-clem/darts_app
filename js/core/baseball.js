// Moteur du Baseball : aucune dépendance à la page.
// Une partie = plusieurs manches. À la manche N, la cible est le numéro N.
// Chaque fléchette qui touche la cible rapporte des points : simple 1, double 2, triple 3.
// À la fin des manches, le meilleur score gagne (égalité possible).

import { topPlayers } from "./ranking.js";

export function createBaseballGame(names, innings) {
    const players = [];
    for (const name of names) {
        players.push({ name: name, score: 0, lastVolley: "" });
    }
    return {
        players: players,
        innings: innings,
        inning: 1,
        currentPlayer: 0,
        finished: false,
        winners: [],
    };
}

// Joue la volée : ajoute les points, passe au joueur suivant ou termine la partie.
// Renvoie { runs } : les points marqués pendant la volée.
export function playBaseballVolley(game, darts) {
    if (game.finished) {
        throw new Error("La partie est terminée.");
    }

    const player = game.players[game.currentPlayer];
    let runs = 0;
    for (const dart of darts) {
        if (dart[0] === game.inning) {
            runs = runs + dart[1];
        }
    }
    player.score = player.score + runs;

    game.currentPlayer = game.currentPlayer + 1;
    if (game.currentPlayer >= game.players.length) {
        game.currentPlayer = 0;
        game.inning = game.inning + 1;
        if (game.inning > game.innings) {
            game.finished = true;
            game.winners = topPlayers(game.players);
        }
    }
    return { runs: runs };
}