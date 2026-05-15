const socket = io();

const joinArea = document.getElementById("joinArea");
const chatArea = document.getElementById("chatArea");
const nameInput = document.getElementById("nameInput");
const roomInput = document.getElementById("roomInput");
const joinBtn = document.getElementById("joinBtn");
const roomTitle = document.getElementById("roomTitle");
const messages = document.getElementById("messages");
const messageInput = document.getElementById("messageInput");
const sendBtn = document.getElementById("sendBtn");
const leaveBtn = document.getElementById("leaveBtn");

let username = "";
let room = "";

const savedName = localStorage.getItem("chatName");
const savedRoom = localStorage.getItem("chatRoom");

if (savedName && savedRoom) {
  username = savedName;
  room = savedRoom;

  socket.emit("join_room", { username, room });

  joinArea.style.display = "none";
  chatArea.style.display = "block";
  roomTitle.textContent = "Room: " + room;
}

joinBtn.addEventListener("click", () => {
  joinRoom();
});

nameInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    joinRoom();
  }
});

roomInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    joinRoom();
  }
});

sendBtn.addEventListener("click", () => {
  sendMessage();
});

messageInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    sendMessage();
  }
});

leaveBtn.addEventListener("click", () => {
  localStorage.removeItem("chatName");
  localStorage.removeItem("chatRoom");

  username = "";
  room = "";
  messages.innerHTML = "";

  chatArea.style.display = "none";
  joinArea.style.display = "block";

  nameInput.value = "";
  roomInput.value = "";
});

socket.on("receive_message", (data) => {
  addMessage(data.username + ": " + data.text, "message");
});

socket.on("room_message", (text) => {
  addMessage(text, "info");
});

function joinRoom() {
  username = nameInput.value.trim();
  room = roomInput.value.trim();

  if (username === "" || room === "") {
    alert("Please enter name and room");
    return;
  }

  socket.emit("join_room", { username, room });

  localStorage.setItem("chatName", username);
  localStorage.setItem("chatRoom", room);

  joinArea.style.display = "none";
  chatArea.style.display = "block";
  roomTitle.textContent = "Room: " + room;
}

function sendMessage() {
  const text = messageInput.value.trim();

  if (text === "") {
    return;
  }

  socket.emit("send_message", {
    username,
    room,
    text
  });

  messageInput.value = "";
}

function addMessage(text, className) {
  const div = document.createElement("div");
  div.className = className;
  div.textContent = text;
  messages.appendChild(div);
  messages.scrollTop = messages.scrollHeight;
}