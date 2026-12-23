//Named Function: A function that is declared with a name

/*

Syntax

function functionName(parameter):returnType{

block of code here

}


//functionName() //calling the function/invoking the function




*/

/*

//Example 1: Named Function with no parameter no retrun type


function display():void

{

console.log("Welcome to TS");

}

display(); // calling the function

*/


/*
//Example 2: Named function parameters and return value

function calculate(x:number, y:number):number
{
return(x+y);
}

//Option 1 to print
//console.log(calculate(2,2));



//Option 2 to print
//let finalNumber:number=calculate(2, 2);
//calculate(2, 2);
console.log(calculate(2, 2));

*/

/*

//Example 3 : Named function with Rest parameters - the same type
//Rest parameter don't restrict the number of values that you can pass to a function


function calculate(...myVariableName:number[])
{
let i;
let sum:number = 0;

for(i=0; i<myVariableName.length; i++){

    sum = sum + myVariableName[i];

}


    console.log("Sum of numbers: " + sum);


}


calculate(2, 4, 5);
calculate(122, 400, 5);
calculate(1200, 400, -5, 1000000);
calculate(1,2);
calculate(1,2,3,4,5,6,7,8,9,10);


*/

/*

//Example 4: Named functions with Rest parameters - multiple types parameters

function myFunction(...myParameters:(number | string)[]):number
{

    return myParameters.length;

}

console.log(myFunction(2, "James", 007, "Dallas"));
console.log(myFunction(273, "George", 01));

*/


/*
//Example 5 :Named function with optional parameters
//We use question mark to make it optional parameter

function myFunction(id:number, name:string, address?:string){

    console.log("ID ", id);
    console.log("Name ", name);

if(address!==undefined){

    console.log("Address: "+ address);

}
  

}

//myFunction(5401, "Kamil", "Dallas");

myFunction(5401, "Kamil");


*/



/*

//Example 6: Named function with Default Parameter

function myFunction(price:number, percentage:number=0.625){

    let discount =price*percentage;
    console.log("Discount ", discount);

}

myFunction(250000, 0.03);
myFunction(10000);



*/


