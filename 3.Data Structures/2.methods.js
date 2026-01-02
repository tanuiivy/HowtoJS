//Array methods
//Destructive methods- can change the original array
const numbers = [1, 2, 3, 4, 5];
numbers.push(6); // adds 6 to the end
console.log(numbers); // [1, 2, 3, 4, 5, 6]

//Non-destructive methods- do not change the original array
const moreNumbers = [1, 2, 3, 4, 5];
const newNumbers = moreNumbers.concat([6, 7]); // creates a new array
console.log(moreNumbers);
console.log(newNumbers); // [1, 2, 3, 4, 5, 6, 7]

//Adding elements
//1. .push() - adds one or more elements to the end
const arr1 = [1, 2, 3];
arr1.push(4, 5);
console.log(arr1); // [1, 2, 3, 4, 5]

//2. .unshift() - adds one or more elements to the beginning
const arr2 = [3, 4, 5];
arr2.unshift(1, 2);
console.log(arr2); // [1, 2, 3, 4, 5]

//Spread operator (...) - can also be used to add elements
const arr3 = [2, 3, 4];
const newArr3 = [1, ...arr3, 5];
console.log(newArr3); // [1, 2, 3, 4, 5]

//Removing elements
//1. .pop() - removes the last element
const arr4 = [1, 2, 3, 4, 5];
const lastElement = arr4.pop();
console.log(lastElement); // 5
console.log(arr4); // [1, 2, 3, 4]

//2. .shift() - removes the first element
const arr5 = [1, 2, 3, 4, 5];
const firstElement = arr5.shift();
console.log(firstElement); // 1
console.log(arr5); // [2, 3, 4, 5]

//3. .splice() - removes elements from a specific index
const arr6 = [1, 2, 3, 4, 5];
arr6.splice(1, 2); // removes 2 elements starting from index 1
console.log(arr6); // [1, 4, 5]

//4. .filter() - creates a new array with elements that pass a test
const arr7 = [1, 2, 3, 4, 5];
const filteredArr7 = arr7.filter(num => num > 2);
console.log(filteredArr7); // [3, 4, 5]
console.log(arr7); // [1, 2, 3, 4, 5]

//Finding elements
//1. .indexOf() - returns the first index of a specified element
const arr8 = [1, 2, 3, 4, 5];
console.log(arr8.indexOf(3)); // 2
console.log(arr8.indexOf(6)); // -1 (not found)

//2. .includes() - checks if an array contains a specified element
const arr9 = [1, 2, 3, 4, 5];
console.log(arr9.includes(3)); // true
console.log(arr9.includes(6)); // false

//3. .find() - returns the first element that satisfies a condition
const arr10 = [1, 2, 3, 4, 5];
const foundElement = arr10.find(num => num > 3);
console.log(foundElement); // 4

//4. .findIndex() - returns the index of the first element that satisfies a condition
const arr11 = [1, 2, 3, 4, 5];
const foundIndex = arr11.findIndex(num => num > 3);
console.log(foundIndex); // 3

//Transforming arrays
//1. .map() - creates a new array by applying a function to each element
const arr12 = [1, 2, 3, 4, 5];
const mappedArr12 = arr12.map(num => num * 2);
console.log(mappedArr12); // [2, 4, 6, 8, 10]

//2. .reduce() - reduces the array to a single value by applying a function
const arr13 = [1, 2, 3, 4, 5];
const sumArr13 = arr13.reduce((accumulator, current) => accumulator + current, 0);
console.log(sumArr13); // 15

//3. .slice() - creates a new array by extracting a section of the original array
const arr14 = [1, 2, 3, 4, 5];
const slicedArr14 = arr14.slice(1, 4);
console.log(slicedArr14); // [2, 3, 4]
console.log(arr14); // [1, 2, 3, 4, 5]

//4. .join() - creates a string by joining all elements of the array
const arr15 = [1, 2, 3, 4, 5];
const joinedArr15 = arr15.join('-');
console.log(joinedArr15); // "1-2-3-4-5"

