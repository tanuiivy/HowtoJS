//for variables we 1. declare 2. assign 3. use

// 1. Var
var name; //declaration
name = "John"; //assignment
console.log(name); //use

/*features of var
1. function scoped- that means if we declare a variable inside a function using var, it will be accessible only within that function.
2. can be re-declared and updated
3. hoisting- variables declared with var are hoisted to the top of their scope and initialized with undefined. this means you can use the variable before its declaration without getting a reference error.
*/

//2. let
let age; //declaration
age = 25; //assignment
console.log(age); //use

/*features of let
1. block scoped- that means if we declare a variable inside a block (like an if statement or a loop) using let, it will be accessible only within that block.
2. cannot be re-declared in the same scope but can be updated.
3. hoisting- variables declared with let are hoisted to the top of their block scope but are not initialized. this means you cannot use the variable before its declaration, or you'll get a reference error.
*/

//3. const
const country = "USA"; //declaration and assignment
console.log(country); //use 

/*features of const
1. block scoped- similar to let, const is also block scoped.
2. cannot be re-declared or updated- once a variable is declared with const, its value cannot be changed.
3. hoisting- like let, variables declared with const are hoisted to the top of their block scope but are not initialized. you cannot use the variable before its declaration, or you'll get a reference error.
4. must be initialized during declaration- you must assign a value to a const variable at the time of declaration; otherwise, you'll get a syntax error.
*/