class vehicle {
    color= "red";
    mode="automatic";
    wheels=4;

    constructor() {
        
    }
    drive() {
        console.log(`color = ${this.color}, mode: ${this.mode}, wheels: ${this.wheels}`);
    }

}

let car = new vehicle();
car.drive();