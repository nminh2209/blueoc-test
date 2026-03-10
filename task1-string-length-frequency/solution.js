// find strings with most common length

function findMostFrequentLength(arr) {
    // create object to store length counts
    var counts = {};
    
    // loop through array and count how many times each length appears
    for (var i = 0; i < arr.length; i++) {
        var len = arr[i].length;
        // if we haven't seen this length before, set it to 1
        if (counts[len] == undefined) {
            counts[len] = 1;
        } else {
            // otherwise add 1 to the count
            counts[len] = counts[len] + 1;
        }
    }
    
    // now find the highest count
    var max = 0;
    for (var key in counts) {
        if (counts[key] > max) {
            max = counts[key];
        }
    }
    
    // find which length has the max count
    var targetLength = 0;
    for (var key in counts) {
        if (counts[key] == max) {
            targetLength = key;
        }
    }
    
    // go through original array and collect all strings with that length
    var results = [];
    for (var i = 0; i < arr.length; i++) {
        if (arr[i].length == targetLength) {
            results.push(arr[i]);
        }
    }
    
    return results;
}

// testing
console.log("Test 1:");
var input1 = ['a', 'ab', 'abc', 'cd', 'def', 'gh'];
console.log("input:", input1);
var output1 = findMostFrequentLength(input1);
console.log("output:", output1);
console.log("");

console.log("Test 2:");
var input2 = ['hello', 'world', 'foo', 'bar', 'test'];
console.log("input:", input2);
console.log("output:", findMostFrequentLength(input2));
console.log("");

console.log("Test 3:");
var input3 = ['a', 'bb', 'ccc', 'dddd'];
console.log("input:", input3);
console.log("output:", findMostFrequentLength(input3));
console.log("");

console.log("Test 4:");
var input4 = ['apple', 'banana', 'cat', 'dog', 'elephant'];
console.log("input:", input4);
console.log("output:", findMostFrequentLength(input4));
console.log("");

console.log("Test 5:");
var input5 = ['', 'a', '', 'ab', ''];
console.log("input:", input5);
console.log("output:", findMostFrequentLength(input5));
