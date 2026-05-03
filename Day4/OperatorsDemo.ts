let a:number=10, b:number=20;

console.log("*****************Arithmetic Operators*****************")
console.log(a+b);
console.log(a-b);
console.log(a*b);
console.log(a/b);//division
console.log(a%b);//remainder
console.log(a**b);





//Asignment operator = Shorthand Operator
console.log("*****************Assignment Operators*****************")
a =50;
b=100;

console.log(a+=b);8  //a=a+b
console.log(a-=b);   //a=a-b
console.log(a*=b);   //a=a*b;
console.log(a/=b);//division //a=a/b;
console.log(a%=b);//remainder //a=a%b;



//Relational Operators
//Returns boolean - true/false
// > , < , >= , <= , == , != , ===(Strictly Equality)
console.log("*****************Relational Operators*****************")

a=10;
b=20;

console.log(a>b);
console.log(a<b);
console.log(a>=b);
console.log(a<=b);//division
console.log(a==b);//remainder
console.log(a!=b);


//Difference between ==(equality)
console.log("*****************Difference between Equality and Strict Equality*****************")

let num1:any=10; //number type
let num2:any="10" //string


console.log(num1==num2); //true (only compare values)
console.log(num1==num2); //false (compares teh values & type)



//Logical Operators && || !
//Returns true/false (boolean)
//works between boolean variables



//b1      b2       &&      ||       !b1
//true    true     true    true     false
//True    false    false   true     
//false   true     false   true     true
//false   false    false   false    


console.log("*****************Logical Operators*****************")


let b1 = true;
let b2 = false;

console.log(b1 && b2); //false
console.log(b1 || b2); //true
console.log(!b1); // false



//Combination of Logical & Relational Operators
console.log("***********************Mixing of Logical & Relational Operators***********************")
console.log( 10>5 && 100 <900); //true

console.log( 10<5 || 100 <900); //true

