function showChat(sender, text, mine = false) {
  const chat = document.getElementById('chatMessages');
  const bubble = document.createElement('div');
  const label = document.createElement('small');
  const body = document.createElement('p');
  if (mine) bubble.className = 'mine';
  label.textContent = sender + ' · ' + new Date().toTimeString().slice(0, 5);
  body.textContent = text;
  bubble.append(label, body);
  chat.append(bubble);
  if (chat.children.length > 100) chat.firstElementChild.remove();
  chat.scrollTop = chat.scrollHeight;
}

function connectChat(endpoint, onServerMessage) {
  const input = document.getElementById('messageInput');
  const send = document.getElementById('sendMessage');
  const status = document.getElementById('status');
  let socket;

  document.getElementById('messageForm').onsubmit = (event) => {
    event.preventDefault();
    if (!input.value.trim() || socket.readyState !== WebSocket.OPEN) return;
    socket.send(input.value);
    showChat('You', input.value, true);
    input.value = '';
    input.focus();
  };

  function connect() {
    socket = new WebSocket(endpoint);
    socket.onopen = () => {
      send.disabled = false;
      status.textContent = 'Connected';
      status.className = 'active';
    };
    socket.onmessage = ({ data }) => {
      if (data === 'mensajito' || data === 'message from server') {
        onServerMessage?.(data);
        return;
      }
      if (typeof data !== 'string' || !data.startsWith('{')) return;
      try {
        const message = JSON.parse(data);
        if (message.type === 'custom-message') showChat(message.source, message.payload);
      } catch {
        // Ignore malformed server frames.
      }
    };
    socket.onclose = () => {
      send.disabled = true;
      status.textContent = 'Disconnected · retrying';
      status.className = '';
      setTimeout(connect, 3000);
    };
  }
  connect();
}
