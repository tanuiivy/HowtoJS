//declare a constant variable named 'admin' and assign it the string value 'Admin'
const admin = 'Admin';
const message = "Welcome";

//how do we combine strings
//1. using concatenation operator (+)
console.log("Hello " + admin + ", " + message + "!");

//2. using template literals/interpolation (backticks ``)
console.log(`Hello ${admin}, ${message}!`);

//variables can depend on other variables
const firstName = "John";
const lastName = "Doe"; 
const firstname = lastName.toUpperCase(); //take the value of lastName and convert it to uppercase

//slice method
const fullName = firstName + " " + lastName; //combine firstName and lastName with a space in between
const shortName = fullName.slice(0, 4); //extract a portion of fullName from index 0 to 4 (not inclusive)
console.log(shortName); //output: John

//length property
const nameLength = fullName.length; //get the length of fullName
console.log(nameLength); //output: 8

//toUpperCase method
const upperCaseName = fullName.toUpperCase(); //convert fullName to uppercase
console.log(upperCaseName); //output: JOHN DOE      