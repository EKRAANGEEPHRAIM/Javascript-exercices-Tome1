async function getDataSafe() {
    try{
        const res = await  fetch("https://jsonplaceholder.typicode.com/unknownURL");
        if(!res.ok) throw new Error("Erreur HTTP!");
        const data = await res.json();
        console.log(data)
    }catch (err) {
        console.error("an erreur was happening:",err.message);

    }
    
}

getDataSafe();