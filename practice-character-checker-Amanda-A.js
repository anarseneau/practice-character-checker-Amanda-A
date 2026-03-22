const readlineSync = require('readline-sync');
console.log("Enter a word or phrase and an index number, and I will tell you the exact letter of the word/phrase that displays at that index number. Let's play!");

let userString = readlineSync.question("Enter a word: ");
let index = readlineSync.question("Enter a number: ");
index = Number(index);

let character = userString[index];
console.log("The character at index " + index + " is: " + character);