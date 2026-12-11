/* let a = 10;
let b =a;
b=200;
console.log(a,b); // Output: 10 200
 */

/* let a = [1,2,3,4,5];
let b = [...a];
b[0] = 100;
console.log(a,b); // Output: [ 1, 2, 3, 4, 5 ] [ 1, 2, 3, 4, 5 ] */

function modify(...a){
    a[0] = 1000;
}

let x = [1, 3]
modify(x)
console.log(x);

/*  function modify(x){
     x=a;    
 }

 let a = 20;
 modify(a);
 console.log(a); */