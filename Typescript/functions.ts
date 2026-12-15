/* 
let sum = (a: number, b: number) => a + b;

console.log(sum(5, 10));

function fn(a:any, b: number|string): void{
    console.log("print addition is:" + (a+b))
}

fn(10,20);

function fn1(a: any, b: any): number{
    return a + b;
}

console.log("print addition is:" + fn1(20,20));

let kk: unknown = "basheer";
console.log((kk as string).toUpperCase()); 

 let aa : any = "10";

     console.log(aa.toUpperCase()); */

function sum(a: number, b:number, c?:number): number{
    a=20;
    b=20;
    return a+b;
}

//console.log(sum(10,20));

function sum1(a: number, b:number, c?:number): number{
    sum(10, 10, 10);
    if(c){
        return a+b+c;
    }
    return a+b;
}

console.log(sum1(10,20,30));


