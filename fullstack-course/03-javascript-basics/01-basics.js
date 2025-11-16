// ============================================
// JAVASCRIPT BASICS
// ============================================

console.log("=== JavaScript Basics ===\n");

// ============================================
// 1. VARIABLES
// ============================================

// var - function-scoped, can be redeclared (avoid using)
var oldWay = "I'm old school";

// let - block-scoped, can be reassigned
let age = 25;
age = 26; // OK

// const - block-scoped, cannot be reassigned
const name = "John";
// name = "Jane"; // Error!

// Best practice: Use const by default, let when you need to reassign
const PI = 3.14159;
let counter = 0;

console.log("Variables:");
console.log("name:", name);
console.log("age:", age);
console.log("PI:", PI);
console.log();

// ============================================
// 2. DATA TYPES
// ============================================

console.log("=== Data Types ===\n");

// Primitive types
const string = "Hello, World!";
const number = 42;
const float = 3.14;
const boolean = true;
const nullValue = null;
const undefinedValue = undefined;
const symbol = Symbol("unique");
const bigInt = 9007199254740991n;

console.log("String:", string, typeof string);
console.log("Number:", number, typeof number);
console.log("Boolean:", boolean, typeof boolean);
console.log("Null:", nullValue, typeof nullValue); // typeof null is "object" (JavaScript quirk)
console.log("Undefined:", undefinedValue, typeof undefinedValue);
console.log("Symbol:", symbol, typeof symbol);
console.log("BigInt:", bigInt, typeof bigInt);
console.log();

// Reference types
const array = [1, 2, 3, 4, 5];
const object = { name: "John", age: 30 };
const func = function() { return "I'm a function"; };

console.log("Array:", array, typeof array); // typeof array is "object"
console.log("Object:", object, typeof object);
console.log("Function:", func, typeof func);
console.log();

// ============================================
// 3. TYPE CONVERSION
// ============================================

console.log("=== Type Conversion ===\n");

// String conversion
const num = 123;
const str = String(num); // or num.toString()
console.log("Number to String:", str, typeof str);

// Number conversion
const strNum = "456";
const convertedNum = Number(strNum); // or parseInt(strNum)
console.log("String to Number:", convertedNum, typeof convertedNum);

// Boolean conversion
console.log("Boolean(''):", Boolean("")); // false
console.log("Boolean('hello'):", Boolean("hello")); // true
console.log("Boolean(0):", Boolean(0)); // false
console.log("Boolean(1):", Boolean(1)); // true
console.log("Boolean(null):", Boolean(null)); // false
console.log("Boolean(undefined):", Boolean(undefined)); // false
console.log();

// Falsy values: false, 0, "", null, undefined, NaN
// Everything else is truthy

// ============================================
// 4. OPERATORS
// ============================================

console.log("=== Operators ===\n");

// Arithmetic operators
let a = 10;
let b = 3;

console.log("Arithmetic:");
console.log("a + b =", a + b); // Addition
console.log("a - b =", a - b); // Subtraction
console.log("a * b =", a * b); // Multiplication
console.log("a / b =", a / b); // Division
console.log("a % b =", a % b); // Modulus (remainder)
console.log("a ** b =", a ** b); // Exponentiation
console.log();

// Increment/Decrement
let x = 5;
console.log("x++ (post-increment):", x++); // Returns 5, then increments
console.log("x is now:", x); // 6
console.log("++x (pre-increment):", ++x); // Increments, then returns 7
console.log();

// Comparison operators
console.log("Comparison:");
console.log("10 == '10':", 10 == '10'); // true (loose equality, type coercion)
console.log("10 === '10':", 10 === '10'); // false (strict equality, no type coercion)
console.log("10 != '10':", 10 != '10'); // false
console.log("10 !== '10':", 10 !== '10'); // true
console.log("5 > 3:", 5 > 3); // true
console.log("5 < 3:", 5 < 3); // false
console.log("5 >= 5:", 5 >= 5); // true
console.log("5 <= 4:", 5 <= 4); // false
console.log();

// Logical operators
console.log("Logical:");
console.log("true && false:", true && false); // AND - false
console.log("true || false:", true || false); // OR - true
console.log("!true:", !true); // NOT - false
console.log();

// Nullish coalescing operator (??)
const value1 = null;
const value2 = "default";
console.log("null ?? 'default':", value1 ?? value2); // "default"
console.log("0 ?? 'default':", 0 ?? "default"); // 0 (only null/undefined trigger ??)
console.log();

// Optional chaining (?.)
const user = { name: "John", address: { city: "New York" } };
console.log("user?.address?.city:", user?.address?.city); // "New York"
console.log("user?.phone?.number:", user?.phone?.number); // undefined (no error)
console.log();

// ============================================
// 5. STRING METHODS
// ============================================

console.log("=== String Methods ===\n");

const text = "  Hello, JavaScript!  ";

console.log("Original:", `"${text}"`);
console.log("Length:", text.length);
console.log("toUpperCase():", text.toUpperCase());
console.log("toLowerCase():", text.toLowerCase());
console.log("trim():", text.trim());
console.log("includes('Java'):", text.includes("Java"));
console.log("startsWith('Hello'):", text.trim().startsWith("Hello"));
console.log("endsWith('!'):", text.trim().endsWith("!"));
console.log("indexOf('Java'):", text.indexOf("Java"));
console.log("slice(2, 7):", text.slice(2, 7));
console.log("replace('Hello', 'Hi'):", text.replace("Hello", "Hi"));
console.log("split(','):", text.split(","));
console.log();

// Template literals (template strings)
const firstName = "John";
const lastName = "Doe";
const fullName = `${firstName} ${lastName}`; // String interpolation
console.log("Template literal:", fullName);

const multiLine = `
  This is a
  multi-line
  string
`;
console.log("Multi-line:", multiLine);
console.log();

// ============================================
// 6. NUMBER METHODS
// ============================================

console.log("=== Number Methods ===\n");

const numValue = 123.456;

console.log("toFixed(2):", numValue.toFixed(2)); // "123.46"
console.log("toPrecision(4):", numValue.toPrecision(4)); // "123.5"
console.log("parseInt('123.456'):", parseInt('123.456')); // 123
console.log("parseFloat('123.456'):", parseFloat('123.456')); // 123.456
console.log("isNaN('hello'):", isNaN('hello')); // true
console.log("isFinite(123):", isFinite(123)); // true
console.log("Math.round(4.7):", Math.round(4.7)); // 5
console.log("Math.ceil(4.1):", Math.ceil(4.1)); // 5
console.log("Math.floor(4.9):", Math.floor(4.9)); // 4
console.log("Math.random():", Math.random()); // Random between 0 and 1
console.log("Math.max(1, 5, 3):", Math.max(1, 5, 3)); // 5
console.log("Math.min(1, 5, 3):", Math.min(1, 5, 3)); // 1
console.log();

// ============================================
// 7. PRACTICE EXERCISES
// ============================================

console.log("=== Practice Exercises ===\n");

// Exercise 1: Calculate area of a circle
const radius = 5;
const area = PI * radius ** 2;
console.log(`Area of circle with radius ${radius}:`, area.toFixed(2));

// Exercise 2: Temperature converter
const celsius = 25;
const fahrenheit = (celsius * 9/5) + 32;
console.log(`${celsius}°C = ${fahrenheit}°F`);

// Exercise 3: String manipulation
const sentence = "javascript is awesome";
const capitalized = sentence.charAt(0).toUpperCase() + sentence.slice(1);
console.log("Capitalized:", capitalized);

// Exercise 4: Check if number is even or odd
const checkNumber = 42;
const isEven = checkNumber % 2 === 0;
console.log(`${checkNumber} is ${isEven ? 'even' : 'odd'}`);

console.log("\n=== End of Basics ===");
