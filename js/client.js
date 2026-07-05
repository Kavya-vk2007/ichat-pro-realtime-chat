const socket = io("http://localhost:8000");

const form = document.getElementById("send-container");
const messageInput = document.getElementById("messageInp");
const messageContainer = document.querySelector(".container");

// Notification sound
const audio = new Audio("ting.mp3");
audio.preload = "auto";

// Unlock audio after first click
document.addEventListener(
    "click",
    () => {
        audio.play()
            .then(() => {
                audio.pause();
                audio.currentTime = 0;
            })
            .catch(() => {});
    },
    { once: true }
);

// Append message
const append = (message, position) => {
    const messageElement = document.createElement("div");

    messageElement.innerText = message;
    messageElement.classList.add("message", position);

    messageContainer.append(messageElement);

    if (position === "left") {
        audio.currentTime = 0;
        audio.play().catch((err) => console.log(err));
    }

    messageContainer.scrollTop = messageContainer.scrollHeight;
};

// Ask username
const name = prompt("Enter your name to join");

socket.emit("new-user-joined", name);

// Someone joined
socket.on("user-joined", (name) => {
    append(`${name} joined the chat`, "center");
});

// Receive message
socket.on("receive", (data) => {
    append(`${data.name}: ${data.message}`, "left");
});

// Someone left
socket.on("left", (name) => {
    append(`${name} left the chat`, "center");
});

// Send message
form.addEventListener("submit", (e) => {
    e.preventDefault();

    const message = messageInput.value.trim();

    if (message === "") return;

    append(`You: ${message}`, "right");

    socket.emit("send", message);

    messageInput.value = "";
    messageInput.focus();
});