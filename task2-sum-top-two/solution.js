// sum of 2 largest numbers

function sumTopTwo(arr) {
    // need at least 2 numbers
    if (arr.length < 2) {
        return null;
    }
    
    // first find the biggest number
    var biggest = arr[0];
    for (var i = 0; i < arr.length; i++) {
        if (arr[i] > biggest) {
            biggest = arr[i];
        }
    }
    
    // then find second biggest number
    // start with first element
    var secondBiggest = arr[0];
    for (var i = 0; i < arr.length; i++) {
        // skip the biggest number
        if (arr[i] != biggest) {
            // check if this number is bigger than current secondBiggest
            if (arr[i] > secondBiggest || secondBiggest == biggest) {
                secondBiggest = arr[i];
            }
        }
    }
    
    // add them together and return
    return biggest + secondBiggest;
}

// tests
console.log("Test 1:");
var arr1 = [1, 4, 2, 3, 5];
console.log("input:", arr1);
console.log("result:", sumTopTwo(arr1));
console.log("(should be 9)");
console.log("");

console.log("Test 2:");
var arr2 = [10, 20, 30, 40, 50];
console.log("input:", arr2);
console.log("result:", sumTopTwo(arr2));
console.log("");

console.log("Test 3:");
var arr3 = [5, 5, 5, 5];
console.log("input:", arr3);
console.log("result:", sumTopTwo(arr3));
console.log("");

console.log("Test 4:");
var arr4 = [-1, -5, -3, -2];
console.log("input:", arr4);
console.log("result:", sumTopTwo(arr4));
console.log("");

console.log("Test 5:");
var arr5 = [100, 1];
console.log("input:", arr5);
console.log("result:", sumTopTwo(arr5));
console.log("");

console.log("Test 6:");
var arr6 = [7];
console.log("input:", arr6);
console.log("result:", sumTopTwo(arr6));
