export function createCricketGame(names,numbers){
    const players =[];
    for (const name of names){
        const marks ={};
        for (const n of numbers){
            marks[n]=0
        }
        players.push({name: name, marks: marks, points: 0})
    }
    return{
        players: players,
        numbers: numbers,
        currentPlayer: 0,
        finished: false,
        winner: null
    }
}