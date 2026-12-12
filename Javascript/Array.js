let Arr = [10, 20, 30, 50, 60, 70, 80, 90, 100, "sai"];

/*for (let i=0; i< Arr.length; i++){
    
   return  console.log(Arr.reverse());
  
}*/

let result = "[";
function printReverseArray(Arr) {
   for (let i = Arr.length - 1; i >= 0; i--) {
      if (typeof Arr[i] === "string") {
         result = result + '"' + Arr[i] + '"';
      }
      else {
         result = result + Arr[i];
      }

      if (i !== 0) {
         result = result + ", ";
      }
   }
   result = result + "]";
   console.log(result);
}
printReverseArray(Arr);
