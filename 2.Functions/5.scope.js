//Scope is where a variable is accessible in the code
//Execution context- the environment in which the code is executed

//1. Global Scope- variables declared outside any function or block have global scope and can be accessed from anywhere in the code.
let globalVar = "I'm a global variable";
function accessGlobal() {
    console.log(globalVar); // Accessible here
}
accessGlobal();
console.log(globalVar); // Also accessible here

//2. Function Scope- variables declared within a function are only accessible within that function.
function functionScopeExample() {
    let functionVar = "I'm a function-scoped variable";
    console.log(functionVar); // Accessible here
}
functionScopeExample();
// console.log(functionVar); // Unaccessible here, would cause an error

//3. Block Scope- variables declared with let or const within a block (e.g., inside if, for, while) are only accessible within that block.
if (true) {
    let blockVar = "I'm a block-scoped variable";
    console.log(blockVar); // Accessible here
}   
// console.log(blockVar); // Unaccessible here, would cause an error

//why does scope matter?
/*Scope matters because it helps manage the accessibility and lifetime of variables, 
preventing naming conflicts and unintended interactions between different parts of the code.*/

//Nested Scopes- scopes can be nested within each other, such as a function inside another function. Inner scopes have access to variables in their outer scopes.
function outerFunction() {
    let outerVar = "I'm from the outer function";   
    function innerFunction() {
        let innerVar = "I'm from the inner function";
        console.log(outerVar); // Accessible
        console.log(innerVar); // Accessible
    }
    innerFunction();
    // console.log(innerVar); // Unaccessible here, would cause an error
}
outerFunction();

//Scope Chain- when trying to access a variable, JavaScript looks in the current scope first, then in the outer scope, and continues up to the global scope.
let globalVariable = "Global";  
function firstFunction() {
    let firstVariable = "First";
    function secondFunction() {
        let secondVariable = "Second";
        console.log(globalVariable); // Accessible
        console.log(firstVariable);  // Accessible
        console.log(secondVariable); // Accessible
    }
    secondFunction();
    // console.log(secondVariable); // Unaccessible here, would cause an error
}   
firstFunction();

//why do we need to learn about scopes and when do we use them?
/*Understanding scopes is crucial for writing clean, efficient, and bug-free code. 
It helps in managing variable lifetimes, avoiding naming conflicts, and ensuring that variables are only accessible where they are needed. 
Scopes are used in everyday programming tasks, such as defining functions, handling events, and managing state in applications. 
By mastering scopes, developers can create more modular and maintainable codebases.*/