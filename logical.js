//3.11
let age = 19;
console.log(age >= 18 && age < 30);


//3.12
/*let isAdmin = false;
let isUser = true;
if(isAdmin || isUser){
    console.log("you have access");
}*/

//3.13
/*let isAdmin = false;
if(isAdmin !== true){
    console.log("not true");
}*/

//3.14
let num1 = 12;
let num2 = 14;
if(num1 > 10 && num1 % 2 === 0){
    console.log('${num1} is greater than 10 and is even.')
} else {
    console.log('${num1} not greater than 10 and is not even.')
}
if(num2 > 10 && num2 % 2 === 0){
    console.log('${num2} is greater than 10 and even')
} else {
    console.log('${num2} not greater than 10 and not even ')
}