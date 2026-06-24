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

// console.log(calculateDifference(5,3));
// console.log(calculateDifference(5,"3"));

// Que NO - 2
function isOdd(a1) {
    if (a1%2===1) {
        return "odd"
    }
    return "no"
}
console.log(isOdd(3));

// Que NO - 3
function findMin(arr) {
    let num = arr[0];
    for (let i = 0; i < arr.length; i++) {
      if (arr[i] < num) {
        num = arr[i]
      }  
    }
    return num;
}

const arrNum = [2,3,1,34,5,6,];
// console.log(findMin(arrNum));


// Que NO - 4
function filterEvenNumbers(arr) {
    let evenNum = [];
    for (let i = 0; i < arr.length; i++) {
       if (arr[i]%2===0) {
        evenNum.push(arr[i])
       }
    }
    return evenNum;
}

const mathNum = [1,2,3,4,5,6];
// console.log(filterEvenNumbers(mathNum));


// Que NO - 5
function sortArrayDescending(numbers) {
    return [...numbers].sort((a, b) => b - a);
}

const digit = [65,3,45,2,8,6,5]
// console.log(sortArrayDescending(digit));

// Que NO - 6
function lowercaseFirstLetter(text) {
    let fl =  text.slice(0,1).toLowerCase();
    let leftOver = text.slice(1);
    let fullString = fl.concat("", leftOver)
    return fullString;
}
// console.log(lowercaseFirstLetter("Bayzid"));

// Que NO - 7
function findAverage(arr) {
    let total = 0;
    for (let i = 0; i < arr.length; i++) {
        total += arr[i]
    }
    let average = total/arr.length;
    return average;
}
// console.log(findAverage([1,2,3,4]));

// Que NO - 8
function isLeapYear(year) {
    if (year % 400 === 0) {
        return true;
    } else if (year % 100 === 0) {
        return false;
    } else if (year % 4 === 0) {
        return true;
    } else {
        return false;
    }
}

console.log(isLeapYear(2024)); // true
console.log(isLeapYear(2023)); // false