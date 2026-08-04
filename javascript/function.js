function great() {
    console.log("Hello, World!");
}
great();//call the function

//function with parameters
function add(a, b) {
    return a + b;
}
let result = add(5, 3);
console.log(result); // Output: 8

//arrow function
const multiply = (x, y) => x * y;
console.log(multiply(4, 5)); // Output: 20