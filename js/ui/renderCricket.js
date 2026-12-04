function marksSymbol(count) {
    if (count === 0) {
        return "";
    }
    if (count === 1) {
        return "/";
    }
    if (count === 2) {
        return "X";
    }
    if (count === 3) {
        return "ⓧ";
    }
}

//construire le tableau dans la page
export function renderCricket(game) {
    const container = document.getElementById("cricket");
    container.innerHTML = "";
    
    const table = document.createElement("table");
    
    //Ligne d'en-tête | joueur 1 | joueur 2 ...
    const header = document.createElement("tr");
    header.appendChild(document.createElement("th"));
    for (const player of game.players) {
        const th = document.createElement("th");
        th.textContent = player.name;
        header.appendChild(th);
    }
    table.appendChild(header);
    
    // une ligne par numéro
    // une ligne par numéro
    for (const n of game.numbers) {
        const tr = document.createElement("tr");
        // la celulle du numéro
        const labelCell = document.createElement("td");
        if (n === 25) {
            labelCell.textContent = "Bull";
        } else {
            labelCell.textContent = n;
        }
        tr.appendChild(labelCell);
        
        for (const player of game.players) {
            const cell = document.createElement("td");
            cell.textContent = marksSymbol(player.marks[n]);
            tr.appendChild(cell);
        }
        
        table.appendChild(tr);
    }
    
    
    // ligne des points
    const pointsRow = document.createElement("tr");
    const pointsCell = document.createElement("td");
    pointsCell.textContent = "Points";
    pointsRow.appendChild(pointsCell);
    
    for (const player of game.players) {
        const cell = document.createElement("td");
        cell.textContent = player.points;
        pointsRow.appendChild(cell);
    }
    table.appendChild(pointsRow);
    
    container.appendChild(table);
    
    //Au tour de
    const turn = document.getElementById("cricketTurn");
    if(game.finished){
        turn.textContent = "";
    } else {
        turn.textContent = `Au tour de ${game.players[game.currentPlayer].name}`;
    }
    
    //Affiche le gagnant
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