//An object is a collection of properties, and a property is an association between a name (or key) and a value.
//An objects helps us to create a group of related data and functionality, which can then be easily accessed and manipulated.
//We use objects over arrays when we want to represent more complex data structures that require named properties rather than just indexed values.

//For objects we can use let or const keywords to declare them
//Let for objects that might change later
//Const for objects that will remain the same throughout the program

//Object synatax
const obj = {
    key1: 'value1', //key is a label that is always string, value can be any data type
}

//Example
const person = {
    name: 'John',
    age: 30,
    isEmployed: true
};

//Accessing object properties
console.log(person.name); //Dot notation
console.log(person['age']); //Bracket notation

//Nesting objects
const student = {
    name: 'Alice',
    age: 22,
    address: {
        street: '123 Main St',
        city: 'Wonderland'
    }
};
console.log(student.address.city); //Accessing nested object property

//Adding or updating properties
person.gender = 'male'; //Adding new property
person.age = 31; //Updating existing property
console.log(person);    

//Deleting properties
delete person.isEmployed;
console.log(person);

//Iterating over object properties
for (let key in person) {
    console.log(key + ': ' + person[key]);
}

//Object methods
//Object.keys() - returns an array of a given object's property names
console.log(Object.keys(person)); //['name', 'age', 'gender']

//Object.values() - returns an array of a given object's property values
console.log(Object.values(person)); //['John', 31, 'male']

//Object.entries() - returns an array of a given object's own enumerable string-keyed property [key, value] pairs
console.log(Object.entries(person)); //[['name', 'John'], ['age', 31], ['gender', 'male']]

//Example of a method within an object
const calculator = {
    add: function(a, b) {
        return a + b;
    },
    subtract: function(a, b) {
        return a - b;
    }
};
console.log(calculator.add(5, 3)); //8
console.log(calculator.subtract(5, 3)); //2
