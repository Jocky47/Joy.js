//JAVASCRIPT EXERCISES :if, else if ,else,and Ternary

//BEGINNER EXERCISES

// Check Age group :if age < 13 "child", if age <20→ "Teen", Else → "Adult" NO.1
let age =13;
let group;
if ( age < 13 ) {
    group = "child";
} else if(age < 20) {
    group ="teen" 
} else {
    group = "Adult";
}
console.log(group);



//Even or Odd, Given a number:if even →"Even number",else →  "Odd number" NO.2  
let num = 11;
if (num % 2 === 0){
    console.log("even number" );
} else {
    console.log("odd number");
}

//password check:if passward ==="admin123" → "Access granted", Else →" Denied" NO.3
let password = "admin123";
if (password === "admin123") {
    console.log("Access granted");
}else{
    console.log("Access denied");
}


//Temperature status:< →"Freezing", 0 to 25 → "Normal", >25→ "Hot". NO.4
let tem = 30;
if (tem < 0){
  console.log("freezing");
}else if (tem <= 25){
  console.log("normal;"); 
}else if (tem > 25) {
  console.log("hot");
}


//compare two numbers:Print the larger one , if equal→"Equal". NO.5
let a = 6;
let b = 2;
if ( a > b){
    console.log(a);
}else if (b > a){
    console.log(b);
}else{
    console.log("Equal;")
}

    
//Ternary:login status: isLoggedIn ?"Welcome back":"Please log in". NO.6
let isLoggedIn = true;
let message = isLoggedIn ? "Welcome back":"please login;"
console.log(message);


//Ternary:Score Result : Score >= 50?"Pass" : "Fail"NO.7
 let score = 60;
 let  result = score >= 50 ? "Pass" : "Fail";
 console.log(result);




 //MEDIUM-LEVEL EXERCISES


//Grading System: 90 to 100 → "A", 80 tO 89 → "B", 70 to 79 → "C", 60 to 69 → "D", Below 60 → "F". NO.8

 let Score = 85;
 if (score >= 90  && score <= 100 ) {
    console.log("A");
 }else if (score >= 80 && score <= 89) {
    console.log("B");
 }else if (score >= 70 && score <= 79 ) {
    console.log("C");
 }else if (score >= 60  && score <= 69) {
    console.log("D");
 }else ( score < 60){
    console.log("F");
 }
  
 


 //Traffic Light Logic:red →"STOP", yellow → "READY",green → "GO".NO.9
 let light = "yellow";
 if(light ==="red"){
   console.log("STOP");
 } else if (light === "Yellow"){
    console.log("READY");
 }else if (light === "green"){
    console.log("GO");
 }else{
    console.log("Invalid color");
 }


 //Login Role System:admin → "Full access", editor→ "Edit only",  viewer → "Ready only",anything else → "No access".NO.10
 let role = "editor";
 if (role ==="admin"){
    console.log("Full access");
 } else if (role ==="editor"){
    console.log("Edit only");
 } else if (role==="viewer"){
    console.log("Ready only");
 }else{
    console.log("No access");
 }

 
 //Discount Calculator:vip → 20% discount,regular → 5% discount,else → no discount.NO.11
 let price = 2000;
 let customerType="vip";
 let discount = 0;
 if (customerType==="vip"){
   discount=20;
 }else if(customerType==="regular"){
   discount=5;
 } else {
   discount = 0;
 }
 let finalPrice=price-(price*discount/100);
 console.log("final price:$" + finalPrice);


 //Max of Three Numbers :Print the Largest number using if/else.NO.12
 let m = 30;
 let p = 25; 
 let q = 40;
 if (q>=m && q>= p){
   console.log("q");
 }else {
   console.log(largestNumber);
 }


 //Ternary:Driving Eligibility;if age>= 18 AND hasPermit → "You can drive",Else → "Not allowed".NO.13
 let ag =25;
 if (ag >= 18 && ag < 18){
   console.log("You can drive");
 }else{
   console.log("Not allowed");
 }


 //Weather Advisor:sunny →"Wear sunglasses",rainy→ "Carry umbrella",cloudy→ "Normal outfit,storm→"Stay inside".NO.14
 let weather ="rainy";
 if(weather ==="sunny"){
   console.log("Wear sunglasses ");
 }else if(weather ==="rainy"){
   console.log("carry umbrella");
 }else if(weather ==="cloudy"){
   console.log("Normal outfit");;
 }else if(weather ==="storm"){
   console.log("Stay inside");
 }else{
   console.log("unpredictable weather condition");
 }

 

//Nested if: ATM Withdraw:if amount > balance→ "insufficient funds",Else if amount% 100 !== 0→ "Amount must be multiplies of 100",Else→ "Withdraw successful".NO 15
 let balance =3000;
 let amount =10000;
 if (amount>balance){
  console.log("insufficient funds");
 } else if (amount%  100 !== 0){
  console.log("Amount must be multiplies of 100");
 } else {
  console.log("Withdraw successful");
 }