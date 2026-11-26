
// 1. String
let userName: string = "Hritik";

// 2. Number
let age: number = 25;

// 3. Boolean
let isLoggedIn: boolean = true;

// 4. Array
let skills: string[] = [
  "HTML",
  "CSS",
  "JavaScript",
  "React"
];

// 5. Function
function greet(name: string): string {
  return `Hello, ${name}`;
}

// 6. Function with number parameters
function calculateTotal(a: number, b: number): number {
  return a + b;
}

console.log(greet(userName));
console.log(calculateTotal(10, 20));
