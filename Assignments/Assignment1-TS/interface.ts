interface Animal {
    name: string;

    makeSound(): void;
}

class Dog implements Animal {

    name: string;

    constructor(name: string) {
        this.name = name;
    }

    makeSound(): void {
        console.log("Dog barks");
    }
}

let d = new Dog("Buddy");

console.log(d.name);
d.makeSound();