// Moteur du 301 / 501 : aucune dépendance à la page.
// Règles : on part de startScore et on descend jusqu'à 0 pile.
// - Dépasser 0 = "bust" : la volée est annulée, le score revient à celui d'avant la volée.
// - Avec doubleOut : il faut finir sur un double (le double bull compte), et rester à 1 est un bust.

export function createX01Game(names, startScore, doubleOut) {
    const players = [];
    for (const name of names) {
        players.push({ name: name, score: startScore, lastVolley: "" });
    }
    return {
        players: players,
        startScore: startScore,
        doubleOut: doubleOut,
        currentPlayer: 0,
        finished: false,
        winner: null,
    };
}

// Évalue une volée SANS modifier la partie.
// Renvoie { status: "ok" | "bust" | "win", remaining }
export function evaluateVolley(game, darts) {
    const start = game.players[game.currentPlayer].score;
    let remaining = start;

    for (const dart of darts) {
        const number = dart[0];
        const multiplier = dart[1];
        remaining = remaining - number * multiplier;

        if (remaining < 0) {
            return { status: "bust", remaining: start };
        }
        if (game.doubleOut && remaining === 1) {
            return { status: "bust", remaining: start };
        }
        if (remaining === 0) {
            if (game.doubleOut && multiplier !== 2) {
                return { status: "bust", remaining: start };
            }
            return { status: "win", remaining: 0 };
        }
    }

    return { status: "ok", remaining: remaining };
}

// Joue la volée : met à jour le score, passe au joueur suivant ou termine la partie.
// Renvoie le résultat de evaluateVolley (pratique pour afficher "bust").
export function playX01Volley(game, darts) {
    if (game.finished) {
        throw new Error("La partie est terminée.");
    }

    const player = game.players[game.currentPlayer];
    const result = evaluateVolley(game, darts);
    player.score = result.remaining;

    if (result.status === "win") {
        game.finished = true;
        game.winner = player.name;
        return result;
    }

    game.currentPlayer = game.currentPlayer + 1;
    if (game.currentPlayer >= game.players.length) {
        game.currentPlayer = 0;
    }
    return result;
}