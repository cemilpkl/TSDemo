/*
1) Primitive Data Types(Built-In)

Number
String
Boolean
Null
Undefined
Any
Union Type
Void



2) Non-Primitve Data Types(Objects)
Array
Class
Function
Interface
Touple etc


*/


//1. NUMBER TYPE
//Represents both integers and floating-point numbers

let age:number=25;
let price =25.5;
let big=4546547654756;

console.log("Age: ", age);
console.log("Price: ", price);
console.log("Big: ", big);

console.log(typeof(age)); //number
console.log(typeof age);  //number


//2.STRING TYPE
//Represents textual data


/*
1.SingleQuote('')
2.DoubleQuote("")
3.Backtick(``)
*/


let firstName:string="John";
let lastName:string='Kennedy'

//console.log("Hello", firstName,lastName); //Hello John Kennedy

let greeting:string=`Hello ${firstName} ${lastName}`;
console.log(greeting);



//BOOLEAN TYPE
//Represents true/false values

let isStudent:boolean=true;
let hasJob:boolean=false;

console.log("Is Student?", isStudent);



//NULL && UNDEFINED
//special types for absences of value

let emptyValue:null=null;
let notAssigned:undefined=undefined;

console.log(emptyValue);
console.log(notAssigned);

//ANY TYPE
let value:any="welcome";
console.log(typeof(value));
console.log(value);

value=10;
console.log(typeof(value));
console.log(value);

value=true;
console.log(typeof(value));
console.log(value);




//UNION TYPE - Combine multiple types (you need explicitly define it)
let id: number | string | boolean;

id="ABCDE";
console.log(id);

id=123456;
console.log(id);


id=true;
console.log(id);



//VOID
//Used for functions that don't return anything


function show():void

{

console.log("Welcome");

}

show();


function sum(x:number, y:number)
{

console.log(x*y);

}

sum(3, 5);


function sum2(x:number, y:number):number
{

return(x+y);

}

console.log(sum2(3, 5));


