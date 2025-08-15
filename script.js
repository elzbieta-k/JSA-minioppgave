const products = [
  { name: "Smartphone", price: 800, category: "electronics" },
  { name: "Headphones", price: 150, category: "electronics" },
  { name: "Coffee Maker", price: 100, category: "home appliances" },
  { name: "Blender", price: 250, category: "home appliances" },
  { name: "Laptop", price: 1200, category: "electronics" },
  { name: "T-shirt", price: 50, category: "clothing" },
  { name: "Sneakers", price: 300, category: "clothing" },
];

/*
  Case 1. 
Finn de mest prisgunstige varene for Alva
Bruk .filter() for å hente ut alle produkter som koster mindre enn 200 gullmynter. Disse varene selger hun ofte ut raskt, og hun vil gjerne ha dem samlet i en liste.

Lag en liste med produktnavnene for rask oversikt
Bruk .map() for å lage en liste som kun inneholder navnene på produktene. Alva vil bruke denne listen til å skrive ut skilt i butikken.

Finn de populære elektronikk-varene
Alva elsker elektronikk, men hun har mistet oversikten over hva som finnes i denne kategorien. Bruk en kjedet kombinasjon av .filter() og .map() for å lage en liste som kun inneholder navnene til produktene i kategorien "electronics".

Finn luksusproduktene i Alvas sortiment
Bruk .some() for å sjekke om det finnes produkter som koster mer enn 1000 gullmynter. Hvis ja, vil Alva legge dem i et spesielt luksushjørne i butikken.

Regn ut verdien av hele Alvas lager
Bruk .reduce() for å finne den totale kostnaden av alle produktene. Alva må vite dette for å sette riktig pris på forsikringen av varene sine.
*/
console.log(products);

//De mest prisgunstige varene for Alva
const mostAffordableItems = products.filter((product) => product.price < 200);
console.log(mostAffordableItems);

//En liste med produktnavnene for rask oversikt
const listWithOnlyNames = products.map((product) => product.name);
console.log(listWithOnlyNames);

//de populære elektronikk-varene
const mostPopularElectronic = products
  .filter((product) => product.category === "electronics")
  .map((product) => product);

console.log(mostPopularElectronic);

//Luksusproduktene
let luxuriousCorner;
if (products.some((product) => product.price > 1000)) {
  luxuriousCorner = products.filter((product) => product.price > 1000);
}

console.log(luxuriousCorner);

//verdien av hele Alvas lager
const shopValue = products.reduce(
  (acc, currentValue) => acc + currentValue.price,
  0
);
console.log(shopValue);

/*
 Case 2: 
Alva har bestemt seg for å rydde opp i lageret sitt ved å kjøre et stort salg. Hun trenger din hjelp til å analysere produktene og finne de beste måtene å sette opp tilbudene på.
*/

// Finn alle produkter som koster mindre enn 200 – disse skal få en ekstra rabatt for å bli solgt ut raskt.
const tilbud = 0.1;

const productsWithDiscount = products
  .filter((product) => product.price < 200)
  .map((product) => ({ ...product, price: product.price * (1 - tilbud) }));

console.log(productsWithDiscount);

// Lag en liste med navnene på alle produktene - slik at Alva kan printe ut et reklameark for salget.
const namesOfProducts = products.map((product) => product.name);

// Finn navnene på alle produkter i kategorien "clothing" – klær selger alltid godt, og Alva vil markedsføre disse spesielt.
const clothingProducts = products
  .filter((product) => product.category === "clothing")
  .map((product) => product.name);
console.log(clothingProducts);

// Sjekk om det finnes produkter som koster mer enn 1000 – de dyre produktene kan være litt vanskelige å selge, og Alva vurderer å gi spesialtilbud på dem.
const productsForMoreThan1000 = products.some(
  (product) => product.price > 1000
);
console.log(
  `Has Alva et product for more than 1000:`,
  productsForMoreThan1000 ? "yes" : " no"
);

// Regn ut hvor mye hele lageret er verdt før salget starter - Så Alva vet hvor mye hun kan tjene.
const totalValue = products.reduce(
  (acc, currentValue) => acc + currentValue.price,
  0
);

console.log(totalValue);
