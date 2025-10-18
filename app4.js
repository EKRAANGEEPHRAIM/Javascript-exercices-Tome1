function getWeather () {
    return new promise (resolve => {
        setTimeout(() => resolve ("Il fait beau!"),2000);
    } );
}

async function displayWeather  ()  {
    console.log("⏳ Chargement...");
    const mar = await getWeather();
    console.log(mar);
    console.log("✅ Fini !");
}