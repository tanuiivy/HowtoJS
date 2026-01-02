//First-class functions are treated like any other variable
//This means functions can be:
//1. assigned to variables
//2. passed as arguments to other functions
//3. returned from other functions
//4. stored in data structures like arrays or objects

//Example 1: Assigning a function to a variable
const greet = function(name) {
    return "Hello, " + name + "!";
}
console.log(greet("Alice")); // prints "Hello, Alice!"

//Example 2: Passing a function as an argument
function processUserInput(callback) {
    const name = "Bob";
    console.log(callback(name));
}
processUserInput(greet); // prints "Hello, Bob!"

//Example 3: Returning a function from another function
function makeMultiplier(factor) {
    return function(x) {
        return x * factor;
    }
}
const double = makeMultiplier(2);
console.log(double(5)); // prints 10

//Example 4: Storing functions in an array
const operations = [
    function(x) { return x + 1; },
    function(x) { return x * 2; },
    function(x) { return x - 3; }
];
const number = 5;
operations.forEach(func => {
    console.log(func(number));
});
// prints 6, 10, 2

//Why are first-class functions important?  
/*First-class functions are important because they enable higher-order programming, allowing for more abstract and flexible code. They facilitate functional programming techniques, promote code reuse, and enhance modularity. By treating functions as first-class citizens, developers can create more dynamic and adaptable applications, leading to cleaner and more maintainable codebases.*/

//Higher-Order Functions is a function that either takes one or more functions as arguments, returns a function as its result, or both.
//Example of Higher-Order Function:

function applyOperation(x, operation) {
    return operation(x);
}
const square = function(n) {
    return n * n;
}
console.log(applyOperation(4, square)); // prints 16

//In this example, applyOperation is a higher-order function because it takes another function (operation) as an argument and applies it to the value x.


