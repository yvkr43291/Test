let person  = Object.freeze({
    name: "John",
    age: 30 ,
    class: "A",
    address: {
        city: "New York",
        country: "USA"
    }
}); 

//console.log(person.name);

function display({name, age, ...remaining}, a){
     
     console.log(name, age, a);    
 }

display(person, 100);