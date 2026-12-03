import { dartScore, roundScore } from "./dart.js";
import { BOARD, dartColor } from "./board.js";

export function contractNumber(capital, darts, target){
    let somme = 0;
    let trouve = false;
    for (const dart of darts){
        if (dart[0] === target) {
            somme = dartScore(dart[0], dart[1]) + somme;
            trouve = true;
        }
    }
    if (trouve){
        return capital + somme;
    }
    return Math.ceil(capital / 2);
}

export function contractMultiplier(capital, darts, multiplier){
    let somme = 0;
    let trouve = false;
    for (const dart of darts){
        if(dart[1] === multiplier){
            somme = dartScore(dart[0],dart[1]) + somme;
            trouve = true;
        }
    }
    if (trouve){
        return capital + somme;
    }
    return Math.ceil(capital / 2);
}

export function contract57(capital,darts){
    const total = roundScore(darts);
    if (total === 57){
        return capital + 57;
    }
    return Math.ceil(capital/2);
}

export function contractSuite(capital,darts){
    const numeros = [];
    numeros.push(darts[0][0]);
    numeros.push(darts[1][0]);
    numeros.push(darts[2][0]);
    numeros.sort((a,b)=>a-b);
    if (numeros[0] > 0 && numeros[1] === numeros[0]+1 && numeros[2] === numeros[1]+1){
        return capital + roundScore(darts);
    }
    return Math.ceil(capital/2);
}



export function contractColor(capital,darts){
    const c1 = dartColor(darts[0][0], darts[0][1]);
    const c2 = dartColor(darts[1][0], darts[1][1]);
    const c3 = dartColor(darts[2][0], darts[2][1]);
    if (c1 === c2 && c1 === c3 && c1 !== null){
        return capital + roundScore(darts);
    }
    return Math.ceil(capital/2);
}

export function contractNeighbors(capital,darts){
    const positions =[];
    for (const dart of darts) {
    positions.push(BOARD.indexOf(dart[0]));
    }
    positions.sort((a,b)=>a-b);
    // aucun manqué ni bull la plus petite position doit etre 0
    const toutSurLaCible = positions[0] >=0;
    // 3 cas valides
    const cas1 = positions[1] === positions[0] + 1 && positions[2] === positions[1] + 1;
    const cas2 = positions[0] === 0 && positions[1] === 1 && positions[2]===19;
    const cas3 = positions[0] === 0 && positions[1] === 18 && positions[2]===19;
    if (toutSurLaCible && (cas1 || cas2 || cas3)){
        return capital + roundScore(darts);
    }
    return Math.ceil(capital/2);
}

export function contractDiagonal(capital, darts) {
    let nbBulls = 0;
    const positions = [];
    for (const dart of darts) {
        if (dart[0] === 25) {
            nbBulls = nbBulls + 1;
        } else {
            positions.push(BOARD.indexOf(dart[0]));
        }
    }

    // réussi si : un seul bull, les deux autres sur la cible, et opposées
    const reussi = nbBulls === 1 && 
        positions[0] >=0 &&
        positions[1] >= 0 &&
        Math.abs(positions[0] - positions[1]) === 10;
    if (reussi) {
        return capital + roundScore(darts);
    }
    return Math.ceil(capital / 2);
}