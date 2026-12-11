import * as readline from "readline-sync";

// // let id : number = 1;
// let id : number | null = 0;
// // const str : string = `Hello world ${id}`;
// const str : string = "Hello world" + id + "!";

// // console.log(id/0);
// // console.log(parseInt("Hello world"));
// // console.log(str)

// if (id !== null){
//     console.log(id.toString() + 1)
// }
// let isLightOn : boolean = true
// console.log(isLightOn)

let name : string = readline.question("What is your name? ");

// let age : number | undefined = undefined;
// do {
//     age = Number(readline.question("What's your age? "));
//     if (isNaN(age)){
//         console.log("Input valid number please");
//     }
// } while (isNaN(age));

let age : number = readline.questionInt("What is your age? ", {limitMessage: "I only like numbers :p"});

// let age : number = Number(readline.question("What's your age? "));
// let age : number = parseInt(readline.question("What's your age?"));

let answer : boolean = readline.keyInYNStrict("Do you like typescript? ");


if (answer){
    console.log("Me too!");
} else{
    console.log("No way :(");
}


console.log(`Hello ${name}! And you are ${age} years old! `)

// Math.pow(2,4)

export {}