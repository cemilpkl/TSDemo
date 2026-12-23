//Arrow Functions / Lamda Functions

/*

Lamda refers refers to anonymous functions in programming.
Lamda functions are a concise mechanism to represent anonymous fucntions.
These functions are also called as Arrow Functions.

There are 3 parts of Lamda Function


1. Parameters - A function may optionally have parameters
2. The fat arrow notation/lamda notation (=>)  It is also called as the "goes to operator"
3. Statements - represents the functions instruction set


Syntax:

let variable = (parameters) =>
{

 block of code;

}


variable();

*/


/*
//Example 1: Arrow function with no parameters and no return type

let greet = ():void =>
    
{
    console.log("Hello World");
}

greet();


*/

//Example 2: Arrow function with parameters and return type

/*

let multiply=(a:number, b:number):number =>

    {

        return (a*b);
    }


    console.log(multiply(10,9));

    //While you are writing arrow function, if you are writing one single statement.
    //You don't need to wrap with curly braces.
    //This is specific to arrow function

//Example 3: Arrow function with Implicit Return

    let add = (a:number, b:number)=> a+b;
    console.log(add(5,7));


*/

// Example 4: Arrow Function with Optional Parameters

/*

let displayDetails=(id:number, name:string, address?:string): void =>


{

    console.log("ID ", id);
    console.log("Name ", name);

if(address!==undefined){

    console.log("Address: "+ address);

}
  

}

displayDetails(5401, "Kamil", "Dallas");

displayDetails(5401, "Kamil");


*/



// Example 5: Arrow Function with Default Parameters

/*
let calculateDiscount=(price:number, percentage:number=0.050):void =>

{

    let discount:number =price*percentage;
    console.log("Discount " + discount);

}

calculateDiscount(250000, 0.03);
calculateDiscount(1000);


*/



// Example 6: Arrow Function with Rest Parameters


let findElements=(...elements:(number | string)[]):number =>
{

    return elements.length;

}

console.log(findElements(2, "James", 71, "Dallas"));
console.log(findElements(273, "George", 15));

