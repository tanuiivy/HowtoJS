//1. strict equality operator (===)
console.log(5 === 5); //true, because both value and type are the same
console.log(5 === '5'); //false, because the types are different (number vs string)

//2. loose equality operator (==)
console.log(5 == 5); //true, because both value and type are the same
console.log(5 == '5'); //true, because the loose equality operator converts the string '5' to a number before comparison
console.log(null == undefined); //true, because loose equality considers null and undefined equal

//3. strict inequality operator (!==)
console.log(5 !== 5); //false, because both value and type are the same
console.log(5 !== '5'); //true, because the types are different (number vs string)

//4. loose inequality operator (!=)
console.log(5 != 5); //false, because both value and type are the same
console.log(5 != '5'); //false, because loose inequality converts the string '5' to a number before comparison
console.log(null != undefined); //false, because loose inequality considers null and undefined equal

//5. greater than operator (>)
console.log(10 > 5); //true, because 10 is greater than 5
console.log(5 > 10); //false, because 5 is not greater than 10
console.log(5 > '3'); //true, because '3' is converted to number 3 before comparison
console.log('b' > 'a'); //true, because 'b' comes after 'a' in Unicode

//6. less than operator (<)
console.log(5 < 10); //true, because 5 is less than 10
console.log(10 < 5); //false, because 10 is not less than 5
console.log(3 < '5'); //true, because '5' is converted to number 5 before comparison
console.log('a' < 'b'); //true, because 'a' comes before 'b' in Unicode

//7. greater than or equal to operator (>=)
console.log(10 >= 5); //true, because 10 is greater than 5
console.log(5 >= 10); //false, because 5 is not greater than or equal to 10
console.log(5 >= '5'); //true, because '5' is converted to number 5 before comparison

//8. less than or equal to operator (<=)
console.log(5 <= 10); //true, because 5 is less than 10
console.log(10 <= 5); //false, because 10 is not less than or equal to 5
console.log(5 <= '5'); //true, because '5' is converted to number 5 before comparison

//Summary:
// Strict equality (===) and strict inequality (!==) check both value and type without type conversion.
// Loose equality (==) and loose inequality (!=) perform type conversion before comparison.
// Greater than (>), less than (<), greater than or equal to (>=), and less than or equal to (<=) operators compare values, converting types as necessary.