//If Condition


/*

if(condition){

//statements

}


/*


Example1: If age is greater than or equal to 18, the message "You are eligible to vote." will be printed.



*/

let age :number = 39;


if(age>=18){
 
    console.log("You are eligible to vote");

}





//if else condition

/*

if(condition){

    statements;
}
else
{

    statements;

}

*/



//Example 2: If num is divisible by 2, it is even; otherwise, it is odd.

let num:number = 15;


if(num%2==0){

    console.log("This is even number");
}
else{

    console.log("This is odd number");
}


//Nested if else

/*

if(condition1)
    {
    statements;

}
else if(condition2){
  statements;   

}

else if(condition3){
  statements;   

}

else if(condition4){
  statements;   

}
else{
    
    statements;
    }


*/

//Example3: Depending on the marks, display appropriate grade
/*

Marks >= 90 Grade A
Marks >=75 Grade B
Marks >=60 Grade C
Marks <60 Grade D


*/

let grade:number = 49;

if(grade>=90 && grade <=100){

    console.log("Grade A");
}
else if(grade>=75 && grade<90){

        console.log("Grade B");
}

else if(grade>=60 && grade<75){

        console.log("Grade C");
}

else if(grade>=50 && grade<60){

        console.log("Grade D");
}
else{

    console.log("Grade F");
}


//Example 4 Browser selection

let browser:string = "firefoaaasasaax";

if(browser==="chrome"){
    console.log("Chrome");
}

else if(browser==="firefox"){
    console.log("Firefox")
}

else if(browser=="safari"){
    console.log("Safari")
}

else{

    console.log("Browser is null")
}

//String validation==>value should be matched and and also type should be matched


//Expression vs Condition

//Condition is olny for==>true or false
//Expression can be anything


//switch case statement
/*


switch(expression)
{

case value1: statements; break
case value1: statements; break
case value1: statements; break
case value1: statements; break
case value1: statements; break
default: statements;

}


*/



//Example 5; Depending on the value of the day, print the corresponding day of the week.


let day:number = -2;


switch(day){
case 1: console.log("Monday"); break;
case 2: console.log("Tuesday"); break;
case 3: console.log("Wednesday"); break;
case 4: console.log("Thursday"); break;
case 5: console.log("Friday"); break;
case 6: console.log("Saturday"); break;
case 7: console.log("Sunday"); break;
default: console.log("Invalid Day");


}



