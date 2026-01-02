//A callback is simply a function you pass as an argument to another function, which is then called (executed) inside that outer function.

function greetUser(name) {
    console.log("Hello, " + name + "!");
}

function processUserInput(callback) {
    const name = "Alice";
    callback(name); // call the function passed in
}

processUserInput(greetUser); // Output: Hello, Alice!
/* 
processUserInput accepts a function as a parameter (callback)
Inside it, we call callback(name)
We passed greetUser as the callback
Result: "Hello, Alice!" is printed
This is the core idea of callbacks: functions as data! */

//why use callbacks?
/*Callbacks are useful for several reasons:
1. Asynchronous Operations: Callbacks are often used in asynchronous programming (like handling events, making API calls, or reading files) to ensure that certain code runs only after an operation completes.
2. Customization: They allow you to customize the behavior of functions by passing different functions as callbacks.
3. Higher-Order Functions: Callbacks enable the creation of higher-order functions that can operate on other functions, leading to more abstract and reusable code.
4. Event Handling: In web development, callbacks are essential for handling user interactions like clicks, form submissions, etc.*/