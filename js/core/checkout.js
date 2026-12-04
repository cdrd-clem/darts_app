// Suggestion de sortie pour le 301 / 501 : aucune dépendance à la page.
//
// findCheckout(remaining, dartsLeft, doubleOut) renvoie la meilleure façon de finir
// avec au plus "dartsLeft" fléchettes, sous la forme [[numéro, multiplicateur], ...],
// ou null si aucune sortie n'est possible.
//
// Choix de la combinaison :
//   1. le moins de fléchettes possible
//   2. pas de double au milieu de la volée si on peut l'éviter
//   3. le double final le plus confortable (D20, D16, D8...)
//   4. les premières fléchettes les plus fortes (T20, T19...)

// Toutes les fléchettes utiles : 1 à 20 en simple/double/triple, bull (25) et double bull
const ALL_DARTS = [];
for (let n = 1; n <= 20; n++) {
    ALL_DARTS.push([n, 1]);
    ALL_DARTS.push([n, 2]);
    ALL_DARTS.push([n, 3]);
}
ALL_DARTS.push([25, 1]);
ALL_DARTS.push([25, 2]);

// Les doubles de sortie, du plus confortable au moins confortable
const DOUBLE_PREFERENCE = [20, 16, 8, 10, 12, 18, 4, 14, 6, 2, 1, 3, 5, 7, 9, 11, 13, 15, 17, 19, 25];

function value(dart) {
    return dart[0] * dart[1];
}

// Toutes les combinaisons de exactement "count" fléchettes qui font "remaining" pile
function candidates(remaining, count, doubleOut) {
    const results = [];

    function walk(left, soFar) {
        const dartsToPlay = count - soFar.length;
        if (dartsToPlay === 1) {
            for (const dart of ALL_DARTS) {
                if (value(dart) === left && (!doubleOut || dart[1] === 2)) {
                    results.push([...soFar, dart]);
                }
            }
            return;
        }
        for (const dart of ALL_DARTS) {
            if (value(dart) < left) {
                walk(left - value(dart), [...soFar, dart]);
            }
        }
    }

    walk(remaining, []);
    return results;
}

function lastRank(combo, doubleOut) {
    const last = combo[combo.length - 1];
    if (doubleOut) {
        return DOUBLE_PREFERENCE.indexOf(last[0]);
    }
    return last[1]; // sans double-out : simple d'abord, puis double, puis triple
}

function middleDoubles(combo) {
    let count = 0;
    for (let i = 0; i < combo.length - 1; i++) {
        if (combo[i][1] === 2) {
            count++;
        }
    }
    return count;
}

// Renvoie un nombre négatif si a est meilleure que b
function compare(a, b, doubleOut) {
    const doublesA = middleDoubles(a);
    const doublesB = middleDoubles(b);
    if (doublesA !== doublesB) {
        return doublesA - doublesB;
    }

    const rankA = lastRank(a, doubleOut);
    const rankB = lastRank(b, doubleOut);
    if (rankA !== rankB) {
        return rankA - rankB;
    }

    for (let i = 0; i < a.length - 1; i++) {
        if (value(a[i]) !== value(b[i])) {
            return value(b[i]) - value(a[i]); // la plus forte d'abord
        }
    }
    return 0;
}

export function findCheckout(remaining, dartsLeft, doubleOut) {
    if (remaining <= 0 || dartsLeft <= 0) {
        return null;
    }

    for (let count = 1; count <= dartsLeft; count++) {
        const list = candidates(remaining, count, doubleOut);
        if (list.length > 0) {
            list.sort((a, b) => compare(a, b, doubleOut));
            return list[0];
        }
    }
    return null;
}