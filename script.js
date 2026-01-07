

function saveToDatabase(role, text) {
  fetch("http://localhost:3000/save", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      role: role,
      message: text
    })
  });
}
// ========== DOM ELEMENTS ==========
const body = document.body;

const themeToggle = document.getElementById("themeToggle");
const modelSelect = document.getElementById("modelSelect");
const temperatureRange = document.getElementById("temperatureRange");
const temperatureValue = document.getElementById("temperatureValue");
const statusText = document.getElementById("statusText");

const chatMessagesEl = document.getElementById("chatMessages");
const typingIndicator = document.getElementById("typingIndicator");
const messageInput = document.getElementById("messageInput");
const sendBtn = document.getElementById("sendBtn");
const newChatBtn = document.getElementById("newChatBtn");
const promptButtons = document.querySelectorAll(".prompt-btn");

const requestPreview = document.getElementById("requestPreview");
const infoTheme = document.getElementById("infoTheme");
const infoSelectedModel = document.getElementById("infoSelectedModel");

const metricMessages = document.getElementById("metricMessages");
const metricUserMessages = document.getElementById("metricUserMessages");
const metricBotMessages = document.getElementById("metricBotMessages");
const metricLastActivity = document.getElementById("metricLastActivity");

// ========== STATE ==========
let messages = [];    // array of { role: "user" | "bot", text: string, time: string }
let isSending = false;

// ========== HELPERS ==========

function currentTime() {
  const now = new Date();
  return now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

function updateMetrics() {
  const total = messages.length;
  const userCount = messages.filter(m => m.role === "user").length;
  const botCount = messages.filter(m => m.role === "bot").length;

  metricMessages.textContent = total;
  metricUserMessages.textContent = userCount;
  metricBotMessages.textContent = botCount;
  metricLastActivity.textContent = total > 0 ? messages[total - 1].time : "–";
}

function renderMessages() {
  chatMessagesEl.innerHTML = "";

  messages.forEach(msg => {
    const wrapper = document.createElement("div");
    wrapper.classList.add("message");

    const avatar = document.createElement("div");
    avatar.classList.add("message-avatar");
    if (msg.role === "bot") {
      avatar.classList.add("bot");
      avatar.innerHTML = `<i class="bx bx-bot"></i>`;
    } else {
      avatar.classList.add("user");
      avatar.textContent = "You";
    }

    const body = document.createElement("div");
    body.classList.add("message-body");

    const meta = document.createElement("div");
    meta.classList.add("message-meta");

    const author = document.createElement("span");
    author.classList.add("message-author");
    author.textContent = msg.role === "bot" ? "AI Assistant" : "You";

    const time = document.createElement("span");
    time.classList.add("message-time");
    time.textContent = msg.time;

    meta.appendChild(author);
    meta.appendChild(time);

    const textP = document.createElement("p");
    textP.textContent = msg.text;

    body.appendChild(meta);
    body.appendChild(textP);

    wrapper.appendChild(avatar);
    wrapper.appendChild(body);

    chatMessagesEl.appendChild(wrapper);
  });

  chatMessagesEl.scrollTo({ top: chatMessagesEl.scrollHeight, behavior: "smooth" });
}

function autoResizeTextarea() {
  if (!messageInput) return;
  messageInput.style.height = "auto";
  messageInput.style.height = messageInput.scrollHeight + "px";
}

function updateRequestPreview(messageText = "Hello, AI!") {
  const payload = {
    model: modelSelect.value,
    temperature: Number(temperatureRange.value),
    message: messageText
  };
  requestPreview.textContent = JSON.stringify(payload, null, 2);
}

function addMessage(role, text) {
  messages.push({
    role,
    text,
    time: currentTime()
  });

  saveToDatabase(role, text);   // MySQL storage

  renderMessages();
  updateMetrics();
  if (role === "user") {
    updateRequestPreview(text);
  }
}


// ========== CHAT LOGIC ==========

function sendMessage() {
  if (isSending) return;
  const text = messageInput.value.trim();
  if (!text) return;

  // Add user message
  addMessage("user", text);

  // Clear input
  messageInput.value = "";
  autoResizeTextarea();

  // Show typing indicator and fake AI reply
  isSending = true;
  typingIndicator.classList.remove("hidden");

  setTimeout(() => {
    typingIndicator.classList.add("hidden");

    const reply =
      "This is a simulated AI response for your message:\n" +
      `"${text}"\n\n` +
      "In a real project, this dashboard would send the JSON on the right side " +
      "to a backend server (Python / Node) that calls an AI API and returns the result.";

    addMessage("bot", reply);
    isSending = false;
  }, 900);
}

function resetChat() {
  messages = [];
  const welcome =
    "Hello! I am your AI chatbot. Ask me about DSA, C programming, AIML, " +
    "or project ideas for your engineering course.";
  addMessage("bot", welcome);
  updateRequestPreview("Hello, AI!");
}

// ========== THEME / SETTINGS ==========

themeToggle.addEventListener("click", () => {
  const icon = themeToggle.querySelector("i");
  const isLight = body.classList.contains("theme-light");

  if (isLight) {
    body.classList.remove("theme-light");
    body.classList.add("theme-dark");
    icon.classList.remove("bx-sun");
    icon.classList.add("bx-moon");
    infoTheme.textContent = "Dark";
  } else {
    body.classList.remove("theme-dark");
    body.classList.add("theme-light");
    icon.classList.remove("bx-moon");
    icon.classList.add("bx-sun");
    infoTheme.textContent = "Light";
  }
});

modelSelect.addEventListener("change", () => {
  infoSelectedModel.textContent = modelSelect.value;
  updateRequestPreview(messageInput.value.trim() || "Hello, AI!");
});

temperatureRange.addEventListener("input", () => {
  const val = Number(temperatureRange.value).toFixed(1);
  temperatureValue.textContent = val;
  updateRequestPreview(messageInput.value.trim() || "Hello, AI!");
});

// ========== EVENTS: CHAT ==========

sendBtn.addEventListener("click", sendMessage);

messageInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter" && !e.shiftKey) {
    e.preventDefault();
    sendMessage();
  }
});

messageInput.addEventListener("input", () => {
  autoResizeTextarea();
  updateRequestPreview(messageInput.value.trim() || "Hello, AI!");
});

newChatBtn.addEventListener("click", resetChat);

promptButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    messageInput.value = btn.textContent.trim();
    autoResizeTextarea();
    messageInput.focus();
    updateRequestPreview(messageInput.value.trim());
  });
});

// ========== INITIAL LOAD ==========

window.addEventListener("load", () => {
  autoResizeTextarea();
  resetChat();
  infoSelectedModel.textContent = modelSelect.value;
  infoTheme.textContent = body.classList.contains("theme-light") ? "Light" : "Dark";
});
