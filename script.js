const chatBox = document.getElementById("chatBox");
const userInput = document.getElementById("userInput");

function appendMessage(text, sender) {
    const msgDiv = document.createElement("div");
    msgDiv.classList.add("message", sender);
    msgDiv.textContent = text;
    chatBox.appendChild(msgDiv);
    chatBox.scrollTop = chatBox.scrollHeight; // auto scroll
}

function sendMessage() {
    const message = userInput.value.trim();
    if (!message) return;
    appendMessage(message, "user");
    userInput.value = "";

    // Tampilkan AI sedang mengetik
    const typingMsg = document.createElement("div");
    typingMsg.classList.add("message", "bot");
    typingMsg.textContent = "AI sedang mengetik...";
    chatBox.appendChild(typingMsg);
    chatBox.scrollTop = chatBox.scrollHeight;

    fetch("/chat", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ message: message })
    })
    .then(res => res.json())
    .then(data => {
        chatBox.removeChild(typingMsg); // hapus typing
        appendMessage(data.reply, "bot");
    })
    .catch(err => {
        chatBox.removeChild(typingMsg);
        appendMessage("Terjadi error: " + err, "bot");
    });
}

// kirim enter
userInput.addEventListener("keypress", function(e) {
    if (e.key === "Enter") sendMessage();
});
