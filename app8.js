// How work an error

async function fetchUser(id) {
  try {
    const res = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`);
    if (!res.ok) throw new Error("Utilisateur non trouvé");
    const user = await res.json();
    console.log(` ${user.name}`);
  } catch (error) {
    console.error("Erreur :", error.message);
  }
}

fetchUser(2);
fetchUser(9999);
