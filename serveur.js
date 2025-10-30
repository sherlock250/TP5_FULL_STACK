// Import du module http
const http = require('http');

// Création du serveur
const server = http.createServer((req, res) => {
  // Définir l'en-tête HTTP
  res.writeHead(200, { 'Content-Type': 'text/plain' });
  
  // Envoyer la réponse
  res.end('Bonjour depuis le serveur Node.js !');
});

// Écouter sur le port 4000
server.listen(4000, () => {
  console.log('Serveur démarré sur http://localhost:4000');
});
