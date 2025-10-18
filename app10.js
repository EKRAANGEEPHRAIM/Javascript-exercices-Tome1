async function getMultiplePosts() {
  try {
    const post1 = await fetch('https://jsonplaceholder.typicode.com/posts/1').then(res => res.json());
    const post2 = await fetch('https://jsonplaceholder.typicode.com/posts/2').then(res => res.json());
    
    console.log(post1, post2)
  } catch (error) {
    console.error("Erreur:", error);
  }
}

getMultiplePosts();
