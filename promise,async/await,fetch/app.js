// learn Promise method

const maPromesse = new Promise((resolve,reject) => {
    const dataOk = true;

    if(dataOk){
        resolve(" Succès : données reçues !");

    }else{
        reject(" Erreur : impossible de récupérer les données.");
    }
});

maPromesse.then(result => console.log(result)).catch(err => console.error(err));