class Animal {
    behave(name: string): string {
        return name;
    }
}

class Dog extends Animal {
    behave(name: string): string {
        return super.behave(name) + " is barking";
    }
}

let d = new Dog();

console.log(d.behave("Buddy"));