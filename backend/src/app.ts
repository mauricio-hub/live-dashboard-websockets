import { WebSocket, WebSocketServer } from 'ws';

const PORT = 3000;

const wss = new WebSocketServer({ port: PORT });

wss.on('connection', (ws, request) => {
    console.log('Client connected');

    ws.on('error', console.error);

    const isFront2 = request.url === '/listener';

    ws.on('message', (data) => {
        console.log('Received: %s', data);
        const message = JSON.stringify({
            type: 'custom-message',
            source: isFront2 ? 'Front 2' : 'Front 1',
            payload: data.toString(),
        });

        wss.clients.forEach((client) => {
            if (client !== ws && client.readyState === WebSocket.OPEN) {
                client.send(message);
            }
        });
    });

    if (isFront2) return;
  //  ws.send('Hola desde el servidor');

    const timer = setInterval(() => ws.send('message from server'), 3000);
    ws.on('close', () => clearInterval(timer));
});

console.log(`Server running on ws://localhost:${PORT}`);
