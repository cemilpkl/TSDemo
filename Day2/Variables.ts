//Variables are containres for stroring data values. In Typescript, 
//we can declare variables using the var, let, or const keywords. 
//The type of a variable can be explicitly defined or inferred by the compiler.

// var vs let vs const
// var: The var keyword is function-scoped and can be redeclared and updated. 
// It is generally not recommended to use var due to its scoping issues.
// let: The let keyword is block-scoped and can be updated but not redeclared within the same scope.
// const: The const keyword is block-scoped and cannot be updated or redeclared. 
// It must be initialized at the time of declaration.

//var - we do not use this in Modern JS/TS. Avoid var because it has function scope and lead to undexpected behaviour. It can be redeclared and updated, which can cause bugs in larger codebases.
//let - Use let when you need a variable that can change
//const- Use const when the variable value should not change

//1) Scope - Accessible Area (Functional Scope & Block Scope - let and const-))

//Example 1: var function scope

/*
function varScope() {
    if (true) {
        var x = 10; // x is function-scoped
         console.log(x); // Output: 10 (x is accessible here)
    };
    console.log(x); // Output: 10 (x is accessible here)

}

varScope();



//Example 2: let block scope

function blockScope() {
    if (true) {
        var message = "Hello World-var"; 
        let msg = "Hello World-msg"; 
        const greet ="Hello World-const"; 

        console.log(msg);
        console.log(greet);
        console.log(message);

    }

    //console.log(msg);
    //console.log(greet);

}

blockScope();  



function scopeDiff(){

    if(true){

        var num1 = 10;
        let num2 = 20;
        const num3 = 30;

        console.log(num1);
        console.log(num2);
        console.log(num3);
    }
}

scopeDiff();




// 2) Declaration and Value Assignment
//Example 1: var can be declared without initialization
 
var x;
console.log(x);

var y =101;
console.log(x);
console.log(y);



//Example 2: let can be declared without initialization
 
let x;
console.log(x);

let y =101;
console.log(x);
console.log(y);





//Example 3: const must be initialized at the time of declaration
 
//const x;
//console.log(x);

const y =101;
console.log(y);





// 3) Re-declaration

//Example 1: var is allow to re-declaration

var number =100;
var number = 200;

console.log(number);



//Example 2: let not allow to re-declaration

let name ="John";
let number = "Jake";

console.log(number);



//Example 3: const not allow to re-declaration

const city ="Columbus";
const city = "New York";

console.log(city);






// 4) Re-initialization/Reassignment
//var and let - Re-assignment allowed
//const - Re-assignment NOT allowed (Only constant allowed - cannot change the value)

*/
//Example 1: var allows re-assignment


/*
var fruit ="apple";
fruit = "banana";

console.log(fruit);

*/


/*
//Example 2: let allows re-assignment
let country ="US";
country = "UK";

console.log(country);

*/

//Example 3: const NOT allows re-assignment
const bird ="dowe";
bird = "eagle";

console.log(bird);




/*
// 5) Hositing 

//Example 1 - var make undefined 
console.log(company); //undefined
var company = "Fidelity";
console.log(company);



//Example 2 - let makes error 
console.log(company); //error ==>Cannot access before initialization
let company = "Fidelity";
console.log(company);





//Example 2 - const makes error 
console.log(company); //error ==>Cannot access before initialization
const company = "Fidelity";
console.log(company);

*/