var x = 10;
x = 20;

console.log(x)

var x = 5;
console.log(x);


var tempareture = 30;

if(true){
    console.log(tempareture);
}
console.log(x+tempareture);


let age = 20;
console.log(age);

age = 30;
console.log(age);

age = 40;
console.log(age);

age = "50";
console.log(age);


{
    let a = 50;
    console.log(a);
}


let xy = 10;
if(true){
    let y = 20;
    console.log(xy) // output: 10
    console.log(y) // output: 20
}
console.log(xy); // output: 10
console.log(y); // Throws ReferenceError: y is not defined


const accountId = 12345;
console.log(accountId);

accountId = 1234;  // error
console.log(accountId);

// const accountId = "ACC1234";  // error
// console.log(accountId);


const person = {
    name: "Mayank",
    age: 21
};

console.log(person.name);
console.log(person.age);

console.log(typeof(person.name));

// modifying object properties is allowed

person.name = "Rithika";
console.log(person.name);

person = {   // error
    name: "Alice",
    gender: "female"
};
console.log(person.name);

