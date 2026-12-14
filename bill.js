// bill.js - split the bill between friends
const billText = "87";
const friends = 4;
const wallet = 25;
const bill = Number(billText);
const leftover = bill % friends;
const share = (bill - leftover) /friends;
const isEven = friends % 2 === 0;
const canPay = wallet >= share && bill > 0;
const invalidNumber = Number("ten");
// Number("en") returns NaN because "ten" cannot be converted into a number.
console.log("Bill:", bill);
console.log("Friends:", friends);
console.log("Each friend pays:", share);
console.log("Leftover:", leftover);
console.log("is even:", isEven);
console.log("Can pay:", canPay);
console.log("Invalid number:", invalidNumber);