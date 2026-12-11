interface Ingredient {
  naam: string;
  hoeveelheid: string;
  prijs: number;
}

interface Recept {
  naam: string;
  beschrijving: string;
  personen: number;
  ingredienten: Ingredient[];
}

let lasagnevellen: Ingredient = {
  naam: "Lasagnevellen",
  hoeveelheid: "1 pak",
  prijs: 3
};

let gehakt: Ingredient = {
  naam: "Gehakt",
  hoeveelheid: "500g",
  prijs: 3
};

let ui: Ingredient = {
  naam: "Ui",
  hoeveelheid: "1",
  prijs: 2
};

let look: Ingredient = {
  naam: "Look",
  hoeveelheid: "1 teentje",
  prijs: 2
};

const lasagne: Recept = {
  naam: "Lasagne",
  beschrijving: "Lekkere lasagne",
  personen: 4,
  ingredienten: [lasagnevellen, gehakt, ui, look]
};

const totaleKostprijs = lasagne.ingredienten.reduce(
  (totaal, ingredient) => totaal + ingredient.prijs,
  0
);

console.log(`Recept: ${lasagne.naam}`);
console.log(`Beschrijving: ${lasagne.beschrijving}`);
console.log(`Personen: ${lasagne.personen}`);
console.log("Ingredienten:");
lasagne.ingredienten.forEach(ingredient => {
  console.log(`- ${ingredient.hoeveelheid} ${ingredient.naam}`);
});
console.log(`Totale kostprijs: ${totaleKostprijs} euro`);

export {};
