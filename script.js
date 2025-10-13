//spread Destructuring

//Permet de copier et de fusionner des elements d un tableaux
const nombres = [1,2,3,4];

const nouveaux = [...nombres,5,6];

console.log(nouveaux);


//Rest...

// recupère le"reste" des valeurs

const [a,...reste] = [1,2,3];

console.log(a);
console.log(reste);