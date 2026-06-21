// Que NO - 1
function calculateDifference(a1, a2) {
    // if ([a1, a2].some(value => 
    //     (typeof value !== "number")
    // )) {
    //     return "Invalid";
    // }
    if (typeof a1 !== "number" || typeof a2 !== "number") {
        return "Invalid";
    }
    return a1 - a2;
}

console.log(calculateDifference(5,3));
console.log(calculateDifference(5,"3"));

// Que NO - 2
function isOdd(a1) {
    if (a1%2===1) {
        return "odd"
    }
    return "no"
}
console.log(isOdd(3));
