let count: number = 0;

function increment(): Number{
    return count++;
}

count = 5;
console.log(increment());

export {}