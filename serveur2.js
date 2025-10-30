const http = require('http');

// Récupération du port passé en argument, sinon port par défaut 4000
const port = process.argv[2] || 4000;

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain' });
  res.end('Bonjour depuis le serveur Node.js !');
});

// Écoute sur le port spécifié
server.listen(port, () => {
  console.log(`Serveur démarré sur http://localhost:${port}`);
});
