// Les trois modes "simples" : chacun branche son moteur sur l'écran commun simpleGame.js.

import { createClockGame, evaluateClockVolley, playClockVolley, clockTarget } from "../core/clock.js";
import { createShanghaiGame, playShanghaiVolley } from "../core/shanghai.js";
import { createBaseballGame, playBaseballVolley } from "../core/baseball.js";
import { startSimpleGame } from "./simpleGame.js";

// 25 s'affiche "Bull"
function targetLabel(position) {
    const target = clockTarget(position);
    if (target === 25) {
        return "Bull";
    }
    return String(target);
}

// ---------- Around the Clock ----------
export function startClock(names, jump) {
    const game = createClockGame(names, jump);

    let title = "Around the Clock";
    if (jump) {
        title = title + " (sauts)";
    }

    return startSimpleGame({
        title: title,
        game: game,
        play: (darts) => playClockVolley(game, darts),
        // la volée s'arrête dès que le Bull est touché
        isVolleyOver: (darts) => darts.length === 3 || evaluateClockVolley(game, darts).won,
        // la cible tient compte des fléchettes déjà lancées dans la volée
        infoText: (darts) => {
            const state = evaluateClockVolley(game, darts);
            return `Cible : ${targetLabel(state.position)}`;
        },
        playerText: (player) => `${player.name} : vise le ${targetLabel(player.position)}`,
        winners: () => [game.winner],
    });
}

// ---------- Shanghai ----------
export function startShanghai(names, rounds) {
    const game = createShanghaiGame(names, rounds);

    return startSimpleGame({
        title: `Shanghai (${rounds} tours)`,
        game: game,
        play: (darts) => playShanghaiVolley(game, darts),
        infoText: () => `Tour ${game.round} / ${game.rounds} : cible ${game.round}`,
        playerText: (player) => `${player.name} : ${player.score} pts`,
        resultNote: (result) => (result.shanghai ? "SHANGHAI !" : ""),
        winners: () => game.winners,
    });
}

// ---------- Baseball ----------
export function startBaseball(names, innings) {
    const game = createBaseballGame(names, innings);

    return startSimpleGame({
        title: `Baseball (${innings} manches)`,
        game: game,
        play: (darts) => playBaseballVolley(game, darts),
        infoText: () => `Manche ${game.inning} / ${game.innings} : cible ${game.inning}`,
        playerText: (player) => `${player.name} : ${player.score} pts`,
        winners: () => game.winners,
    });
}