
const ws = new WebSocket("ws://localhost:3000");
const chatBox = document.getElementById("chat-box");

ws.onmessage = function(event) {
    const msg = document.createElement("div");
    msg.textContent = event.data;
    chatBox.appendChild(msg);
};

function sendMessage() {
    const input = document.getElementById("messageInput");
    ws.send(input.value);
    input.value = "";
}
