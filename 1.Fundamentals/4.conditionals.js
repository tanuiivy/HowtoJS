//1. if statement
//syntax:
//if (condition) {
//   //code to be executed if condition is true
//}
const age = 18;
if (age >= 18) {
    console.log("You are an adult.");
}

/*what situation do we use an if statement?
We use an if statement when we want to execute a block of code only if a certain condition is true. 
For example, checking if a user is logged in before displaying their profile information, or verifying if a number is positive before performing calculations that require positive values.*/

//2. if-else statement
//syntax:
//if (condition) {
//   //code to be executed if condition is true
//} else {
//   //code to be executed if condition is false
//}
const time = 10;
if (time < 12) {
    console.log("Good morning!");
} else {
    console.log("Good afternoon!");
}   
/*when do we use an if-else statement?
We use an if-else statement when we want to execute one block of code if a condition is true, and a different block of code if the condition is false.
For example, checking if a user has sufficient funds to make a purchase: if they do, proceed with the transaction; otherwise, display an error message.*/

//3. if-else if-else statement
//syntax:
//if (condition1) {
//   //code to be executed if condition1 is true
//} else if (condition2) {          
//   //code to be executed if condition2 is true
//} else {
//   //code to be executed if both conditions are false 
//}
const score = 85;
if (score >= 90) {
    console.log("Grade: A");
} else if (score >= 80) {
    console.log("Grade: B");
} else {
    console.log("Grade: C");
}           
//when do we use an if-else if-else statement?
/*We use an if-else if-else statement when we have multiple conditions to check, and we want to execute different blocks of code based on which condition is true.
For example, determining a student's letter grade based on their score: if the score is 90 or above, assign an A; if it's between 80 and 89, assign a B; otherwise, assign a C.*/

//4. switch statement   
//syntax:
//switch (expression) {
//   case value1:
//       //code to be executed if expression === value1
//       break;
//   case value2:
//       //code to be executed if expression === value2
//       break;
//   ...    
//   default:
//       //code to be executed if expression doesn't match any case
//}
const day = 3;
switch (day) {
    case 1:
        console.log("Monday");
        break;      
    case 2:
        console.log("Tuesday");
        break;          
    case 3:
        console.log("Wednesday");
        break;
    case 4:
        console.log("Thursday");
        break;
    case 5:
        console.log("Friday");
        break;
    case 6:
        console.log("Saturday");
        break;
    case 7:
        console.log("Sunday");
        break;
    default:
        console.log("Invalid day");
}   
/*when do we use a switch statement?
We use a switch statement when we have a single expression that can match multiple possible values, and we want to execute different blocks of code based on which value it matches.
For example, determining the day of the week based on a numeric input (1-7) and printing the corresponding day name. This is often more readable than using multiple if-else if statements for the same purpose.*/

//5. Ternary operator
//syntax:
//condition ? expressionIfTrue : expressionIfFalse;
const isMember = true;
const discount = isMember ? 0.1 : 0;
console.log(`Discount: ${discount * 100}%`);
//if isMember is true, discount is 0.1 (10%), otherwise it's 0 (0%)
/*when do we use the ternary operator?
We use the ternary operator when we want to assign a value to a variable based on a condition in a concise way. 
It's useful for simple conditional assignments where using an if-else statement would be more verbose.
For example, determining a discount rate based on membership status, as shown above.*/