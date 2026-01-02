//what is debugging? - the process of identifying and removing errors from computer hardware or software
//what is tracing? - the process of following a program's execution to understand its behavior

//Common types of errors:
//1. Syntax errors - mistakes in the code that violate the rules of the programming language
//2. Runtime errors - errors that occur during the execution of a program
//3. Logical errors - errors that cause a program to produce incorrect results

//the console object provides access to the browser's debugging console

//Common console methods:
//1. console.log() - outputs a message to the console
console.log('This is a log message');

//2. console.error() - outputs an error message to the console
console.error('This is an error message');

//3. console.warn() - outputs a warning message to the console
console.warn('This is a warning message');

//4. console.table() - displays data as a table in the console
const data = [
    { name: 'Alice', age: 25 },
    { name: 'Bob', age: 30 }
];
console.table(data);
