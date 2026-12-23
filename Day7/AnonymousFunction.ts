//Anomymous Function (Unnamed Function/Nameless Function)

/*

An anonymous function is a function that does not have a name
Instead, it is assigned to a variable, which atcs as its name



Syntax:

let variable: function(parameters)
{

//function body

};


variable(); calling the function


*/

/*

//Example 1 Anonymous Function


let message = function():string

{
    return "Hello World";
}

console.log(message());
//message();

*/




//Example 2 Anonymous Function with parameters

let introduction = function(a:number, b:number):number

{
   return (a*b);


}

console.log("My final number is : "+ introduction(2,5));



