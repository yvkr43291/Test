
//print second max value in given Array

let arr = [90,50,40,20,30,60,90,80,70,20,10]
let Max = arr[0];
let secondmax = -Infinity;
for (let i=1; i<=arr.length; i++){
    if (arr[i] > Max )
    {
        secondmax = Max;
        Max = arr[i];
    }
    else if (arr[i] > secondmax && arr[i] < Max) {
        secondmax = arr[i];
    }
}
console.log("print Max value:" + secondmax);