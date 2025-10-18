



// function 

function getPost () {
    return new Promise(resolve => {
        setInterval( () =>  resolve("En attente"),1000 )
    })
}

 async function showPost () {
    console.log(" En chargement");
    const data1 = await getPost();
    console.log(data1);
    console.log("Finish");
 }

 showPost();