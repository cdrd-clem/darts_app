// Utilitaire commun à Shanghai et Baseball.

// Renvoie les noms des joueurs qui ont le meilleur score (plusieurs en cas d'égalité).
export function topPlayers(players) {
    let best = players[0].score;
    for (const player of players) {
        if (player.score > best) {
            best = player.score;
        }
    }

    const names = [];
    for (const player of players) {
        if (player.score === best) {
            names.push(player.name);
        }
    }
    return names;
}