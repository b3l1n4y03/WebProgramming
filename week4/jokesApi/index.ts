import fetch from 'node-fetch';
import * as readline from 'readline';

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

async function fetchCategories(): Promise<string[]> {
    const response = await fetch('https://v2.jokeapi.dev/categories');
    const data = await response.json();
    return data.categories;
}

async function fetchJoke(category: string, type: string): Promise<any> {
    const response = await fetch(`https://v2.jokeapi.dev/joke/${category}?type=${type}`);
    const jokeData = await response.json();
    return jokeData;
}

function askQuestion(query: string): Promise<string> {
    return new Promise(resolve => rl.question(query, resolve));
}

async function main() {
    const categories = await fetchCategories();
    console.log('Beschikbare categorieën:', categories.join(', '));

    let another = 'ja';

    while (another.toLowerCase() === 'ja') {
        let category = await askQuestion('Kies een categorie: ');
        while (!categories.includes(category)) {
            console.log('Ongeldige categorie. Probeer opnieuw.');
            category = await askQuestion('Kies een categorie: ');
        }

        let type = await askQuestion('Kies een type grap (single, twopart): ');
        while (type !== 'single' && type !== 'twopart') {
            console.log('Ongeldig type. Kies "single" of "twopart".');
            type = await askQuestion('Kies een type grap (single, twopart): ');
        }

        const joke = await fetchJoke(category, type);

if (joke.error) {
    console.log(`Er ging iets mis bij het ophalen van de grap: ${joke.message}\n`);
} else {
    if (type === 'single') {
        if (joke.joke) {
            console.log(`\nGrap: ${joke.joke}\n`);
        } else {
            console.log('\nGeen grap gevonden voor deze categorie en type.\n');
        }
    } else if (type === 'twopart') {
        if (joke.setup && joke.delivery) {
            console.log(`\nSetup: ${joke.setup}`);
            console.log(`Delivery: ${joke.delivery}\n`);
        } else {
            console.log('\nGeen grap gevonden voor deze categorie en type.\n');
        }
    }
}
        another = await askQuestion('Wil je nog een grap? (ja/nee): ');
        while (another.toLowerCase() !== 'ja' && another.toLowerCase() !== 'nee') {
            console.log('Antwoord aub met "ja" of "nee".');
            another = await askQuestion('Wil je nog een grap? (ja/nee): ');
        }
    }

    console.log('Bedankt voor het lachen! Tot ziens.');
    rl.close();
}

main();
