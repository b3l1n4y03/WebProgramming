import * as readline from "readline-sync";

const length : number = readline.questionFloat("Geef je lengte in (in m): ");
const weigth : number = readline.questionFloat("Geef je gewicht in (in kg): ");

const bmi : number = (length / weigth);

console.log(`je BMI is ${bmi}`)

export {}