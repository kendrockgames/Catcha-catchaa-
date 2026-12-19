// Copies PeerJS into www so multiplayer's library is bundled inside the app
const fs = require('fs');
fs.copyFileSync('node_modules/peerjs/dist/peerjs.min.js', 'www/peerjs.min.js');
console.log('PeerJS copied into www/');
