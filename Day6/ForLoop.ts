//For Loop==>A for loop is typically used when the number of iterations is known beforehand


/*

for(initialization, condition; increment/decrement){


statement

}





for(let i=0; i<=10; i++){

    console.log(i);

}




//Print even numbers

for(let i=0; i<=10; i++){

    if(i%2==0){
        console.log(i, " This is even number");
    }
 

}





//Example: Print the numbers from 10 to 1

for(let i=10; i>=0; i--){

    console.log(i);
}




let i:number;

for(i=0; i<=10; i++);

console.log(i);

//If there is no statement "i" will keep repeat and print the final number.




//Usage of break

for(let i=0; i<10; i++){

    console.log(i);

   if(i==5){
    break;

}



}




//Usage of continue

for(let i=0; i<=10; i++){

    if(i==5){

        continue;
    }

    console.log(i);
}

//Continue is a jumping statement

*/


//continue

for(let i=0; i<=10; i++){

    

    if(i==3 || i==5 || i==7){

        continue;
    }

    console.log(i);
}