// function rollDice(pips: number): number{
//     let roll: number = Math.floor(Math.random() * pips) + 1;
//     return roll;
// }

// function rollDiceAndPrint(pips: numbers = 6): void{
//     let roll: number = Math.floor(Math.random() * pips) + 1;
//     console.log(roll);
// } 

// (pips: number = 6) => {
//     let roll: number = Math.floor(Math.random() * pips) + 1;
//     return roll;
// }

const rollDice = (pips: number = 6): number => Math.floor(Math.random() * pips) + 1;

// console.log(rollDice());
// console.log(rollDice(8));

export {}