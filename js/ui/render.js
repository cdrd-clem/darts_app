import { CONTRACTS } from "../core/caps.js";
import { getWinners } from "../core/game.js";


export function render(game) {
    // 1. Le titre : quel contrat est en cours ?
    const contractTitle = document.getElementById("contract");
    if (game.finished) {
        contractTitle.textContent = "Partie terminée" ;
    } else if (game.round === 0) {
        contractTitle.textContent = "Premier tour : Le capital";
    } else {
        contractTitle.textContent = CONTRACTS[game.round-1].name;
    }
    
    // A qui le tour ? 
    const turn = document.getElementById("turn");
    if(game.finished){
        turn.textContent = "";
    } else {
        turn.textContent = `Au tour de ${game.players[game.currentPlayer].name}`;
    }
    
    // 2. La liste des joueurs
    const list = document.getElementById("players");
    list.innerHTML = "";                    // on vide la liste avant de la remplir
    
    for (let i = 0; i < game.players.length; i++){
        const player = game.players[i];
        const li = document.createElement("li");
        
        let text = `${player.name} : ${player.capital}`;
        if (player.lastVolley && (game.finished || game.currentPlayer !== i)){
            text = text + ` (last round : ${player.lastVolley})`;
        }
        li.textContent = text;
        list.appendChild(li);
        if (!game.finished && i === game.currentPlayer) {
            li.classList.add("current");
        }
    }
    
    //3. afficher le gagnant
    const winnerText = document.getElementById("winner");
    if (game.finished){
        const winners = getWinners(game);
        if(winners.length === 1){
            winnerText.textContent = `Le Gagnant est : ${winners.join(", ")}`
        } else {
            winnerText.textContent = "Egalité"
        }
    } else {
        winnerText.textContent = ""
    }
}

