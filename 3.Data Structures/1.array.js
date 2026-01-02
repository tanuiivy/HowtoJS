// A data structure is a way of organizing and storing data so that it can be accessed and modified efficiently.
//An array is a list with items in a particular order inside [] brackets.

//Creating an array
const fruits = ["Apple", "Banana", "Cherry"];
console.log(fruits); // prints ["Apple", "Banana", "Cherry"]

//Accessing array elements by index (starting from 0)
console.log(fruits[0]); // prints "Apple"
console.log(fruits[1]); // prints "Banana"

//Modifying array elements
fruits[2] = "Orange";
console.log(fruits); // prints ["Apple", "Banana", "Orange"]

//Length of an array
console.log(fruits.length); // prints 3

//Adding elements to an array
fruits.push("Mango");
console.log(fruits); // prints ["Apple", "Banana", "Orange", "Mango"]

//Removing the last element from an array
const lastFruit = fruits.pop();
console.log(lastFruit); // prints "Mango"
console.log(fruits); // prints ["Apple", "Banana", "Orange"]

//Iterating over an array
fruits.forEach(function(fruit, index) {
    console.log(index + ": " + fruit);
}
);
// prints:
//0: Apple
//1: Banana
//2: Orange

//Nested arrays (arrays within arrays)
const matrix = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9]
];
console.log(matrix[1][2]); // prints 6
