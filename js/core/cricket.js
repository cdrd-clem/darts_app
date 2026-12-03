export function createCricketGame(names, numbers) {
    const players = [];
    for (const name of names) {
        const marks = {};
        for (const n of numbers) {
            marks[n] = 0
        }
        players.push({ name: name, marks: marks, points: 0 })
    }
    return {
        players: players,
        numbers: numbers,
        currentPlayer: 0,
        finished: false,
        winner: null
    }
}

function opponentsOpen(game, number) {
    for (let i = 0; i < game.players.length; i++) {
        if (game.currentPlayer !== i && game.players[i].marks[number] < 3) {
            return true;
        }
    }
    return false;
}

export function applyDart(game, number, multiplier) {
    if (!game.numbers.includes(number)) {
        return;
    }
    const player = game.players[game.currentPlayer];
    const missing = 3 - player.marks[number];          // peut valoir 0 si déjà fermé
    const closing = Math.min(multiplier, missing);     // touches qui servent à fermer
    const extra = multiplier - closing;                // touches en trop
    // 1. ajouter closing aux touches du joueur
    player.marks[number] = player.marks[number] + closing;
    // 2. si extra est positif ET opponentsOpen(game, number) : ajouter extra * number aux points
    if(extra > 0 && opponentsOpen(game, number)){
        player.points = player.points +  extra * number;
    }
}

function hasClosedAll(player, numbers){
    for (const n of numbers){
        if(player.marks[n] < 3){
            return false;
        }
    }
    return true;
}

export function currentPlayerWins(game){
    const player = game.players[game.currentPlayer];
    if (!hasClosedAll(player, game.numbers)){
        return false;
    }
    for (const other of game.players){
        if (other.points > player.points){
            return false;
        }
    }
    return true;
}

export function playCricketVolley(game, darts){
    if (game.finished){
        throw new Error("La partie est terminée.");
    }
    //Appliquer les flechettes au joueur courant
    for (const dart of darts){
        applyDart(game, dart[0], dart[1]);
    }
    // le joueur courant a-t-il gagné ? 
    if (currentPlayerWins(game)){
        game.finished = true;
        game.winner = game.players[game.currentPlayer].name;
        return;
    }

    //Si non, le joueur suivant
    game.currentPlayer = game.currentPlayer + 1;
    if ( game.currentPlayer >= game.players.length){
        game.currentPlayer = 0 ;
        
    }

}

