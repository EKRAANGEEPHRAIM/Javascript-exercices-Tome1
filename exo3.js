//Rest...

// recupère le"reste" des valeurs

const [a,...reste] = [1,2,3];

console.log(a);
console.log(reste);


//AN Example

const fruits = ["pomme", "banane"];
const legumes = ["carotte", "tomate"];
const boissons = ["eau", "jus"];

const aliments = [...fruits,...legumes,...boissons];

console.log(aliments)