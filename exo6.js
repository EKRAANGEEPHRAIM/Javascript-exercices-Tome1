// function with Rest 


function addition (...nombres){
    return nombres.reduce((total,valeur) => total * valeur,1);
}

console.log(addition(1,2,3,4))