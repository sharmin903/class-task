// ============================================
// CONTROL FLOW
// ============================================

console.log("=== Control Flow ===\n");

// ============================================
// 1. IF/ELSE STATEMENTS
// ============================================

console.log("=== If/Else Statements ===\n");

const age = 20;

if (age >= 18) {
    console.log("You are an adult");
} else {
    console.log("You are a minor");
}

// Multiple conditions
const score = 85;

if (score >= 90) {
    console.log("Grade: A");
} else if (score >= 80) {
    console.log("Grade: B");
} else if (score >= 70) {
    console.log("Grade: C");
} else if (score >= 60) {
    console.log("Grade: D");
} else {
    console.log("Grade: F");
}

// Nested if statements
const isLoggedIn = true;
const isAdmin = false;

if (isLoggedIn) {
    if (isAdmin) {
        console.log("Welcome, Admin!");
    } else {
        console.log("Welcome, User!");
    }
} else {
    console.log("Please log in");
}

console.log();

// ============================================
// 2. TERNARY OPERATOR
// ============================================

console.log("=== Ternary Operator ===\n");

// Syntax: condition ? valueIfTrue : valueIfFalse
const userAge = 25;
const canVote = userAge >= 18 ? "Yes" : "No";
console.log("Can vote?", canVote);

// Nested ternary (use sparingly, can be hard to read)
const temperature = 25;
const weather = temperature > 30 ? "Hot" : temperature > 20 ? "Warm" : temperature > 10 ? "Cool" : "Cold";
console.log("Weather:", weather);

console.log();

// ============================================
// 3. SWITCH STATEMENT
// ============================================

console.log("=== Switch Statement ===\n");

const day = "Monday";

switch (day) {
    case "Monday":
        console.log("Start of the work week");
        break;
    case "Tuesday":
    case "Wednesday":
    case "Thursday":
        console.log("Middle of the work week");
        break;
    case "Friday":
        console.log("End of the work week!");
        break;
    case "Saturday":
    case "Sunday":
        console.log("Weekend!");
        break;
    default:
        console.log("Invalid day");
}

// Switch with numbers
const month = 3;
let monthName;

switch (month) {
    case 1: monthName = "January"; break;
    case 2: monthName = "February"; break;
    case 3: monthName = "March"; break;
    case 4: monthName = "April"; break;
    case 5: monthName = "May"; break;
    case 6: monthName = "June"; break;
    case 7: monthName = "July"; break;
    case 8: monthName = "August"; break;
    case 9: monthName = "September"; break;
    case 10: monthName = "October"; break;
    case 11: monthName = "November"; break;
    case 12: monthName = "December"; break;
    default: monthName = "Invalid month";
}

console.log("Month:", monthName);
console.log();

// ============================================
// 4. FOR LOOP
// ============================================

console.log("=== For Loop ===\n");

// Basic for loop
console.log("Counting 1 to 5:");
for (let i = 1; i <= 5; i++) {
    console.log(i);
}

// Loop through array
const fruits = ["Apple", "Banana", "Orange", "Mango"];
console.log("\nFruits:");
for (let i = 0; i < fruits.length; i++) {
    console.log(`${i + 1}. ${fruits[i]}`);
}

// Nested loops
console.log("\nMultiplication table (3x3):");
for (let i = 1; i <= 3; i++) {
    let row = "";
    for (let j = 1; j <= 3; j++) {
        row += `${i * j}\t`;
    }
    console.log(row);
}

console.log();

// ============================================
// 5. WHILE LOOP
// ============================================

console.log("=== While Loop ===\n");

let count = 1;
console.log("Counting with while:");
while (count <= 5) {
    console.log(count);
    count++;
}

// While loop with condition
let number = 1;
console.log("\nPowers of 2 less than 100:");
while (number < 100) {
    console.log(number);
    number *= 2;
}

console.log();

// ============================================
// 6. DO-WHILE LOOP
// ============================================

console.log("=== Do-While Loop ===\n");

// Executes at least once, even if condition is false
let num = 1;
console.log("Do-while (executes at least once):");
do {
    console.log(num);
    num++;
} while (num <= 5);

// Example where condition is initially false
let x = 10;
console.log("\nDo-while with false condition:");
do {
    console.log("This runs once even though x > 5");
} while (x < 5);

console.log();

// ============================================
// 7. FOR...OF LOOP (Arrays)
// ============================================

console.log("=== For...Of Loop ===\n");

const colors = ["Red", "Green", "Blue", "Yellow"];

console.log("Colors:");
for (const color of colors) {
    console.log(color);
}

// With index using entries()
console.log("\nColors with index:");
for (const [index, color] of colors.entries()) {
    console.log(`${index}: ${color}`);
}

console.log();

// ============================================
// 8. FOR...IN LOOP (Objects)
// ============================================

console.log("=== For...In Loop ===\n");

const person = {
    name: "John",
    age: 30,
    city: "New York",
    occupation: "Developer"
};

console.log("Person properties:");
for (const key in person) {
    console.log(`${key}: ${person[key]}`);
}

console.log();

// ============================================
// 9. BREAK AND CONTINUE
// ============================================

console.log("=== Break and Continue ===\n");

// Break - exits the loop
console.log("Break example (stop at 5):");
for (let i = 1; i <= 10; i++) {
    if (i === 5) {
        break;
    }
    console.log(i);
}

// Continue - skips current iteration
console.log("\nContinue example (skip even numbers):");
for (let i = 1; i <= 10; i++) {
    if (i % 2 === 0) {
        continue;
    }
    console.log(i);
}

console.log();

// ============================================
// 10. PRACTICAL EXAMPLES
// ============================================

console.log("=== Practical Examples ===\n");

// Example 1: Find sum of numbers 1 to 100
let sum = 0;
for (let i = 1; i <= 100; i++) {
    sum += i;
}
console.log("Sum of 1 to 100:", sum);

// Example 2: Find factorial
const factorialNum = 5;
let factorial = 1;
for (let i = 1; i <= factorialNum; i++) {
    factorial *= i;
}
console.log(`Factorial of ${factorialNum}:`, factorial);

// Example 3: Check if number is prime
const checkPrime = 17;
let isPrime = true;

if (checkPrime <= 1) {
    isPrime = false;
} else {
    for (let i = 2; i <= Math.sqrt(checkPrime); i++) {
        if (checkPrime % i === 0) {
            isPrime = false;
            break;
        }
    }
}
console.log(`${checkPrime} is ${isPrime ? 'prime' : 'not prime'}`);

// Example 4: FizzBuzz
console.log("\nFizzBuzz (1-20):");
for (let i = 1; i <= 20; i++) {
    if (i % 15 === 0) {
        console.log("FizzBuzz");
    } else if (i % 3 === 0) {
        console.log("Fizz");
    } else if (i % 5 === 0) {
        console.log("Buzz");
    } else {
        console.log(i);
    }
}

// Example 5: Reverse a string
const originalString = "Hello, World!";
let reversedString = "";
for (let i = originalString.length - 1; i >= 0; i--) {
    reversedString += originalString[i];
}
console.log("\nOriginal:", originalString);
console.log("Reversed:", reversedString);

console.log("\n=== End of Control Flow ===");
