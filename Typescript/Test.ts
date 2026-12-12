
// TypeScript code with type annotations
const age: Number = 42;
console.log(age);
const c: Boolean = true;
console.log(c);

let a=10;  // TypeScript code with type inference
console.log(a);

let z: any = 20;
z= "Hello";  // z can be assigned a string because its type is 'any'
console.log(z);

let y: number | string = 30;  // Union type
y = "Hello union type";
console.log(y);

type name= string;  // Type alias
let myName: name = "John Doe";
let lname: name = "Smith";
console.log(myName);
console.log(lname);

type person = any
let john: person = "sam";
console.log(john);

let arr: number[] = [1, 2, 3, 4, 5];  // Array type
console.log(arr);

let arr1: any[] = ["apple", "banana", 125];  // Generic array type
console.log(arr1);

let t: readonly [string, number] = ["Hello", 42];  // Tuple is a fixed-length array with specified types
console.log(t);


