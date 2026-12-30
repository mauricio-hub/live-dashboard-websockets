# Relay — A small WebSocket demo

Relay is a small WebSocket practice app. Both pages can send messages. The server forwards each message to every other connected tab and skips the sender.

## Screenshots

![Front 1 dashboard showing the chat and server log](docs/screenshots/dashboard.png)

![Front 2 live chat showing the sent message](docs/screenshots/chat.png)

## Run locally

You need **two terminals and two browser tabs**. One HTTP server serves both pages on port 8080. Each tab opens its own WebSocket connection to the backend on port 3000.

Install Node.js and npm, then run the commands below from the project root. Keep both terminals open while testing.

**Terminal 1 — Install dependencies and start the WebSocket server**

```sh
npm install
npm run dev
```

You only need to run `npm install` on the first setup or when dependencies change.

**Terminal 2 — Serve both frontends**

```sh
npm run frontend
```

Run this command once. It opens Front 1 over HTTP with caching disabled. Click **Open Front 2** to launch the second tab, or open both links below manually.

| Browser tab | Page | WebSocket connection |
| --- | --- | --- |
| 1 | [Front 1 — Dashboard](http://127.0.0.1:8080/) | `ws://localhost:3000` |
| 2 | [Front 2 — Live chat](http://127.0.0.1:8080/listener.html) | `ws://localhost:3000/listener` |

## Try a round trip

1. Wait for **Connected** in both tabs. Front 1 logs only periodic server text (`message from server` or `mensajito`). The initial greeting stays hidden.
2. In Front 1, type `Hola` and click **Enviar** or press **Enter**. The input clears and Terminal 1 prints `Received: Hola`.
3. In Front 2, look for `Hola` labeled **Front 1**. Send `Hola de vuelta` and check **Chat** in Front 1 for the reply labeled **Front 2**.

Both pages display the source and text from the JSON message sent by the server.

```json
{
  "type": "custom-message",
  "source": "Front 1",
  "payload": "Hola"
}
```

Chat shows outgoing messages locally as **You** and incoming messages by sender. The dashboard statistics track only periodic server messages. **Clear log** clears the server list while preserving chat and statistics. If the connection drops, the dashboard disables **Enviar** and retries every three seconds.

Front 2 displays `Hola` as plain text and skips greetings and periodic updates. Open additional Front 2 tabs to see the same message arrive in every connected inbox. Each tab keeps the latest 100 messages it receives. Messages sent before connecting are not replayed.

## Explore the code

| File | What to look for |
| --- | --- |
| [backend/src/app.ts](backend/src/app.ts) | Node.js and TypeScript server using `ws`. Handles connections, sends periodic messages and wraps replies in JSON. |
| [frontend/chat.js](frontend/chat.js) | Shared message display, form and WebSocket connection. |
| [frontend/app.js](frontend/app.js) | Dashboard messages and activity chart. |
| [frontend/listener.js](frontend/listener.js) | Incoming messages for [Front 2](frontend/listener.html). |
| [frontend/index.html](frontend/index.html) and [frontend/style.css](frontend/style.css) | Dashboard layout and styling. |
