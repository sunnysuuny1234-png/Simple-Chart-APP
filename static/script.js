const messagesDiv = document.getElementById("messages");
const form = document.getElementById("sendForm");
const usernameInput = document.getElementById("username");
const messageInput = document.getElementById("message");

// Get avatar URL (Dicebear)
function getAvatar(name) {
    return `https://api.dicebear.com/7.x/bottts/svg?seed=${name}`;
}

async function fetchMessages() {
    const res = await fetch("/messages");
    const data = await res.json();

    messagesDiv.innerHTML = "";

    data.forEach(msg => {
        const div = document.createElement("div");
        div.classList.add("message");
        div.classList.add(msg.username === usernameInput.value ? "user" : "other");

        div.innerHTML = `
            <img src="${getAvatar(msg.username)}" class="avatar">
            <div class="bubble"><b>${msg.username}:</b> ${msg.message}</div>
        `;

        messagesDiv.appendChild(div);
    });

    messagesDiv.scrollTop = messagesDiv.scrollHeight;
}

form.addEventListener("submit", async (e) => {
    e.preventDefault();

    await fetch("/send", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({
            username: usernameInput.value,
            message: messageInput.value
        })
    });

    messageInput.value = "";
    fetchMessages();
});

setInterval(fetchMessages, 1000);
