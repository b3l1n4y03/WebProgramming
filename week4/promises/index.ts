import { readFile } from "fs";
import * as readline from "readline-sync";

const promise = new Promise<number>((resolve, reject) => {
    setTimeout(() => {
        resolve(4);
    }, 5000);
});

function multiply(a:number, b:number): Promise<number>{
    return new Promise<number>((resolve, reject) =>{
        setTimeout(() =>{
            resolve(a*b)
        }, 1000);
    })
}

let a : number = readline.questionInt("Geef getal a: ")
let b : number = readline.questionInt("Geef getal b: ")

multiply(a,b).then((result) =>{
    console.log(result);
})

promise.then((result: number) => {
    console.log(result);
});

const fileName : string = readline.question("Geef bestandnaam in: ")

export {}