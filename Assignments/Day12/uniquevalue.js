// WAP to check given val present multiple times or not. if unique return true, if duplicate present then false

let arr = [20, 50, 10, 40, 90, 10];
let search;
function duplicate(search) {

    for (let i = 0; i < arr.length; i++) {
        for (let j = i + 1; j < arr.length; j++) {
            if (arr[i] === search && arr[j] === search) {
                return console.log(true);
            }
        }
    }
    return console.log(false);
}

duplicate(10);