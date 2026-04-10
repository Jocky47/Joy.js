
//if...Else: A. Temperature Risk Analyzer       NO,1A
//Input:temperature in Celsius.
//Rules:less than 0:"Freezing risk" , 0-15:"Cold",16-30:"Normal", 31-40:"Hot",Above 40:"Danger zone "
//Additionally:
//if temperature is above 40 AND humidity >70,add"High heat=stroke risk".
//let temp=44;
//let humidity =80;   Push them to use nested if.
let temp = 44;
let humidity = 80;
let message ="";

if(temp < 0 ) {
    message = "Freezing risk";
}else if (temp>=0 && temp <=15){
    message = "Closed";
}else if (temp>=16 && temp<=30){
    message = "Normal";

}else if(temp>=31 && temp<=40){
    message = "Hot";
}else{
    
    message = "Danger zone";


if (humidity >70){
    message+= " - High heat-stroke risk";
}
}
  console.log(message)


  

   //  Payment Split Validator     NO1.B
   //  You have:
   // totalBill
   //  cashPaid
   // Rules:
   //  if cashPaid<totalBill'n "Insufficient payment by X amount"
   //  if equal'n "Exact payment"
   //  if more 'n "Change:X"
   //  let them calculate the different dynamically.
     let totalBill =500;
     let cashPaid = 650;
     let difference =cashPaid - totalBill;
     if(cashPaid<totalBill){
        console.log("Insufficient payment by " + Math. abs(difference) + "amount");

     }else if (cashPaid === totalBill){
        console.log("Exact payment");
     }else{
        console.log("Change: " + difference);
     }




     //App Rating Feedback          NO1.C
     //Input:rating from 1 to 5.
     //Rules:
     //5'n "Excellent"
     //4'n "Very good"
     //3'n "Average"
     //2'n "Below average"
     //Extra condition:
     //1'n "Poor"
     //If rating ≤ 2 AND user is a "premium" user,suggest:"Contact support for priority help".
     //let rating = 2;
     //let premium = true;
     let rating = 2;
     let premium =true;
     if(rating === 5){
        console.log("Excellent");
     }else if(rating === 4){
        console.log("Very good");
     }else if(rating === 3){
        console.log("Average");
     
     }
     else if(rating ===1){
        console.log("Poor");
         if (rating<= 2 && premium === true)
     {
       console.log("contact support for priority help");
    }
        
     }
     else{
        console.log("Invalid rating");
     }



          

     //SWITCH              NO2.D

     //Subscription Plan Router
     //input:plan type: "free","basic","pro","enterprise".
     //Use switch .
     //Return:
     
     //free'n "Limited access"
     //basic'n "Full access, no analytics"
     //pro'n "Every access + analytics"
     //enterprise'n "Everything + dedicated support"
     //Add a fallback : "Unknown plan" .
     let plan = "basic";
     switch(plan){
        case "free":
            console.log("limited access");
            break;
        case "basic":
            console.log("Full access, no analytics");
             break;
        case "pro":
            console.log("Every access + analytics");
            break;
        case "enterprise":
            console.log("Everything + dedicated support");
            break;
        default:console.log("Unknown plan");
     }






     //Country to Continent Mapper        NO2.E
     //Input: country code: "UG","FR","US","CN","BR".
     //Use switch to map each country to a continent.
     //if a country is not listed, return "Continent unknown".
     let countryCode  = "UG";
    
     switch(countryCode){
        case "UG":
         console.log("Africa");
            break;
        case "FR":
          console.log("Europe")  ;
            break;
        case "US":
           console.log("North America");   
            break;
        case "CN":
         console.log("Asia") ;
            break;
        case "BR":
            console.log("South America"); 
            break;
        default:
        console.log (" Continent unknown"); 

     } 


    

     //Restaurant Menu Pricing       NO2.F
     //Input: itemCode
     //1'n Pizza (12)
     //2'n Burger(8)
     //3'n Past(10)
     //4'n Juice(4)

     //Then add:
     //If customer is a student, apply 20% discount.
     //This forces them to combine switch + if logic.
     let itemCode =1;
     let isStudent = true;
     let price;

     switch(itemCode){
        case 1:
            console.log(" Pizza(12)");
            break;
        case 2:
            console.log("Burger(8)");
            break;
        case 3:
            console.log("Past(10)");
            break;
        case 4:
            console.log("Juice(4)");
            break;
        default:
            console.log("Invalid itemCode");
     }
     if(price > 0){
        if (isStudent){
            price = price * 0.8;
        }
        console.log("Final Price");
     }
      




     //TERNARY    NO3.G
     //Shipping Fee

     //If weight > 10kg 'n fee= 25
     //Else fee = 10
     //But if country is local'n divide fee by 2.

     //Use ternary inside a ternary.
     let weight = 12;
     let country = "local";
     let fee = country ==="local"
         ?(weight > 10 ? 25 : 10)/2
         :(weight > 10 ? 25 : 10);
    console.log("shipping fee =", fee);

    
    
      


    //Login Attempt lockout     NO3.H
    //input:attempts
    //Results:
    //attempts > 3 ?"Account locked ":"Try again"
    //Simple but used real systems.
    let attempts =4;
    let result =attempts > 3
        ? "Account locked"
        :"Try again";
    console.log(result);




    //Exam Pass Checker           NO3.I
    //input:Score
    //Return:
    //score >=50?"Pass" : score>=45? "Supplementary exams" : "Fail"
    //This trains nested ternaries.
    let score = 47;
    let mess = score >= 50
        ?"Pass"
        : score >=45
        ?"Supplementary exams"
        : "Fail"
        console.log(mess);




       


        //Combine All Three           NO4.J
        //Smart Vending Machine
        //Inputs:
        //productCode(switch)
        //balance
        //member(true/false)
        //Products:
        //A1'n Soda (price 3)
        //B1'n Chips (price 2)
        //C1'n Water(price 1)
        //D1'n Chocolate(price 4)
        //Rules:
        //Members get 10% discount
        //If balance < price'nc "Balance too low by X"
        //Else'n "Dispensed"
        //Then add ternary:finalPrice> 3?
        //"Premium item": "Standard item"
        //This is a perfect end- to- end logic flow.
        let productCode ="A1'n";
        let balance = 2.5;
        let member = true;
        let amount;
        switch (productCode){
            case "A1":
            console.log("Soda(price 3)");
                 break;
            case "B1":
            console.log("Chips(price 2)");
                 break;
            case "C1":
            console.log("Water(price 1)");
                 break;
            case "D1":
            console.log("Chocolate(price 4)");
            default:
             console.log("Invalid productCode");
             amount = null;
            
        }
        if (amount !== null){
            let finalPrice = member ? price * 0.9 : price;
            finalPrice = Number(finalPrice.toFixed(2));
            if(balance < finalPrice){
                let shortage  = (finalPrice - balance).toFixed(2);
                console.log("Balance too low by " + shortage);
            }else {
                console.log("Dispensed " + productCode);
            }
            let itemType = finalPrice > 3?
            "Premium item": "Standard item";
            console.log("itemType");
        }
        


