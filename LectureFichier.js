// Import du module fs
const fs = require('fs');

// Message d'attente
console.log("Reading file, please wait...");

// Lecture du fichier data.txt
fs.readFile('data.txt', 'utf8', (err, data) => {
  if (err) {
    console.error('Erreur de lecture :', err);
    return;
  }

  // Affichage du contenu du fichier
  console.log('Contenu du fichier :');
  console.log(data);
});
