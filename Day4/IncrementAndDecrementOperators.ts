//Increment ++
//Decrement --


let x:number = 10;
console.log(x);
x++; //11 ==> x=x+1; post increment


console.log(x);
++x; //pre-increment
console.log(x) //11

 
let res:number =x++; //post increment
console.log(res); // 10 //Asiggnment first then incrementation
console.log(x); //11 //Since alreay incremented



let ros:number =++x; //pre increment
console.log(ros);
console.log(x); 



let rus:number =x--; //post decrement
console.log(rus);
console.log(x); 

let ras:number =--x; //pre decrement
console.log(ras);
console.log(x); 

