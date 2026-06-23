function findMaxManual(arr) {
    if (arr.length === 0) return null;

    let max = arr[0]; // il prond le premiere numero dans le tableau le plus grand
    
    for (let i = 1; i < arr.length; i++) {
        // il va passer par les cas au tableau par 1
        if (arr[i] > max) {
            max = arr[i]; // on va trouver le plus grand numero
        }
    }
    return max;
}

function findMinManual(arr) {
    if (arr.length === 0) return null;

    let min = arr[0]; // Start by assuming the first number is the smallest
    
    for (let i = 1; i < arr.length; i++) {
        if (arr[i] < min) {
            min = arr[i]; // Update min if a smaller number is found
        }
    }
    return min;
}