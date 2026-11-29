assignment:

WAP to print an array in reverse order

let Arr = [10,20,30,"Rahman",40,50]
let result = "";

function printReverseOrder(Arr) {
    for (let i= length-1; i >=0; i-- >){
        if (Arr[i] === "string") {
            result = result + Arr[i]
        }
        else {
            result = result + Arr[i];
        }
    }
    console.log(result);
}

printReverseOrder(Arr);

====================================================================

understand about concept of coercion in JS

coercion is the automatic or implicit conversion from one data type to another data type


====================================================================

WAP to to check if a given value present or not without using any built in method

let fruits = ["Apple", "Banana", "Mango", 10, 20];
let found = false;

function searchFruit(searchfruit) {
    
   for (let i = 0; i < fruits.length; i++) {
    if (fruits[i] === searchfruit) {
      found = true;
      break;
    }
}
    if(found === true){
        console.log(searchfruit + " is found in the array.");
      } 
      else{
        console.log(searchfruit + " is not found in the array.");
      }
}

searchFruit("Mango");