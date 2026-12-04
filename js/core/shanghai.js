// Moteur du Shanghai : aucune dépendance à la page.
// Au tour N, la cible est le numéro N. On marque la valeur (numéro x multiplicateur)
// des fléchettes qui touchent la cible. Un simple, un double et un triple de la cible
// dans la même volée font un "Shanghai" : victoire immédiate.
// À la fin des tours, le meilleur score gagne (égalité possible).

import { topPlayers } from "./ranking.js";

export function createShanghaiGame(names, rounds) {
    const players = [];
    for (const name of names) {
        players.push({ name: name, score: 0, lastVolley: "" });
    }
    return {
        players: players,
        rounds: rounds,
        round: 1,
        currentPlayer: 0,
        finished: false,
        winners: [],
        shanghai: false,
    };
}

// Calcule le résultat d'une volée SANS modifier la partie.
export function evaluateShanghaiVolley(game, darts) {
    const target = game.round;
    let points = 0;
    let hasSingle = false;
    let hasDouble = false;
    let hasTriple = false;

    for (const dart of darts) {
        if (dart[0] === target) {
            points = points + dart[0] * dart[1];
            if (dart[1] === 1) {
                hasSingle = true;
            }
            if (dart[1] === 2) {
                hasDouble = true;
            }
            if (dart[1] === 3) {
                hasTriple = true;
            }
        }
    }

    return { points: points, shanghai: hasSingle && hasDouble && hasTriple };
}

// Joue la volée : ajoute les points, passe au joueur suivant ou termine la partie.
export function playShanghaiVolley(game, darts) {
    if (game.finished) {
        throw new Error("La partie est terminée.");
    }

    const player = game.players[game.currentPlayer];
    const result = evaluateShanghaiVolley(game, darts);
    player.score = player.score + result.points;

    if (result.shanghai) {
        game.finished = true;
        game.shanghai = true;
        game.winners = [player.name];
        return result;
    }

    game.currentPlayer = game.currentPlayer + 1;
    if (game.currentPlayer >= game.players.length) {
        game.currentPlayer = 0;
        game.round = game.round + 1;
        if (game.round > game.rounds) {
            game.finished = true;
            game.winners = topPlayers(game.players);
        }
    }
    return result;
}