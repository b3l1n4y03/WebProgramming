import * as readline from "readline-sync";

let count: number = readline.questionInt("Hoeveel getallen wil je optellen? ");

let numbers: number[] = [];
for (let i = 0; i < count; i++) {
  let value = readline.questionFloat(`Geef getal ${i + 1} in: `);
  numbers.push(value);
}

let total = 0;
for (let i = 0; i < numbers.length; i++) {
  total += numbers[i];
}

console.log(`De som van de ingevoerde getallen is: ${total}`);

export {}