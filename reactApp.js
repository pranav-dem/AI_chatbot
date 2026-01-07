// This file controls chat logic (CDN-based integration)

console.log("reactApp.js loaded");

document.addEventListener("DOMContentLoaded", () => {
  const sendBtn = document.getElementById("sendBtn");
  const input = document.getElementById("messageInput");
  const chatBox = document.getElementById("chatMessages");

  if (!sendBtn || !input || !chatBox) {
    console.error("Required elements not found");
    return;
  }

  // 👉 SEND BUTTON CLICK
  sendBtn.addEventListener("click", sendMessage);

  // 👉 ENTER = SEND, SHIFT+ENTER = NEW LINE
  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();   // stop new line
      sendBtn.click();      // trigger send
    }
  });

  function sendMessage() {
    const text = input.value.trim();
    if (!text) return;

    // USER MESSAGE
    const userDiv = document.createElement("div");
    userDiv.className = "message user";
    userDiv.textContent = text;

    // BOT MESSAGE
    const botDiv = document.createElement("div");
    botDiv.className = "message bot";
    botDiv.textContent = getBotReply(text);

    chatBox.appendChild(userDiv);
    chatBox.appendChild(botDiv);

    // METRICS UPDATE
    const total = chatBox.children.length;
    document.getElementById("metricMessages").innerText = total;
    document.getElementById("metricUserMessages").innerText = total / 2;
    document.getElementById("metricBotMessages").innerText = total / 2;
    document.getElementById("metricLastActivity").innerText =
      new Date().toLocaleTimeString();

    input.value = "";
  }
});

// BOT RESPONSE LOGIC
function getBotReply(text) {
  text = text.toLowerCase();

  if (text.includes("hello") || text.includes("hi"))
    return "Hello! How can I help you today?";
  if (text.includes("ai"))
    return "AI stands for Artificial Intelligence.";
  if (text.includes("stack"))
    return "Stack follows LIFO principle.";
  if (text.includes("queue"))
    return "Queue follows FIFO principle.";
  if (text.includes("project"))
    return "You can build AI, IoT, or ML projects.";

  return "This is a simulated intelligent response.";
}
