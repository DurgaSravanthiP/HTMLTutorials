// console.log("Apna College");
// fname="Sravanthi";
// console.log(fname);
let gameNum = 81;
let userNum = prompt("Guess the game Number: ");
while(userNum!=gameNum){
    userNum = prompt("You entered wrong number. Guess Again: ");
}
console.log("Congratulations, You entered the right Number");