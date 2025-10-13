// Fonction qui fusionne plusieurs profils utilisateurs
function fusionnerProfils(...profils) {
  // On combine tous les objets grâce à reduce et spread
  const profilFusionne = profils.reduce((acc, profil) => {
    return { ...acc, ...profil };
  }, {}); // {} = point de départ vide

  console.log("Profil fusionné :", profilFusionne);
  return profilFusionne;
}

// Exemple d'utilisation
const profil1 = { nom: "Ange", age: 25 };
const profil2 = { pays: "Côte d’Ivoire", langue: "Français" };
const profil3 = { hobby: "Code", profession: "Développeur Full Stack" };

// Fusion
fusionnerProfils(profil1, profil2, profil3);

// Résultat affiché :
// Profil fusionné : {
//   nom: 'Ange',
//   age: 25,
//   pays: 'Côte d’Ivoire',
//   langue: 'Français',
//   hobby: 'Code',
//   profession: 'Développeur Full Stack'
// }
