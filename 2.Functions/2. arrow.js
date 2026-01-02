//Arrow functions are a cleaner, shorter syntax for writing function expressions in JavaScript.
//syntax:
//const functionName = (parameters) => {
//   //function body
//}

//when do we use arrow functions?
//We use arrow functions when we want a more concise syntax for writing functions, especially for short functions or callbacks. 
//They are particularly useful in scenarios like array methods (map, filter, reduce) and event handling, where we often need to pass functions as arguments.
//Arrow functions also do not have their own 'this' context, which can be beneficial in certain situations, such as when working with methods inside classes or objects.

//Example 1: Basic Arrow Function
const add = (a, b) => {
    return a + b;
}   
console.log(add(3, 5)); // Output: 8


//Example 2: Arrow Function with Implicit Return
const square = x => x * x; // No need for parentheses around single parameter and no need for 'return' keyword
console.log(square(4)); // Output: 16

//Example 3: Arrow Function as a Callback
// A callback function is a function passed into another function as an argument, which is then invoked inside the outer function to complete some kind of routine or action.
const numbers = [1, 2, 3, 4, 5];
const doubled = numbers.map(num => num * 2); // Using arrow function as a callback
console.log(doubled); // Output: [2, 4, 6, 8, 10]

//Example 4: Arrow Function and 'this' Context
const obj = {
    value: 10,
    increment: function() {
        setTimeout(() => {
            this.value++;
            console.log(this.value); // 'this' refers to 'obj' because arrow functions do not have their own 'this'
        }, 1000);
    }
};
obj.increment(); // Output after 1 second: 11
/* Imagine you’re building a web timer. You want to increment a counter in an object every second.
A normal function would have this point to the window object in setTimeout.
An arrow function preserves this as the object (obj) — exactly what you want. */

//Example 5: Arrow Function with No Parameters
const greet = () => console.log("Hello, World!");
greet(); // Output: Hello, World!   

