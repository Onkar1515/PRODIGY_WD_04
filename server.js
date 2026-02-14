
const WebSocket = require('ws');

const wss = new WebSocket.Server({ port: 3000 });

wss.on('connection', function connection(ws) {
    console.log('User connected');

    ws.on('message', function incoming(message) {
        console.log('Received:', message.toString());

        // Broadcast message to all connected clients
        wss.clients.forEach(function each(client) {
            if (client.readyState === WebSocket.OPEN) {
                client.send(message.toString());
            }
        });
    });

    ws.on('close', () => console.log('User disconnected'));
});

console.log('WebSocket server running on ws://localhost:3000');
