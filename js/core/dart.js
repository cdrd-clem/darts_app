export function dartScore(number, multiplier) {
    if (number === 25 && multiplier === 3) {
        throw new Error("Triple Bull n'est pas possible");
    }
    const numberValide = number === 0 || (number >=1 && number <=20) || number === 25;
    if (!numberValide) {
        throw new Error("Numero fléchette invalide");
    }
    const multiplierValide = multiplier === 1 || multiplier === 2 || multiplier === 3; 
    if (!multiplierValide) {
        throw new Error("Multiplicateur invalide");
    }
    return number * multiplier;
}

export function roundScore(darts){
    let total = 0
    for (const dart of darts){
        total = total+dartScore(dart[0], dart[1]);
    }
    return total;
}

