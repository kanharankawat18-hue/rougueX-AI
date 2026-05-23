const API_URL = "http://localhost:3001/api/chat";

let conversationHistory = [];
let currentMode = "default";
let chatSessions = [];
let currentSessionId = null;

const modePrompts = {
  default: "",
  toxic: "\n\n[TOXIC MODE ACTIVATED]: Be more savage, heavy meme humor, ruthless roasting. Still no real hate speech.",
  sigma: "\n\n[SIGMA MODE ACTIVATED]: Cold one-liners only. Minimal emotional responses. Example: 'They ignored you? Good. Less noise.'",
  philosophy: "\n\n[PHILOSOPHY MODE ACTIVATED]: Deep late-night thoughts, existential energy, make them think.",
  coder: "\n\n[CODER MODE ACTIVATED]: Hacker humor, sleep-deprived developer energy, debugging sarcasm.",
};

// ── INIT ──
window.onload = () => {
  newChat();
};

// ── NEW CHAT ──
function newChat() {
  conversationHistory = [];
  currentSessionId = Date.now();

  const messagesDiv = document.getElementById("messages");
  messagesDiv.innerHTML = `
    <div class="welcome">
      <div class="welcome-icon">⚡</div>
      <h1>RougueX AI</h1>
      <p>Brutally honest. Internet-native. Zero corporate filter.</p>
      <div class="suggestions">
        <button onclick="sendSuggestion('mera breakup ho gaya bhai 😭')">mera breakup ho gaya 😭</button>
        <button onclick="sendSuggestion('coding nahi ho rahi yaar')">coding nahi ho rahi 💀</button>
        <button onclick="sendSuggestion('life mein kya karu samajh nahi aa raha')">life mein kya karu 🗿</button>
        <button onclick="sendSuggestion('roast me bro')">roast me bro 🔥</button>
      </div>
    </div>
  `;
}

// ── CHANGE MODE ──
function changeMode() {
  currentMode = document.getElementById("modeSelect").value;

  const modeNames = {
    default: "Default Mode",
    toxic: "💀 Toxic Mode",
    sigma: "🗿 Sigma Mode",
    philosophy: "🌙 Philosophy Mode",
    coder: "⚡ Coder Mode",
  };

  if (currentMode !== "default") {
    showModeBanner(`${modeNames[currentMode]} activated`);
  }
}

function showModeBanner(text) {
  const existing = document.querySelector(".mode-banner");
  if (existing) existing.remove();

  const banner = document.createElement("div");
  banner.className = "mode-banner";
  banner.textContent = text;

  const inputArea = document.querySelector(".input-area");
  inputArea.insertBefore(banner, inputArea.firstChild);

  setTimeout(() => banner.remove(), 3000);
}

// ── SEND SUGGESTION ──
function sendSuggestion(text) {
  document.getElementById("userInput").value = text;
  sendMessage();
}

// ── HANDLE KEYDOWN ──
function handleKeyDown(event) {
  if (event.key === "Enter" && !event.shiftKey) {
    event.preventDefault();
    sendMessage();
  }
}

// ── AUTO RESIZE TEXTAREA ──
function autoResize(el) {
  el.style.height = "auto";
  el.style.height = Math.min(el.scrollHeight, 160) + "px";
}

// ── SEND MESSAGE ──
async function sendMessage() {
  const input = document.getElementById("userInput");
  const sendBtn = document.getElementById("sendBtn");
  const text = input.value.trim();

  if (!text) return;

  // Clear welcome screen on first message
  const welcome = document.querySelector(".welcome");
  if (welcome) welcome.remove();

  // Add user message
  appendMessage("user", text);
  conversationHistory.push({ role: "user", content: text });

  // Update sidebar history
  updateSidebarHistory(text);

  // Reset input
  input.value = "";
  input.style.height = "auto";
  sendBtn.disabled = true;

  // Show typing indicator
  const typingId = showTyping();

  try {
    // Build messages with mode modifier
    const messagesWithMode = [...conversationHistory];
    if (currentMode !== "default" && messagesWithMode.length > 0) {
      const lastMsg = messagesWithMode[messagesWithMode.length - 1];
      messagesWithMode[messagesWithMode.length - 1] = {
        ...lastMsg,
        content: lastMsg.content + modePrompts[currentMode],
      };
    }

    const response = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ messages: messagesWithMode }),
    });

    const data = await response.json();

    removeTyping(typingId);

    if (data.reply) {
      appendMessage("ai", data.reply);
      conversationHistory.push({ role: "assistant", content: data.reply });
    } else {
      appendMessage("ai", "bhai server ne kuch ulta bol diya 💀 try again kar");
    }
  } catch (error) {
    removeTyping(typingId);
    appendMessage(
      "ai",
      "arre yaar connection toot gaya 😭 backend chal raha hai? `npm start` maar backend folder mein"
    );
    console.error("Error:", error);
  }

  sendBtn.disabled = false;
  input.focus();
}

// ── APPEND MESSAGE ──
function appendMessage(role, content) {
  const messagesDiv = document.getElementById("messages");

  const messageDiv = document.createElement("div");
  messageDiv.className = `message ${role}`;

  const avatar = document.createElement("div");
  avatar.className = "avatar";
  avatar.textContent = role === "user" ? "👤" : "⚡";

  const bubble = document.createElement("div");
  bubble.className = "bubble";
  bubble.innerHTML = formatMessage(content);

  messageDiv.appendChild(avatar);
  messageDiv.appendChild(bubble);
  messagesDiv.appendChild(messageDiv);

  scrollToBottom();
}

// ── FORMAT MESSAGE (basic markdown) ──
function formatMessage(text) {
  return text
    .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
    .replace(/\*(.*?)\*/g, "<em>$1</em>")
    .replace(/`(.*?)`/g, "<code style='background:#2a2a2a;padding:2px 6px;border-radius:4px;font-family:monospace;font-size:13px'>$1</code>")
    .replace(/\n/g, "<br>");
}

// ── TYPING INDICATOR ──
function showTyping() {
  const messagesDiv = document.getElementById("messages");
  const id = "typing-" + Date.now();

  const messageDiv = document.createElement("div");
  messageDiv.className = "message ai";
  messageDiv.id = id;

  const avatar = document.createElement("div");
  avatar.className = "avatar";
  avatar.textContent = "⚡";

  const bubble = document.createElement("div");
  bubble.className = "bubble";
  bubble.innerHTML = `<div class="typing-indicator"><span></span><span></span><span></span></div>`;

  messageDiv.appendChild(avatar);
  messageDiv.appendChild(bubble);
  messagesDiv.appendChild(messageDiv);

  scrollToBottom();
  return id;
}

function removeTyping(id) {
  const el = document.getElementById(id);
  if (el) el.remove();
}

// ── SCROLL TO BOTTOM ──
function scrollToBottom() {
  const messagesDiv = document.getElementById("messages");
  messagesDiv.scrollTop = messagesDiv.scrollHeight;
}

// ── UPDATE SIDEBAR HISTORY ──
function updateSidebarHistory(firstMessage) {
  const historyDiv = document.getElementById("chatHistory");
  const empty = historyDiv.querySelector(".history-empty");
  if (empty) empty.remove();

  // Check if session already exists
  const existing = historyDiv.querySelector(`[data-id="${currentSessionId}"]`);
  if (existing) return;

  const item = document.createElement("div");
  item.className = "history-item";
  item.dataset.id = currentSessionId;
  item.textContent = firstMessage.slice(0, 35) + (firstMessage.length > 35 ? "..." : "");
  item.title = firstMessage;

  historyDiv.insertBefore(item, historyDiv.firstChild);
}
