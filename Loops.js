//Print numbers from 1 to 20 using a for loop.      NO.1 
for(let T = 1; T<=20; T++){
     console.log(T );
}





//Print even numbers from 2 to 20 using a while loop.        NO.2
let b = 2;
while(b<=20) {
    console.log(b);
    b+= 2;
} 



                                                                                                     
//Use...while to print numbers from 5 down 1.    NO.3
let p = 5;
do {
    console.log(p);
    p--;
} while (p>=1);







//Use nested loops to print a triangle pattern of stars.    NO .4
let rows = 10;
for(let k= 1; k <=rows; k++){
    let stars = "";

    for(let L = 1; L <= k; L++){
        stars +="*";
    }
    console.log(stars);
}




//Loop through an array of names using for...of.   NO.5
let names = ["Joy" ,"Peter", "Vivian","Sarah"];

 for (let name of names){
    console.log(name);
 }





 //loop through an object using for...in and print key:value pairs.    NO.6
 const user = {
    name:"Joy",
    gender:"female",
    age:"20"
 };
 for(const  key in user){
    console.log(key + ":" + user[key]);
 }




 //Create a multiplication table from 1 to 10 using nested loops.     NO.7
 for(let v = 1;v <=10;v++ ){
    for(let q = 1;q<=10;q++){
        console.log(`${v} x ${q} = ${v * q}`);
    }
 }





 //Loop through a 2D array and calculate the total sum.  NO.8
  let numbers = [
    [1, 2, 3],
    [4, 5 ,6],
    [7, 8 ,9]
];
let totalSum  = 0;
for(let i = 0;i < numbers.length;i++)
{
    for (let  j = 0;j< numbers[i].length;j++) {
        totalSum += numbers[i][j];
    }
}   
console.log("Total sum:",totalSum);






//Build a pattern generator function that outputs shapes using loops.  NO .9
function patternGenerator (type,size){
    let pattern = "";
   if(type ==="square"){
    for (let w= 1; i<=size;w++){
        for(let y = 1; y<=size;y++){
            pattern += "*";
        }
        pattern +="\n";
    }
   }

elseif (type === "triangle") {
    for(let w = size; w >= 1; w--){
        for(let y= 1; y<=w; y++){
             pattern += "*";
        }
         pattern +="\n";
    }
}

elseif (type === "reverseTriangle") {
    for(let w = size; w >= 1; w--){
        for(let y= 1; y<=w; y++){
             pattern += "*";
        }
         pattern +="\n";
    }
}

else{
    pattern =  "Unknown pattern type";
}
console.log(pattern);
}   
