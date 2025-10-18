async function getPost() {
  try {
    const response = await fetch('https://jsonplaceholder.typicode.com/posts/1');
    const data = await response.json(); // on attend que la réponse soit convertie en JSON
    console.log(data);
  } catch (error) {
    console.error("Erreur:", error);
  }
}

getPost();
