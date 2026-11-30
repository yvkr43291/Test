// Print Max / Min value in given Array
let arr = [10, 50, 40, 20, 30, 60, 90, 80, 70, 20, 10]
let max = arr[0];
let min = arr[0];

for (let i = 0; i <= arr.length; i++) {
    if (arr[i] > max) {
        max = arr[i];
    }
    if (arr[i] < min) {
        min = arr[i];
    }
}

console.log("Print Max value is " + max);
console.log("Print Max value is " + min);