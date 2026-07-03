// Basic Chatbot - Frontend Logic
// This file sends the user's message to the backend
// and displays the reply in the chat window.

// The backend API address (Flask server)
const API_URL = "http://127.0.0.1:5000/chat";

// Get references to the HTML elements we need
const chatForm = document.getElementById("chat-form");
const userInput = document.getElementById("user-input");
const chatMessages = document.getElementById("chat-messages");

// Adds a message bubble to the chat window
function addMessage(text, sender) {
  // sender is either "user" or "bot"
  const message = document.createElement("div");
  message.classList.add("message", sender);
  message.textContent = text;
  chatMessages.appendChild(message);

  // Auto-scroll to the newest message
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

// Sends the user's message to the Flask backend and gets a reply
async function sendMessage(text) {
  try {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ message: text }),
    });

    const data = await response.json();
    return data.reply;
  } catch (error) {
    // This runs if the backend server isn't running
    console.error("Error talking to backend:", error);
    return "Oops! Can't reach the chatbot server. Is it running?";
  }
}

// Listen for the form submit (when user clicks Send or presses Enter)
chatForm.addEventListener("submit", async function (event) {
  event.preventDefault(); // stop the page from reloading

  const text = userInput.value.trim();
  if (text === "") return; // ignore empty messages

  // Show the user's message in the chat
  addMessage(text, "user");
  userInput.value = "";

  // Get the bot's reply and show it
  const reply = await sendMessage(text);
  addMessage(reply, "bot");
});
