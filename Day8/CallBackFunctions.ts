// A callback function: A function passed as an argument to another function and executed later.



//Example 1: Regular function before callback!

function displayMessage(message:string)

{

    console.log(message);

}


displayMessage("Hello World, I did it.");




//Example 2: Implementation of callback

//Function that takes callback function as parameter

function greet(name:string, callback :(message:string)=>void){


    console.log(name);
    callback("Hello"); //executing the callback function
}



// callback function
function showMessage(message:string)
{

    console.log(message);
}


//calling the function by passing the callback function

greet("John", showMessage);




//Example 3: Another example of callback



//implentation of callback function


function sum(a:number, b:number, callback:(result:number)=>void){

    let result= a+b;
    callback(result);

}

//callback function
function displayResult(result:number):void
{

console.log(result);

}


//callilng that function
sum(10,20, displayResult);