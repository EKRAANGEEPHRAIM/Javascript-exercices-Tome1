const profilUtilisateur = ({name,age,country})  => {

    return`Je m appelle ${name}, j ai ${age} et je viens de ${country}`
};

const user = {
    name:"Ange",
    age:25,
    country:"Ivory Coast"

};

const userWithLanguage = {...user,language:"English"};

console.log(profilUtilisateur(user));
