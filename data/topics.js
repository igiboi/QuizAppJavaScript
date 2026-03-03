const topics = [
  {
    title: "Variables and Strings",
    slides: [
      {
        title: "var vs let vs const",
        explanation:
          "var is function-scoped and can be redeclared — avoid it in modern JS. " +
          "let is block-scoped and can be reassigned. " +
          "const is block-scoped and cannot be reassigned. " +
          "Default to const. Use let only when you know the value will change.",
        example: `let score = 0;
score = 5; // allowed

const name = "Luigi";
// name = "Bob"; // ERROR — cannot reassign const

var x = 1;
var x = 2; // allowed but dangerous — avoid var`,
      },
      {
        title: "Scope and Hoisting",
        explanation:
          "Scope determines where a variable is accessible. " +
          "Block scope means the variable only exists inside the nearest { } block. " +
          "Hoisting means var declarations are moved to the top of their scope at runtime — " +
          "this is why var can cause bugs. let and const are NOT hoisted the same way.",
        example: `{
  let blockVar = "only here";
  var funcVar  = "anywhere in function";
}
console.log(funcVar);  // works
console.log(blockVar); // ReferenceError

// var hoisting
console.log(x); // undefined (not an error!)
var x = 5;`,
      },
      {
        title: "String Basics",
        explanation:
          "Strings are sequences of characters. They are immutable — " +
          "you cannot change a character in place, only create new strings. " +
          "Strings are zero-indexed. The length property gives the character count.",
        example: `let msg = "Hello";
msg.length;  // 5
msg[0];      // "H"
msg[4];      // "o"

// strings are immutable
msg[0] = "J"; // silently fails
console.log(msg); // still "Hello"`,
      },
      {
        title: "Template Literals",
        explanation:
          "Template literals use backticks and allow embedded expressions with ${}. " +
          "They also support real multi-line strings without escape characters. " +
          "This is the modern standard — prefer it over string concatenation.",
        example: `const name = "Luigi";
const score = 95;

// old way
const msg1 = "Hello, " + name + "! Score: " + score;

// template literal — much cleaner
const msg2 = \`Hello, \${name}! Score: \${score}\`;

// multi-line
const html = \`
  <h1>Hello</h1>
  <p>Score: \${score}</p>
\`;`,
      },
      {
        title: "Common String Methods",
        explanation:
          "String methods return new strings — they never modify the original. " +
          "These are the ones you will use constantly as a developer.",
        example: `"  hello  ".trim()               // "hello"
"hello".toUpperCase()            // "HELLO"
"hello world".includes("world") // true
"hello".slice(1, 3)             // "el"
"hello".indexOf("l")            // 2
"hello".replace("l", "r")      // "herlo"
"a,b,c".split(",")              // ["a", "b", "c"]
"hello".startsWith("he")        // true
"hello".endsWith("lo")          // true`,
      },
      {
        title: "Type Coercion with Strings",
        explanation:
          "JavaScript automatically converts types in certain situations — this is called coercion. " +
          "The + operator with a string converts the other side to a string. " +
          "This is a common source of bugs. Always be explicit about types.",
        example: `"5" + 1       // "51" — number coerced to string
"5" - 1       // 4  — string coerced to number
"5" * 2       // 10
typeof "5"    // "string"
typeof 5      // "number"

// to convert explicitly:
Number("42")  // 42
String(42)    // "42"
parseInt("3.9") // 3
parseFloat("3.9") // 3.9`,
      },
    ],
    quiz: {
      type: "multiple-choice",
      question: "Which keyword should you use by default when declaring a variable in modern JavaScript?",
      options: ["var", "let", "const", "function"],
      answer: "const",
    },
    codeChallenge: {
      question:
        "Write a function body that takes a firstName and lastName and returns a full name in the format 'Last, First'. Use a template literal.",
      functionSignature: "function solution(firstName, lastName)",
      tests: [
        { input: ["Luigi", "Matias"], expected: "Matias, Luigi" },
        { input: ["John", "Doe"], expected: "Doe, John" },
        { input: ["Ada", "Lovelace"], expected: "Lovelace, Ada" },
      ],
    },
  },
  {
    title: "Booleans and Numbers",
    slides: [
      {
        title: "Comparison Operators",
        explanation:
          "Comparison operators return booleans. " +
          "Always use === (strict equality) and !== (strict inequality) — they check value AND type. " +
          "Never use == or != in modern JS because they perform type coercion and cause bugs.",
        example: `5 === 5       // true
5 === "5"     // false — different types
5 == "5"      // true  — coercion, avoid this!
5 !== 3       // true
10 > 3        // true
10 >= 10      // true
3 < 10        // true`,
      },
      {
        title: "Logical Operators",
        explanation:
          "Logical operators combine boolean expressions. " +
          "&& (AND) — both sides must be true. " +
          "|| (OR) — at least one side must be true. " +
          "! (NOT) — flips the boolean. " +
          "Short-circuit: && stops at the first false, || stops at the first true.",
        example: `true && true   // true
true && false  // false
false || true  // true
false || false // false
!true          // false
!false         // true

// short-circuit in practice:
const user = null;
const name = user && user.name; // safe — won't crash
const label = name || "Guest";  // fallback value`,
      },
      {
        title: "Truthy and Falsy",
        explanation:
          "Every value in JS is either truthy or falsy in a boolean context. " +
          "The 6 falsy values: false, 0, '' (empty string), null, undefined, NaN. " +
          "Everything else is truthy — including [], {}, and '0'.",
        example: `// falsy
if (0) {}         // never runs
if ("") {}        // never runs
if (null) {}      // never runs
if (undefined) {} // never runs

// truthy (these might surprise you)
if ([]) {}        // runs — empty array is truthy
if ({}) {}        // runs — empty object is truthy
if ("0") {}       // runs — non-empty string is truthy`,
      },
      {
        title: "Number Basics and Arithmetic",
        explanation:
          "JS has one number type for integers and decimals (64-bit floating point). " +
          "This causes a famous floating point issue. " +
          "The % operator gives the remainder — use it to check even/odd or wrap around a range.",
        example: `10 + 3    // 13
10 - 3    // 7
10 * 3    // 30
10 / 3    // 3.3333...
10 % 3    // 1 (remainder)
2 ** 10   // 1024 (exponentiation)

// floating point gotcha
0.1 + 0.2 // 0.30000000000000004 — not 0.3!

// even/odd check
8 % 2 === 0  // true — even
7 % 2 === 0  // false — odd`,
      },
      {
        title: "Math Object",
        explanation:
          "The built-in Math object provides methods for common mathematical operations. " +
          "These are static — you call them on Math directly, not on a number.",
        example: `Math.round(4.5)       // 5
Math.floor(4.9)       // 4 — always rounds down
Math.ceil(4.1)        // 5 — always rounds up
Math.abs(-7)          // 7 — absolute value
Math.max(1, 5, 3)     // 5
Math.min(1, 5, 3)     // 1
Math.pow(2, 8)        // 256
Math.sqrt(16)         // 4
Math.random()         // 0 to 0.999... (random)

// random integer 1–10:
Math.floor(Math.random() * 10) + 1`,
      },
      {
        title: "Number Conversion and NaN",
        explanation:
          "NaN stands for 'Not a Number' — it is produced when a math operation fails. " +
          "NaN is the only value in JS that is not equal to itself. " +
          "Always use Number() or parseInt() to explicitly convert strings to numbers.",
        example: `Number("42")     // 42
Number("abc")    // NaN
Number(true)     // 1
Number(false)    // 0
Number(null)     // 0
Number(undefined)// NaN

parseInt("42px") // 42 — parses until non-digit
parseFloat("3.14abc") // 3.14

isNaN("abc")     // true
isNaN(42)        // false
NaN === NaN      // false! — use isNaN() instead`,
      },
    ],
    quiz: {
      type: "multiple-choice",
      question: "Which of these values is truthy in JavaScript?",
      options: ["0", '""', "[]", "null"],
      answer: "[]",
    },
    codeChallenge: {
      question:
        "Write a function body that takes a number n and returns true if it is even, false if it is odd. Use the remainder operator.",
      functionSignature: "function solution(n)",
      tests: [
        { input: [4], expected: true },
        { input: [7], expected: false },
        { input: [0], expected: true },
        { input: [-3], expected: false },
      ],
    },
  },
  {
    title: "Functions",
    slides: [
      {
        title: "Function Declarations",
        explanation:
          "A function declaration creates a named function. " +
          "Declarations are hoisted to the top of their scope — " +
          "you can call them before they are defined in the file. " +
          "Use for utility functions that are referenced throughout a file.",
        example: `// called before definition — works due to hoisting
greet("Luigi"); // "Hi Luigi"

function greet(name) {
  return "Hi " + name;
}`,
      },
      {
        title: "Function Expressions and Arrow Functions",
        explanation:
          "Function expressions assign a function to a variable. They are NOT hoisted. " +
          "Arrow functions are the modern shorthand. " +
          "If the body is a single expression, you can omit {} and return.",
        example: `// function expression
const greet = function(name) {
  return "Hi " + name;
};

// arrow function — same thing, shorter
const greet2 = (name) => {
  return "Hi " + name;
};

// implicit return — even shorter
const greet3 = (name) => "Hi " + name;

// single param — parens optional
const double = n => n * 2;`,
      },
      {
        title: "Parameters, Arguments, and Return",
        explanation:
          "Parameters are placeholders in the definition. Arguments are the real values passed in. " +
          "Every function returns a value. Without a return statement it returns undefined. " +
          "You can set default parameter values to handle missing arguments.",
        example: `function add(a, b) { // a, b are parameters
  return a + b;
}
add(2, 3); // 2, 3 are arguments → 5

// default parameters
function greet(name = "stranger") {
  return \`Hello, \${name}!\`;
}
greet();         // "Hello, stranger!"
greet("Luigi");  // "Hello, Luigi!"

// no return
function log(msg) { console.log(msg); }
log("hi"); // returns undefined`,
      },
      {
        title: "Scope and Closures",
        explanation:
          "Variables defined inside a function are local to that function. " +
          "Inner functions can access variables from their outer function — this is called closure. " +
          "Closures are one of the most important and powerful concepts in JavaScript.",
        example: `function outer() {
  const secret = 42;

  function inner() {
    return secret; // inner can access outer's variable
  }

  return inner;
}

const getSecret = outer();
getSecret(); // 42 — closure kept secret alive

// practical closure: counter
function makeCounter() {
  let count = 0;
  return () => ++count;
}
const counter = makeCounter();
counter(); // 1
counter(); // 2`,
      },
      {
        title: "Higher-Order Functions",
        explanation:
          "A higher-order function either takes a function as an argument or returns a function. " +
          "This is fundamental to modern JavaScript. " +
          "map, filter, and reduce are all higher-order functions built into arrays.",
        example: `// takes a function as argument
function doTwice(fn) {
  fn();
  fn();
}
doTwice(() => console.log("hello")); // logs twice

// returns a function
function multiplier(factor) {
  return (number) => number * factor;
}
const double = multiplier(2);
const triple = multiplier(3);
double(5); // 10
triple(5); // 15`,
      },
      {
        title: "Pure Functions and Side Effects",
        explanation:
          "A pure function always returns the same output for the same input " +
          "and does not modify anything outside itself (no side effects). " +
          "Writing pure functions makes code easier to test, debug, and reason about. " +
          "This is a core principle of professional JS development.",
        example: `// PURE — predictable, no side effects
function add(a, b) {
  return a + b;
}

// IMPURE — modifies external state (side effect)
let total = 0;
function addToTotal(n) {
  total += n; // mutates outside variable
}

// IMPURE — different result each time
function getRandom() {
  return Math.random();
}`,
      },
    ],
    quiz: {
      type: "multiple-choice",
      question: "What is a higher-order function?",
      options: [
        "A function with more than 3 parameters",
        "A function that takes or returns another function",
        "A function that runs faster than normal",
        "A function declared with the function keyword",
      ],
      answer: "A function that takes or returns another function",
    },
    codeChallenge: {
      question:
        "Write a function body that takes two numbers a and b and returns the larger one. Do not use Math.max — use an if statement.",
      functionSignature: "function solution(a, b)",
      tests: [
        { input: [3, 7], expected: 7 },
        { input: [10, 2], expected: 10 },
        { input: [5, 5], expected: 5 },
        { input: [-1, -5], expected: -1 },
      ],
    },
  },
  {
    title: "Arrays",
    slides: [
      {
        title: "Array Basics",
        explanation:
          "An array is an ordered list of values accessible by index. " +
          "Arrays are zero-indexed. The last index is always length - 1. " +
          "Arrays can hold any mix of types but in practice usually hold one type.",
        example: `const fruits = ["apple", "banana", "cherry"];
fruits[0];           // "apple"
fruits[2];           // "cherry"
fruits.length;       // 3
fruits[fruits.length - 1]; // "cherry" — last item

// arrays can hold mixed types
const mixed = [1, "hello", true, null, [1, 2]];`,
      },
      {
        title: "Mutating Methods",
        explanation:
          "These methods change the original array. Knowing which methods mutate " +
          "and which don't is critical — mutation causes bugs when arrays are shared.",
        example: `const arr = [1, 2, 3];
arr.push(4);       // adds to end    → [1, 2, 3, 4]
arr.pop();         // removes end    → [1, 2, 3]
arr.unshift(0);    // adds to front  → [0, 1, 2, 3]
arr.shift();       // removes front  → [1, 2, 3]
arr.splice(1, 1);  // removes 1 item at index 1 → [1, 3]
arr.reverse();     // reverses in place
arr.sort();        // sorts in place (alphabetically by default)`,
      },
      {
        title: "Non-Mutating Methods",
        explanation:
          "These return a new value without changing the original. " +
          "Prefer these when you need to keep the original array unchanged.",
        example: `const arr = [1, 2, 3, 4, 5];
arr.slice(1, 3);      // [2, 3] — copy of portion
arr.concat([6, 7]);   // [1,2,3,4,5,6,7] — joined array
arr.includes(3);      // true
arr.indexOf(3);       // 2
arr.join(", ");       // "1, 2, 3, 4, 5" — to string

// spread — copy an array
const copy = [...arr];
copy.push(99); // original arr unchanged`,
      },
      {
        title: "map — Transform Every Item",
        explanation:
          "map runs a function on every item and returns a NEW array of the results. " +
          "The original array is unchanged. " +
          "Use map whenever you want to transform each item in an array.",
        example: `const nums = [1, 2, 3, 4];

const doubled = nums.map(n => n * 2);
// [2, 4, 6, 8]

const strings = nums.map(n => \`item-\${n}\`);
// ["item-1", "item-2", "item-3", "item-4"]

const users = [{name: "Luigi"}, {name: "Ada"}];
const names = users.map(user => user.name);
// ["Luigi", "Ada"]`,
      },
      {
        title: "filter — Keep Matching Items",
        explanation:
          "filter runs a function on every item and returns a NEW array " +
          "containing only the items where the function returned true. " +
          "Use filter when you want a subset of an array.",
        example: `const nums = [1, 2, 3, 4, 5, 6];

const evens = nums.filter(n => n % 2 === 0);
// [2, 4, 6]

const big = nums.filter(n => n > 3);
// [4, 5, 6]

const words = ["apple", "ant", "banana", "avocado"];
const aWords = words.filter(w => w.startsWith("a"));
// ["apple", "ant", "avocado"]`,
      },
      {
        title: "reduce — Combine Into One Value",
        explanation:
          "reduce runs a function on every item, accumulating a single result. " +
          "It takes a callback with two parameters: the accumulator and the current item. " +
          "The second argument to reduce is the starting value of the accumulator.",
        example: `const nums = [1, 2, 3, 4];

const sum = nums.reduce((acc, n) => acc + n, 0);
// 0+1=1, 1+2=3, 3+3=6, 6+4=10 → 10

const product = nums.reduce((acc, n) => acc * n, 1);
// 24

// flatten array of arrays
const nested = [[1,2],[3,4],[5]];
const flat = nested.reduce((acc, arr) => acc.concat(arr), []);
// [1, 2, 3, 4, 5]`,
      },
      {
        title: "find, some, every",
        explanation:
          "find returns the FIRST item that passes a test (or undefined). " +
          "some returns true if AT LEAST ONE item passes. " +
          "every returns true only if ALL items pass.",
        example: `const nums = [1, 2, 3, 4, 5];

nums.find(n => n > 3);    // 4 — first match
nums.find(n => n > 10);   // undefined

nums.some(n => n > 4);    // true — 5 passes
nums.some(n => n > 10);   // false — none pass

nums.every(n => n > 0);   // true — all positive
nums.every(n => n > 3);   // false — 1, 2, 3 fail`,
      },
    ],
    quiz: {
      type: "multiple-choice",
      question: "Which array method returns a new array of transformed items without changing the original?",
      options: ["forEach", "push", "map", "splice"],
      answer: "map",
    },
    codeChallenge: {
      question:
        "Write a function body that takes an array of numbers called nums and returns a new array containing only the numbers greater than 10. Use filter.",
      functionSignature: "function solution(nums)",
      tests: [
        { input: [[1, 15, 3, 20, 8, 11]], expected: [15, 20, 11] },
        { input: [[1, 2, 3]], expected: [] },
        { input: [[11, 12, 13]], expected: [11, 12, 13] },
      ],
    },
  },
  {
    title: "Objects",
    slides: [
      {
        title: "Object Basics",
        explanation:
          "An object is a collection of key-value pairs called properties. " +
          "Keys are always strings (or Symbols). Values can be any type including arrays, " +
          "other objects, or functions. Objects are the foundation of almost everything in JS.",
        example: `const user = {
  name: "Luigi",
  age: 25,
  isLoggedIn: true,
  scores: [90, 85, 92],
  address: {
    city: "Miami",
    country: "USA"
  }
};`,
      },
      {
        title: "Accessing and Modifying Properties",
        explanation:
          "Dot notation is used for known property names. " +
          "Bracket notation is used when the key is dynamic or stored in a variable. " +
          "You can add, update, or delete properties on any non-frozen object.",
        example: `const user = { name: "Luigi", age: 25 };

// access
user.name;          // "Luigi" — dot notation
user["name"];       // "Luigi" — bracket notation

const key = "age";
user[key];          // 25 — dynamic key (must use brackets)

// modify
user.age = 26;              // update
user.email = "a@b.com";    // add new property
delete user.isLoggedIn;    // delete`,
      },
      {
        title: "Destructuring",
        explanation:
          "Destructuring lets you unpack properties from an object into variables in one line. " +
          "You can rename variables and set default values. " +
          "This is one of the most-used modern JS features in real codebases.",
        example: `const user = { name: "Luigi", age: 25, city: "Miami" };

// without destructuring
const name = user.name;
const age = user.age;

// with destructuring
const { name, age } = user;

// rename
const { name: fullName } = user;
fullName; // "Luigi"

// default value
const { country = "USA" } = user;
country; // "USA" (property didn't exist)`,
      },
      {
        title: "Spread and Object Methods",
        explanation:
          "The spread operator ... copies properties from one object into another. " +
          "Object.keys(), Object.values(), and Object.entries() let you iterate over objects " +
          "as arrays — this is how you loop over an object.",
        example: `const user = { name: "Luigi", age: 25 };

// spread — create new object with additions
const updated = { ...user, age: 26, city: "Miami" };

Object.keys(user);    // ["name", "age"]
Object.values(user);  // ["Luigi", 25]
Object.entries(user); // [["name","Luigi"],["age",25]]

// loop over object
Object.entries(user).forEach(([key, value]) => {
  console.log(\`\${key}: \${value}\`);
});`,
      },
      {
        title: "Methods and this",
        explanation:
          "When a function is a property of an object, it is called a method. " +
          "Inside a regular method, 'this' refers to the object. " +
          "Arrow functions do NOT have their own 'this' — this is an important difference.",
        example: `const user = {
  name: "Luigi",
  greet() {
    return \`Hi, I'm \${this.name}\`;
  },
  // arrow function — 'this' would be wrong here
};

user.greet(); // "Hi, I'm Luigi"`,
      },
      {
        title: "Shorthand and Computed Properties",
        explanation:
          "When a variable name matches the property name, you can use shorthand. " +
          "Computed property names let you set a key dynamically using [].",
        example: `const name = "Luigi";
const age = 25;

// shorthand — instead of { name: name, age: age }
const user = { name, age };

// computed property names
const key = "score";
const obj = { [key]: 100 };
obj.score; // 100

// practical use: building objects from dynamic keys
function setProp(obj, key, value) {
  return { ...obj, [key]: value };
}`,
      },
    ],
    quiz: {
      type: "multiple-choice",
      question: "Which syntax correctly destructures the name property from an object called user?",
      options: [
        "const name = user[name]",
        "const { name } = user",
        "const name = user->name",
        "const [name] = user",
      ],
      answer: "const { name } = user",
    },
    codeChallenge: {
      question:
        "Write a function body that takes an array of user objects (each with a name and age property) and returns a new array of just the names. Use map and destructuring.",
      functionSignature: "function solution(users)",
      tests: [
        {
          input: [[{ name: "Luigi", age: 25 }, { name: "Ada", age: 30 }]],
          expected: ["Luigi", "Ada"],
        },
        {
          input: [[{ name: "Jane", age: 22 }]],
          expected: ["Jane"],
        },
        { input: [[]], expected: [] },
      ],
    },
  },
  {
    title: "Loops",
    slides: [
      {
        title: "The for Loop",
        explanation:
          "The for loop is the most fundamental loop. It has three parts: " +
          "initializer (runs once at start), condition (checked before each iteration), " +
          "and increment (runs after each iteration). " +
          "Use it when you know exactly how many times to iterate.",
        example: `for (let i = 0; i < 5; i++) {
  console.log(i);
}
// prints 0, 1, 2, 3, 4

// looping backwards
for (let i = 4; i >= 0; i--) {
  console.log(i);
}
// prints 4, 3, 2, 1, 0`,
      },
      {
        title: "The while Loop",
        explanation:
          "while loops run as long as the condition is true. " +
          "Use them when the number of iterations is unknown upfront. " +
          "Always ensure the condition eventually becomes false or you create an infinite loop.",
        example: `let i = 0;
while (i < 3) {
  console.log(i);
  i++; // without this it loops forever
}
// prints 0, 1, 2

// do...while — always runs at least once
let input;
do {
  input = prompt("Enter a number:");
} while (isNaN(input));`,
      },
      {
        title: "for...of and for...in",
        explanation:
          "for...of iterates over the VALUES of an iterable (arrays, strings). " +
          "for...in iterates over the KEYS of an object. " +
          "Use for...of for arrays — it's cleaner than a classic for loop when you don't need the index.",
        example: `const fruits = ["apple", "banana", "cherry"];

for (const fruit of fruits) {
  console.log(fruit); // "apple", "banana", "cherry"
}

const user = { name: "Luigi", age: 25 };

for (const key in user) {
  console.log(\`\${key}: \${user[key]}\`);
}
// "name: Luigi"
// "age: 25"`,
      },
      {
        title: "break and continue",
        explanation:
          "break exits the entire loop immediately. " +
          "continue skips the rest of the current iteration and jumps to the next one. " +
          "Use these with intention — overusing them can make loops hard to follow.",
        example: `// break — stop early
for (let i = 0; i < 10; i++) {
  if (i === 3) break;
  console.log(i); // 0, 1, 2
}

// continue — skip specific items
for (let i = 0; i < 6; i++) {
  if (i % 2 === 0) continue;
  console.log(i); // 1, 3, 5 — only odd numbers
}`,
      },
      {
        title: "Loops vs Higher-Order Functions",
        explanation:
          "Loops are imperative — you describe HOW to do something step by step. " +
          "Higher-order functions (map, filter, reduce) are declarative — you describe WHAT you want. " +
          "In modern JS, prefer map/filter/reduce over loops when transforming arrays. " +
          "Use loops when you need break/continue or complex flow control.",
        example: `const nums = [1, 2, 3, 4, 5];

// imperative — with a loop
const doubled = [];
for (const n of nums) {
  doubled.push(n * 2);
}

// declarative — with map (preferred)
const doubled2 = nums.map(n => n * 2);

// when a loop is better: early exit
function findFirst(arr, target) {
  for (const item of arr) {
    if (item === target) return item; // break-like behavior
  }
}`,
      },
      {
        title: "Nested Loops and Complexity",
        explanation:
          "You can nest loops inside each other to work with 2D data like grids or matrices. " +
          "Each nested loop multiplies the iterations — be careful with performance. " +
          "A loop inside a loop is O(n²) complexity — avoid for large datasets.",
        example: `// multiplication table
for (let i = 1; i <= 3; i++) {
  for (let j = 1; j <= 3; j++) {
    console.log(\`\${i} x \${j} = \${i * j}\`);
  }
}

// flattening a 2D array with nested loops
const matrix = [[1, 2], [3, 4], [5, 6]];
const flat = [];
for (const row of matrix) {
  for (const item of row) {
    flat.push(item);
  }
}
// [1, 2, 3, 4, 5, 6]`,
      },
    ],
    quiz: {
      type: "multiple-choice",
      question: "When should you prefer map/filter/reduce over a for loop?",
      options: [
        "When you need to exit early with break",
        "When transforming or filtering an array into a new array",
        "When looping over an object's keys",
        "When the number of iterations is unknown",
      ],
      answer: "When transforming or filtering an array into a new array",
    },
    codeChallenge: {
      question:
        "Write a function body that takes an array of numbers called nums and returns the sum of all positive numbers only. Use reduce or a loop — your choice.",
      functionSignature: "function solution(nums)",
      tests: [
        { input: [[1, -2, 3, -4, 5]], expected: 9 },
        { input: [[-1, -2, -3]], expected: 0 },
        { input: [[10, 20, 30]], expected: 60 },
        { input: [[]], expected: 0 },
      ],
    },
  },
];
