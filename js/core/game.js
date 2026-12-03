import { roundScore } from "./dart.js";
import { CONTRACTS , playContract} from "./caps.js";

export function createGame(names) {
    const players = [];
    for (const name of names) {
        players.push({ name: name, capital: 0 });
    }
    return {
        players: players,
        round: 0,
        currentPlayer: 0,
        finished: false
    };
}

export function playVolley(game, darts){
    if (game.finished){
        throw new Error("La partie est terminée.");
    }
    const player = game.players[game.currentPlayer];
    if (game.round === 0) {
        player.capital = roundScore(darts);
    } else {
        player.capital = playContract(game.round-1,player.capital,darts);
    }

    game.currentPlayer = game.currentPlayer + 1;
    if (game.currentPlayer >= game.players.length){
        game.currentPlayer = 0;
        game.round = game.round + 1;
        if (game.round > CONTRACTS.length){
            game.finished = true;
        }
    }
}

export function getWinners(game) {
    let best = 0;                      
    for (const player of game.players) {
        if (player.capital > best) {
            best = player.capital;
        }
    }

    const winners = [];
    for (const player of game.players) {
        if (player.capital === best) {
            winners.push(player.name);
        }
    }
    return winners;
}
