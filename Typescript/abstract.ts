 abstract class Animal {
     abstract makeSound(a: number, b: number): number;
}

class Dog extends Animal {

     makeSound(a: number, b: number): number {
        
        return a + b;
    }

}

class Cat extends Dog {
        makeSound(a: number, b: number): number {
        
        return a + b;
    }
}
    
let d = new Cat();
 console.log(d.makeSound(10,20));

     