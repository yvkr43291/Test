export class Base {
    constructor() {
        console.log("Base class initialized");
    }

    hello() {  
        console.log("Hello from the Base class!"); 
    }
}

export function greet() {
    console.log("Hello from the Base module!");
}

export function func1() {
    console.log("this is func1");
}

function func2(){
    console.log("func2");    
}

export function func3(){
    func1();
    console.log("func3");
}