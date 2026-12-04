// Moteur d'Around the Clock : aucune dépendance à la page.
// Il faut toucher 1, 2, 3... jusqu'à 20, puis le Bull, dans l'ordre.
// Le premier qui touche le Bull a gagné.
// Option "jump" : un double fait avancer de 2 numéros, un triple de 3
// (on ne dépasse jamais le Bull : il faut toujours le toucher pour gagner).

export const SEQUENCE = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 25];
const LAST = SEQUENCE.length - 1; // position du Bull

export function createClockGame(names, jump) {
    const players = [];
    for (const name of names) {
        players.push({ name: name, position: 0, lastVolley: "" });
    }
    return {
        players: players,
        jump: jump,
        currentPlayer: 0,
        finished: false,
        winner: null,
    };
}

// Le numéro à toucher quand on est à cette position
export function clockTarget(position) {
    return SEQUENCE[position];
}

// Évalue une volée SANS modifier la partie.
// Renvoie { position, won } : la position du joueur après ces fléchettes.
export function evaluateClockVolley(game, darts) {
    let position = game.players[game.currentPlayer].position;
    let won = false;

    for (const dart of darts) {
        if (dart[0] !== SEQUENCE[position]) {
            continue;
        }
        if (position === LAST) {
            won = true;
            break;
        }
        let step = 1;
        if (game.jump) {
            step = dart[1];
        }
        position = Math.min(position + step, LAST);
    }

    return { position: position, won: won };
}

// Joue la volée : avance le joueur, passe au suivant ou termine la partie.
export function playClockVolley(game, darts) {
    if (game.finished) {
        throw new Error("La partie est terminée.");
    }

    const player = game.players[game.currentPlayer];
    const result = evaluateClockVolley(game, darts);
    player.position = result.position;

    if (result.won) {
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