
//Print Max value in Array
/* let Arr = [10,50,40,20,30,60,90,80,70,20,10]
let Max = Arr[0];
for (let i=1; i<=Arr.length; i++){
    if (Arr[i] > Max )
    {
        Max= Arr[i];
        
    }
}
console.log("print Max value:" + Max); */

/* let Arr = [10,50,40,20,30,60,90,80,70,20,10]
let Min = Arr[0];

for (i=1; i<=Arr.length; i++){
    if(Min > Arr[i]) {
        Min = Arr[i];
    }
}

console.log("Print Min value is:" + Min); */

/* let arr = [10,50,40,20,30,60,90,80,70,20,10]
let max = arr[0];
let min = arr[0];

for (let i=0; i<= arr.length; i++){
    if (arr[i] > max) {
        max = arr[i];
    }
    if (arr[i] < min) {
        min = arr[i];
    }
}

console.log("Print Max value is " + max);
console.log("Print Max value is " + min); */

/* let arr = [90,50,40,20,30,60,90,80,70,20,10]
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
console.log("print Max value:" + secondmax); */

/* let arr = [90, 50, 40, 20, 30, 60, 90, 80, 70, 20, 10]
let search;
function present(search) {
    for (let i = 0; i < arr.length; i++) {
        if (search === arr[i]) {
            return console.log("return index value is " + i);
        }
    }
    return console.log("return index value is " + "-1");

}

present(20); */

/* let arr = [20, 50, 10, 40, 90, 10];
let search;
function duplicate(search) {

    for (let i = 0; i < arr.length; i++) {
        for (let j = i + 1; j < arr.length; j++) {
            if (arr[i] === search && arr[j] === search) {
                return console.log(true);
            }
        }
    }
    return console.log(false);
}

duplicate(10); */



let Arr = [10, 20, 30, 40, 50,50, 5];

    /* let revArr = Arr.reverse()
    console.log(revArr);
let dup = Arr.filter((item, index) => Arr.indexOf(item) !== index);
console.log(dup);

let max = Math.max(...Arr);
console.log(max);

for (let i = 0; i < Arr.length; i++) {
    if(Arr[i] % 2 === 0){
        console.log("number is even" + " " +Arr[i]);

    }else
        console.log("number is odd" + " " +Arr[i]);
} */

let remove = [new Set(Arr)];
console.log(remove);

let str = "Hello World";
console.log(str.length);


