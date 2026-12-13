/* type name = 'basheer' | '20' | 'sam'
/* let fname: name = 'basheer';  // Valid assignment
console.log(fname); */

/*function great(name:name) : string {
    return name
}

console.log(great('basheer')); */

type person = {
    name: string;
    readonly age: number;
    city: string;
    country?: string | undefined| null; // Optional property
}

let person1: person ={
    name: 'basheer',
    age: 20,
    city: 'kochi'
}

console.log(person1.name); // Valid access