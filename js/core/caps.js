import {
    contractNumber, contractMultiplier, contract57,
    contractSuite, contractColor, contractNeighbors, contractDiagonal
} from "./contracts.js";

export const CONTRACTS = [
    {name : "20", play: (capital, darts) => contractNumber(capital, darts, 20)},
    {name : "Couleur", play: (capital, darts) => contractColor(capital, darts)},
    {name : "19", play: (capital, darts) => contractNumber(capital, darts, 19)},
    {name : "Suite", play: (capital, darts) => contractSuite(capital, darts)},
    {name : "18", play: (capital, darts) => contractNumber(capital, darts, 18)},
    {name : "Triple", play: (capital, darts) => contractMultiplier(capital, darts, 3)},
    {name : "17", play: (capital, darts) => contractNumber(capital, darts, 17)},
    {name : "57 points", play: (capital, darts) => contract57(capital, darts)},
    {name : "16", play: (capital, darts) => contractNumber(capital, darts, 16)},
    {name : "Double", play: (capital, darts) => contractMultiplier(capital, darts, 2)},
    {name : "15", play: (capital, darts) => contractNumber(capital, darts, 15)},
    {name : "Côte à côte", play: (capital, darts) => contractNeighbors(capital, darts)},
    {name : "14", play: (capital, darts) => contractNumber(capital, darts, 14)},
    {name : "Diagonale", play: (capital, darts) => contractDiagonal(capital, darts)},
    {name : "13", play: (capital, darts) => contractNumber(capital, darts, 13)},
    {name : "Bull", play: (capital, darts) => contractNumber(capital, darts, 25)}
];

export function playContract (index, capital, darts){
    return CONTRACTS[index].play(capital, darts)
}
