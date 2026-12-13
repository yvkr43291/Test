class Parent {
    x = 10
    static staitcVar = 800
    dispaly() {
        console.log("i am parent class dispaly method");
    }
}

class ChildClass extends Parent {
    y = 20
    show() {
        console.log("i am child class one show method ", this.x, this.y);
    }
}

class GridChild extends ChildClass {
    z = 30
    print() {
        console.log("i am child class two print method ", this.x, this.z);
    }
}

//let objP = new Parent();

// let ccObj = new ChildClass();
// ccObj.show();
// ccObj.dispaly();

let gcObj = new GridChild();
gcObj.dispaly();
gcObj.print();
gcObj.show();