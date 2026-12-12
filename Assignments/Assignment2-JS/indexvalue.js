let arr = [90, 50, 40, 20, 30, 60, 90, 80, 70, 20, 10]
let search;
function present(search) {
    for (let i = 0; i < arr.length; i++) {
        if (search === arr[i]) {
            return console.log("return index value is " + i);
        }
    }
    return console.log("return index value is " + "-1");

}

present(20);