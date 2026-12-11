function add(a: number, b: number): number {
    return a + b;
}

function subtract(a: number, b: number): number {
    return a - b;
}

function multiply(a: number, b: number = 1): number {
    return a * b;
}

function divide(a: number, b: number = 1): number {
    return a / b;
}

const addArrow = (a: number, b: number): number => a + b;
const subtractArrow = (a: number, b: number): number => a - b;
const multiplyArrow = (a: number, b: number = 1): number => a * b;
const divideArrow = (a: number, b: number = 1): number => a / b;

const result = divide(multiply(add(4, 5), subtract(6, 3)), 2);
console.log(result)

export {}