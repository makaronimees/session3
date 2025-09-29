function nameVertical(name) {
        console.log(name)
        for(i in name){
            console.log(name[i])
        }
 }

 function code(n) {
   return (n < 100) ?  "Not a valid code" :  
   (n<200) ? "Informational response" : 
   (n<300) ? "Successful responses" : 
   (n<400) ? "Redirection messages" : 
   (n<500) ? "Client error responses" : 
   (n<600) ? "Server error responses" : "Invalid code"
    
 }

function compareVariables(var1, var2) {
    return (var1===var2) ? console.log("The two variables have the same value and type") : 
       (var1==var2) ? console.log("The two variables have the same value but not the same type" + " the type of var1: " + typeof var1 + "  the type of var2: " + typeof var2) :
        console.log("The two variables do not have the same value nor the same type")
 }

function fibonacci(n){
    let i=2
    let n1=0
    let n2=1
    console.log(n1)
    console.log(n2)
   while(i<=n){
    let n3=n2+n1
    console.log(n3)
    n1=n2
    n2=n3
    i++
   }

    
}
fibonacci(7)
compareVariables ("3", 3)

let courses = ["WAD", "SoftwareEngineering", "WebSecurity", "OOP"];
let i = 0;

for (;;) {
    if(i>=courses.length){
        break
    }
    else{
        console.log(courses[i])
        i++
    }
}

let userName = "Andrew"
let userAge = 21
let userPets=["Cat", "Dog", "Hamster"]
let userBalance=1200
const EVERY_DAY_SPENDING=15.3
let everyDaySpendingPerPet=6
let daysSurvived=0
nameVertical("pille")
let j = 1
while(j<700){
    console.log(j , code(j))
    j+=100
}


//console.log("Text", variable) allows you to write to the console
while (userBalance > 0) {
	let spending = EVERY_DAY_SPENDING + everyDaySpendingPerPet * userPets.length
	userBalance -= spending
	daysSurvived++
}

console.log("User have sufficient money for " + daysSurvived + " days")
console.log("User Name", userName)
console.log("User Age", userAge)
console.log("User Balance", userBalance)
console.log("Every day spending per pet", everyDaySpendingPerPet)
console.log("User Days survived", daysSurvived)