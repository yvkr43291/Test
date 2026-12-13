class Devaansh {
    public name: string;
    private age: number;
    protected city: string;

    constructor(name: string, age: number, city: string) {
        this.name = name;
        this.age = age;
        this.city = city;
    }

    DisplayDetails(): void {
        console.log(`Name: ${this.name}, Age: ${this.age}, City: ${this.city}`);
    }

}

let d = new Devaansh('Devaansh', 20, 'kochi');
d.DisplayDetails(); // Valid access to public method

class Student extends Devaansh {
   

    DisplayStudentDetails(): void {
        console.log(`Name: ${this.name}, City: ${this.city}}`);
    }
}

let c = new Student('Devaansh', 0,'kochi');
c.DisplayStudentDetails(); // Valid access to protected property