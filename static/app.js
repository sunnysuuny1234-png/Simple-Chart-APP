const messagesEl = document.getElementById('messages');
const form = document.getElementById('sendForm');
const messageInput = document.getElementById('messageInput');

async function fetchMessages() {
    try {
        const res = await fetch('/messages');
        const data = await res.json();
        messagesEl.innerHTML = '';

        data.messages.forEach(m => {
            const div = document.createElement('div');
            div.className = "message";
            div.innerHTML = `<b>${m.username}</b>: ${m.message}`;
            messagesEl.appendChild(div);
        });

        messagesEl.scrollTop = messagesEl.scrollHeight;
    } catch (e) {
        console.error('Error loading messages:', e);
    }
}

form.addEventListener('submit', async e => {
    e.preventDefault();
    const msg = messageInput.value.trim();
    if (!msg) return;

    await fetch('/send', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({message: msg})
    });

    messageInput.value = '';
    fetchMessages();
});

setInterval(fetchMessages, 1000);
fetchMessages();
