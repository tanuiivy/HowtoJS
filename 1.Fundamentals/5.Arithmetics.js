//Arithmetic Operators
// Addition
let a = 10;
let b = 5;
let sum = a + b;
console.log("Addition: " + sum); // Output: 15

// Subtraction
let difference = a - b;
console.log("Subtraction: " + difference); // Output: 5

// Multiplication
let product = a * b;
console.log("Multiplication: " + product); // Output: 50

// Division
let quotient = a / b;
console.log("Division: " + quotient); // Output: 25

// Modulus
let remainder = a % b;
console.log("Modulus: " + remainder); // Output: 0

// Exponentiation
let power = a ** b;
console.log("Exponentiation: " + power); // Output: 100000

//PEMDAS/BODMAS Rule
let result = (a + b) * (a - b) / b ** 2;
console.log("PEMDAS Result: " + result); // Output: 3

//Increment and Decrement Operators
let count = 0;
count++; // Increment
console.log("Increment: " + count); // Output: 1
count--; // Decrement
console.log("Decrement: " + count); // Output: 0

//Compound Assignment Operators
let x = 10;
x += 5; // x = x + 5
console.log("Compound Addition: " + x);
x -= 3; // x = x - 3
console.log("Compound Subtraction: " + x);
x *= 2; // x = x * 2
console.log("Compound Multiplication: " + x);

//NaN (Not a Number)
let invalidOperation = 0 / 0;
console.log("NaN Example: " + invalidOperation); // Output: NaN

//Build-in methods
Number.isInteger(42); // true
Number.isFinite(Infinity); // false
Number.isNaN(NaN); // true
Number.parseInt("100", 10); // 100
Number.parseFloat("3.14"); // 3.14
Math.sqrt(16); // 4
Math.pow(2, 3); // 8
Math.random(); // random number between 0 and 1
Math.round(4.7); // 5 //means round to nearest integer
Math.floor(4.7); // 4 //means round down
Math.ceil(4.2); // 5 //means round up
Math.min(1, 2, 3); // 1 //returns the smallest number
Math.max(1, 2, 3); // 3 //returns the largest number
