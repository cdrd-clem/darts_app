export function formatDart(number, multiplier) {
    if (number === 25) {
        if (multiplier === 1) {
            return "Bull";
        }
        if (multiplier === 2) {
            return "Double Bull";
        }
    }
    if (number === 0) {
        return "Manqué";
    }
    if (multiplier === 1) {
        return `${number}`;
    }
    if (multiplier === 2) {
        return `D${number}`;
    }
    if (multiplier === 3) {
        return `T${number}`;
    }
}
