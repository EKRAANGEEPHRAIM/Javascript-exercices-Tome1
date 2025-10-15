const profilUtilisateur = ({name,age,country})  => {

    return`Je m appelle ${name}, j ai ${age} et je viens de ${country}`
};

const user = {
    name:"Ange",
    age:25,
    country:"Ivory Coast"

};



console.log(profilUtilisateur(user));
