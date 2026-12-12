
(1) what is HTML, CSS, Javascript
html is a web based app. a html page is not a web app, it is a static page. and combination of tags, attributes, and values is called a markup language.
tag: combination of 1 or more attributes & values

css is a beautification of the web app. Inline css, internal css, external css

javascript to make any web app interactive and dynamic. It is a programming language that allows you to implement complex features on web pages, such as interactive forms, animations, and real-time updates.

=========================================
(2) what is browser
browser: in every browser have engines example: chrome have blink engine, firefox have gecko engine, safari have webkit engine

apart from this, browsers have rendering engine, javascript engine, networking engine, ui engine
==========================================
(3) What is Node js
nodejs: run time engine for javascript, it is built on v8 engine, it is used to run javascript outside the browser, it is used to build server side applications, it is used to build command line tools, it is used to build desktop applications, it is used to build mobile applications

v8 develpoped in c++ and it is used to run javascript outside the browser, it is used to build server side applications, it is used to build command line tools, it is used to build desktop applications, it is used to build mobile applications

run time env for js -> nodejs
===========================================
(4) What is node
node is where can we js prog: browser, vscode (IDE), notepad, sublime text, atom, webstorm, etc.
============================================
(5) What is var
var: named storage for data. It can hold different types of values such as numbers, strings, arrays, objects, etc. Variables are declared using the var keyword in JavaScript.

int a=10; String str="hello world"; float f=10.5;

syntax: var variableName = value;
======================================================
(6) What is data types
data type: what type of data a variable can hold. Common data types in JavaScript include:

primitives:

Number: represents numeric values (e.g., 10, 3.14)

String: represents sequences of characters (e.g., "hello", 'world')

Boolean: represents true or false values (e.g., true, false)

null: represents the intentional absence of any object value (e.g., null)

undefined: represents a variable that has been declared but has not yet been assigned a value (e.g., undefined)

bigint: represents whole numbers larger than 2^53 - 1 (e.g., 9007199254740991n)

symbol: represents a unique and immutable value that can be used as an identifier for object properties (e.g., Symbol('description'))

non primitives: arrays, objects, functions, etc.
==============================================
(7)difference between var let const
var is function scoped and hoisting (out of function of can use var)
let is block scoped and reassigned (out of function can't use let)
constant is not reasigned and block scoped
==============================================
(8) What are operators in javascript: 

arithmetic operators:
Addition (+)
Subtraction (-)
Multiplication (*)
Division (/)
Modulus (%)
Exponentiation (**)

assignment operators:
Assignment (=)
Addition assignment (+=)

comparison operators:
Equal to (==)
Not equal to (!=)

logical operators: && ||

bitwise operators: & | ^ ~ << >>

type operators: typeof, instanceof
type of - to show the data type of variable declared
instanceof - object is belongs to which class
======================================================
condtional statements: if, else if, else, switch, case, default
if: it gets executed when the condition is true syntax: if(condition){ //statements }

else: it gets executed when the condition is false syntax:
else{ //statements }

else if: this will be executed, when the condition is false, and act like a 1 more condition to check

else if(condition){ //statements }

notes:

in a program, we can have any number of if conditions
else block is not a mandatory

Iteration loops:
for loops: for, for...in, for...of for each

while loops: do...while, while

if: it gets executed when the condition is true syntax: if(condition){ //statements }

else: it gets executed when the condition is false syntax:
else{ //statements }

else if: this will be executed, when the condition is false, and act like a 1 more condition to check

else if(condition){ //statements }

notes:

in a program, we can have any number of if conditions
else block is not a mandatory
======================================================
// ternary operator

//assignmetn = (exp or condition) ? true value : false value

// iterational statements // if we want to repeat/exe same block of code multiple times then we use iterational statements // for, while, do while loop // for each, for of, for in

// for loop syntact

for(var initialization; condition; increment/decrement){ //block of code }

//while loop

var intialization while(condition){ //bloack //increment/decrement }

// do while loop

var intialization do { //bloack //increment/decrement }(condition)

// do while guarantees that it (block ) will be executed atleast once even though the condition is false

// break keyword, can be used to come out/break any loop 
//continue keyword, can used to skip the iteration

// i++, ++i if we use it individually, no effect // but, if we assign to other variables then we see the difference

// let j = i++; j=i; i = i + 1 we call it as a post increment i.e it will assign its value 1st then it will increment itself later // let j = ++i; i = i + 1; j=i we call it as pre incremet i.e it will increment itself 1st then it will assign its value
=============================================================



