// function with Promise
function checkAge(age){
    return new Promise((resolve,reject) => {
    if (age >= 18){
        console.log("Tu es majeur!");
    }else{
        console.log("Tu es mineur")
    }
    })
}

checkAge(25).then(result => console.log(result)).catch(err => console.error(err) );