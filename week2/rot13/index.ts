import readlineSync from 'readline-sync';

const alfabet: string[] = [
  'a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', 'k', 'l', 'm',
  'n', 'o', 'p', 'q', 'r', 's', 't', 'u', 'v', 'w', 'x', 'y', 'z'
];

function encodeRot13(input: string): string {
  let resultaat = '';
  for (let i = 0; i < input.length; i++) {
    let letter = input[i];
    let index = alfabet.indexOf(letter);
    if (index !== -1) {
      let nieuwIndex = (index + 13) % 26;
      resultaat += alfabet[nieuwIndex];
    } else {
      resultaat += letter;
    }
  }
  return resultaat;
}

let invoer: string = readlineSync.question('Enter a string: ');
let gecodeerd: string = encodeRot13(invoer);
console.log(gecodeerd);
