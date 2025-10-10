// // Arthmetic Operator: +, -, *, /, %, **

let a = 10;
let b = 5;

console.log(a+b);
console.log(a-b);
console.log(a*b);
console.log(a/b);
console.log(a%b);
console.log(a**b);

// Relational Operator: >, <, >=, <=, ==, !=, ===, !==

let num1 = 20;
let num2 = 15;

console.log(num1 > num2);
console.log(num1 < num2);
console.log(num1 >= num2);
console.log(num1 <= num2);
console.log(num1 == num2);
console.log(num1 != num2);
console.log(num1 === num2);
console.log(num1 !== num2);

console.log('5' === 5);


// Assigment Operator: +=, -=, *=, /=, %=

let x = 4;
let y = 2;

x = x + y;
y = x - y;

let ans = x * y;
let ans2 = x / y;

console.log(x);
console.log(y);
console.log(ans);
console.log(ans2);


// Logical Operator: AND(&&), OR(||), NOT(!)

let alert1 = true;
let alert2 = false;
let alert3 = true;

console.log(alert1 && alert2); // false
console.log(alert2 && alert3); // false
console.log(alert1 && alert3); // true

// let num1 = 0;
// let num2 = 1;
// let num3 = 1;

// console.log(num1 && num2);    // 0
// console.log(num2 && num3);    // 1
// console.log(num1 && num3);    // 0



let alert11 = false;
let alert22 = false;
let alert33 = true;

console.log(alert11 || alert22);    // false
console.log(alert22 || alert33);    // true
console.log(alert11 || alert33);    // true

let num11 = 0;
let num22 = 1;
let num33 = 0;

console.log(num11 || num22);    // 1
console.log(num22 || num33);    // 1
console.log(num11 || num33);    // 0



let alt1 = false;
let alt2;
let alt3 = NaN;
let mySum = 45;
let gone = false;
let isFirst = true;

console.log(!alt1); // true
console.log(!alt2); // true
console.log(!alt3); // true
console.log(!mySum); // false
console.log(!gone); // true
console.log(!isFirst); // false



// Bitwise Operator: AND(&), OR(|), NOT(~), XOR(^), Left shift(<<), Right shift(>>)

// AND(&)

let n1 = 5;
// Binary representation of 5 : 0 1 0 1

let n2 = 7
// Binary representation of 7 : 0 1 1 1

console.log(n1 & n2);        // 5


// OR(|)

let n3 = 5;
// Binary representation of 5 : 0 1 0 1

let n4 = 7
// Binary representation of 7 : 0 1 1 1

console.log(n3 | n4);        // 7


// NOT(~)

let n5 = 5;
// Binary representation of 5 : 0 0 0 0 1 0 1

let n6 = 8;
// Binary representation of 8 : 0 0 0 1 0 0 0

let n7 = -8;
// Binary representation of -8 : 1 1 1 1 0 0 0

console.log(~n5);    // -6
console.log(~n6);    // -9
console.log(~n7);    // 7

// XOR(^)

let x1 = 5;
// Binary representation of 5 : 0 0 0 0 1 0 1

let y1 = 8;
// Binary representation of 8 : 0 0 0 1 0 0 0

console.log(x1 ^ x2); // 13



// Left shift(<<)

let firstNum = 5;
// Binary representation of 5: 0 0 0 0 1 0 1

let secondNum = 8;
// Binary representation of 8: 0 0 0 1 0 0 0

console.log(firstNum << 3); // 40  -> 0 1 0 1 << 3 = 0 1 0 1 0 0 0

console.log(secondNum << 2); // 32 -> 1 0 0 0 << 2 = 1 0 0 0 0 0


// Right shift(>>)

let firstNumber = 5;
// Binary representation of 5: 0 0 0 0 1 0 1

let secondNumber = 8;
// Binary representation of 8: 0 0 0 1 0 0 0

console.log(firstNumber >> 3); // 0  -> 0 0 1 0 1 >> 3 = 0 0 

console.log(secondNumber >> 2); // 2 -> 0 1 0 0 0 >> 2 = 1 0 



// Ternary Operator

// Syntax 
// (condition) ? (statement1) : (statement2);

let myAge = 21;

(myAge >= 18) ? (console.log("Can Drive")) : (console.log("Cannot Drive"));


// Increment and Decrement

let xx = 10;
let yy = 4;

xx++;
console.log(x);      // 11

yy--;
console.log(y);      // 3