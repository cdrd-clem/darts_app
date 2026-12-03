export const BOARD = [20, 1, 18, 4, 13, 6, 10, 15, 2, 17, 3, 19, 7, 16, 8, 11, 14, 9, 12, 5];

export function dartColor(number, multiplier){
    //Manqué renvoi null
    if (number ===0){
        return null;
    }
    // Bull verti si simple et rouge si double
    if(number === 25){
        if(multiplier === 2){
            return "rouge";
        }
        return "vert";
    }
    //Position du numéro sur la cible paire ? 
    const position = BOARD.indexOf(number);
    const estPaire = position %2 === 0;

    //simple : noire si position pair sinon creme
    if(multiplier === 1){
        if(estPaire){
            return "noir";
        }
        return "creme";
    }
    
    //souble ou triple : "rouge" si position paire sinon "vert"
    if (multiplier >1){
        if(estPaire){
            return "rouge";
        }
        return "vert";
    }
}