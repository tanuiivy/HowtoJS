//A function is a reusable block of code designed to perform a specific task.
//Functions help in organizing code, improving readability, and reducing redundancy.
function greet() {
  console.log("Hello, world!");
}
greet(); // Calling the function → prints "Hello, world!"
//Imagine you have to greet people at a coffee shop repeatedly. 
//Instead of typing console.log("Hello, customer!") each time, you create a function

//why are functions important?
/*1. Reusability: Functions allow you to write code once and reuse it multiple times, reducing redundancy.
2. Organization: Functions help in organizing code into logical blocks, making it easier to read and maintain.
3. Abstraction: Functions allow you to abstract complex operations into simpler interfaces, making it easier to use and understand.
4. Modularity: Functions enable modular programming, allowing you to break down a program into smaller, manageable pieces.
5. Testing: Functions can be tested independently, making it easier to identify and fix bugs.*/

//Function Parameters and Arguments
function add(a, b) { // 'a' and 'b' are parameters
    return a + b;
}
let result = add(5, 3); // 5 and 3 are arguments
console.log(result); // prints 8

//what does hoisting mean in the context of functions?
/*Hoisting is a JavaScript mechanism where function declarations are moved to the top of their containing scope during the compilation phase. This means that you can call a function before its declaration in the code without encountering a reference error. However, this behavior only applies to function declarations, not function expressions or arrow functions.*/
//Function Declaration (hoisted)
sayHello();
function sayHello() {
    console.log("Hello!");
}

//Function Expression (not hoisted)
// sayGoodbye(); // This would cause an error
const sayGoodbye = function() {
    console.log("Goodbye!");
}
sayGoodbye(); // This works fine


//Function Return Values
function multiply(x, y) {
    return x * y; // returns the product of x and y
}       
let product = multiply(4, 6);
console.log(product); // prints 24

//Function Expressions
const subtract = function(x, y) {
    return x - y;
}
let difference = subtract(10, 4);
console.log(difference); // prints 6

//Generalization- making functions more flexible by using parameters
function greetUser(name) {
    console.log("Hello, " + name + "!");
}
greetUser("Alice"); // prints "Hello, Alice!"
greetUser("Bob");   // prints "Hello, Bob!"

// Function-level scope
function scopeExample() {
    let localVar = "I'm local to this function";
    console.log(localVar); // Accessible here
}
scopeExample();
// console.log(localVar); // Unaccessible here, would cause an error
// what this function-level scope means?
/*Function-level scope means that variables declared within a function are only accessible within that function. 
They cannot be accessed from outside the function, which helps prevent variable name conflicts and keeps the global scope clean. 
This encapsulation of variables within functions is a key aspect of JavaScript's scoping rules.*/ 

//Closures- when an inner function remembers variables from its outer function, even after the outer function has finished
// You hire an assistant (innerFunction) who remembers instructions from you (outerFunction) even when you’re not around.
function outerFunction(outerVariable) {
    return function innerFunction(innerVariable) {
        console.log("Outer Variable: " + outerVariable);
        console.log("Inner Variable: " + innerVariable);
    }
}
const newFunction = outerFunction("outside");
newFunction("inside");
//what are closures in JavaScript?
/*Closures are a feature in JavaScript where an inner function has access to the outer (enclosing) function's variables and parameters, even after the outer function has returned. 
This means that the inner function "closes over" the variables of the outer function, allowing it to remember and use those variables even when called outside of its original scope. 
Closures are commonly used for data privacy, creating function factories, and maintaining state in asynchronous programming.*/

//Scope Chain
let globalVar = "I'm a global variable";
function outer() {
    let outerVar = "I'm an outer variable";
    function inner() {
        let innerVar = "I'm an inner variable";
        console.log(globalVar); // Accessible
        console.log(outerVar);  // Accessible
        console.log(innerVar);  // Accessible
    }
    inner();
    // console.log(innerVar); // Unaccessible here, would cause an error
}
outer();
//what is the scope chain in JavaScript?
/*The scope chain in JavaScript is the hierarchical structure that determines the accessibility of variables and functions based on their scope. 
When a variable or function is referenced, JavaScript first looks for it in the current scope. 
If it is not found, it moves up to the next outer scope, continuing this process until it reaches the global scope. 
This chain of scopes forms the scope chain, allowing inner functions to access variables from their outer functions and the global scope, while outer functions cannot access variables defined in their inner functions. 
The scope chain is essential for variable resolution and helps maintain proper encapsulation and organization of code.*/