function printPlanets(planets:string[]): void{
    for (let planet of planets){
        console.log()
}
}

const planets: string[] = [
    "Mercurius",
    "Venus",
    "Aarde", 
    "Mars",
    "Jupiter",
    "Saturnus",
    "Uranus",
    "Neptunus"
];

const years: number[] = [2020,2021,2022,2023];
const bools: boolean[] = [true, false, true, false];

planets[2] = "Aarde";
planets[8] = "Plutp";

planets.push("Pluto");

for(let i=0;i<planets.length;i++){
    console.log(`planets`);
}

for (let planet of planets){
    console.log()
}

console.log(planets[0]);
console.log(planets[planets.length-1]);

export {}