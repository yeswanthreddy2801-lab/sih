


// //new code to connect to data base


// GEMINI API keys must never be committed. Set `GEMINI_API_KEY` on the server (.env) and keep secrets out of source.

// // Backend API base URL (Node.js + Express server)
// const API_BASE_URL = "http://localhost:5000";

// const trigger = document.getElementById('chatbotTrigger');
// const popup = document.getElementById('chatbotPopup');
// const closeBtn = document.getElementById('closeBtn');
// const chatWindow = document.getElementById('chatWindow');
// const messageInput = document.getElementById('messageInput');
// const sendBtn = document.getElementById('sendBtn');

// // --- Open and close popup ---
// trigger.onclick = async () => {
//   popup.style.display = 'flex';
//   await loadChatHistory();   // load messages from MongoDB when opened
// };
// closeBtn.onclick = () => popup.style.display = 'none';

// // --- Send message on button click or Enter key ---
// sendBtn.onclick = sendMessage;
// messageInput.addEventListener('keypress', function(e) {
//   if (e.key === 'Enter' && !e.shiftKey) {
//     e.preventDefault();
//     sendMessage();
//   }
// });

// // --- Send User Message ---
//     });
//   } catch (err) {
//     console.error("Failed to load history:", err);
//   }
// }

// // --- Gemini API Call with memory ---
// async function fetchGeminiReply(userInput) {
//   // 1. Fetch chat history from backend
//   const res = await fetch(`${API_BASE_URL}/api/messages`);
//   const history = await res.json();

//   // 2. Limit history (optional: keep last 20 msgs for performance)
//   const limitedHistory = history.slice(-20);

//   // 3. Convert chat history into Gemini's "contents" format
//   const contents = limitedHistory.map(msg => ({
//     role: msg.sender === "user" ? "user" : "model",
//     parts: [{ text: msg.message }]
//   }));

//   // 4. Add latest user input at the end
//   contents.push({ role: "user", parts: [{ text: userInput }] });

//   // 5. Send entire conversation to Gemini
//   const endpoint =
//     "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=" +
//     GEMINI_API_KEY;

//   const payload = { contents };

//   const response = await fetch(endpoint, {
//     method: "POST",
//     headers: { "Content-Type": "application/json" },
//     body: JSON.stringify(payload),
//   });

//   if (!response.ok) throw new Error("API error");
//   const data = await response.json();

//   return (
//     data.candidates?.[0]?.content?.parts?.[0]?.text ||
//     "No response from Gemini AI."
//   );
// }


// const clearBtn = document.getElementById('clearBtn');

// clearBtn.onclick = async () => {
//   if (confirm("Are you sure you want to clear all chat history?")) {
//     try {
//       await fetch(`${API_BASE_URL}/api/messages`, { method: "DELETE" });
//       chatWindow.innerHTML = ""; // clear UI
//       appendMessage("Chat history cleared ✅", "bot");
//     } catch (err) {
//       console.error("Failed to clear messages:", err);
//       appendMessage("❌ Failed to clear chat history", "bot");
//     }
//   }
// };


// const uploadPdfBtn = document.getElementById("uploadPdfBtn");
// const pdfInput = document.getElementById("pdfInput");

// // Trigger file input when 📄 button clicked
// uploadPdfBtn.onclick = () => pdfInput.click();

// // When file selected, upload to backend
// pdfInput.onchange = async (e) => {
//   const file = e.target.files[0];
//   if (!file) return;

//   appendMessage(`Uploading PDF: ${file.name}...`, "bot");

//   const formData = new FormData();
//   formData.append("pdf", file);

//   try {
//     const res = await fetch(`${API_BASE_URL}/api/upload-pdf`, {
//       method: "POST",
//       body: formData
//     });

//     const data = await res.json();
//     if (data.success) {
//       appendMessage("✅ PDF uploaded and processed. You can now ask questions about it.", "bot");
//       saveMessage("PDF uploaded: " + file.name, "user");
//       saveMessage("PDF processed successfully", "bot");
//     } else {
//       appendMessage("❌ Failed to process PDF.", "bot");
//     }
//   } catch (err) {
//     console.error("PDF upload error:", err);
//     appendMessage("❌ Error uploading PDF.", "bot");
//   }
// };




//super new code

// const GEMINI_API_KEY = "AIzaSyDvoTkoaICVlWOsiBaxJN6LRWPYiwxDh0s"; // replace with your real key
// const API_BASE_URL = "http://localhost:5000";

// // Safer DOM queries (guard against missing elements)
// const trigger = document.getElementById("chatbotTrigger");
// const popup = document.getElementById("chatbotPopup");
// const closeBtn = document.getElementById("closeBtn");
// const clearBtn = document.getElementById("clearBtn");
// const chatWindow = document.getElementById("chatWindow");
// const messageInput = document.getElementById("messageInput");
// const sendBtn = document.getElementById("sendBtn");
// const uploadPdfBtn = document.getElementById("uploadPdfBtn");
// const pdfInput = document.getElementById("pdfInput");

// if (!chatWindow || !messageInput || !sendBtn) {
//   console.error("Missing required DOM elements. Make sure `index.html` includes `chatWindow`, `messageInput`, and `sendBtn`.");
// }

// // --- Open and close popup ---
// trigger.onclick = async () => {
//   popup.style.display = "flex";
//   await loadChatHistory(); // load messages from DB
// };
// closeBtn.onclick = () => popup.style.display = "none";

// // --- Clear chat ---
// clearBtn.onclick = async () => {
//   if (confirm("Are you sure you want to clear all chat history?")) {
//     try {
//       await fetch(`${API_BASE_URL}/api/messages`, { method: "DELETE" });
//       chatWindow.innerHTML = "";
//       appendMessage("Chat history cleared ✅", "bot");
//     } catch (err) {
//       console.error("Failed to clear messages:", err);
//       appendMessage("❌ Failed to clear chat history", "bot");
//     }
//   }
// };

// // --- Send message ---
// sendBtn.onclick = sendMessage;
// messageInput.addEventListener("keypress", function (e) {
//   if (e.key === "Enter" && !e.shiftKey) {
//     e.preventDefault();
//     sendMessage();
//   }
// });

// // --- PDF Upload ---
// uploadPdfBtn.onclick = () => pdfInput.click();

// pdfInput.onchange = async (e) => {
//   const file = e.target.files[0];
//   if (!file) return;

//   appendMessage(`Uploading PDF: ${file.name}...`, "bot");

//   const formData = new FormData();
//   formData.append("pdf", file);

//   try {
//     const res = await fetch(`${API_BASE_URL}/api/upload-pdf`, {
//       method: "POST",
//       body: formData,
//     });

//     const data = await res.json();
//     if (data.success) {
//       appendMessage("✅ PDF uploaded and processed. You can now ask questions about it.", "bot");
//       saveMessage("PDF uploaded: " + file.name, "user");
//       saveMessage("PDF processed successfully", "bot");
//     } else {
//       appendMessage("❌ Failed to process PDF.", "bot");
//     }
//   } catch (err) {
//     console.error("PDF upload error:", err);
//     appendMessage("❌ Error uploading PDF.", "bot");
//   }
// };

// // --- Send User Message ---
// async function sendMessage() {
//   const userMsg = messageInput.value.trim();
//   if (!userMsg) return;

//   appendMessage(userMsg, "user");
//   saveMessage(userMsg, "user");
//   messageInput.value = "";
//   appendMessage("...", "bot", true); // Typing indicator

//   try {
//     const aiReply = await fetchGeminiReply(userMsg);
//     removeTypingIndicator();
//     appendMessage(aiReply, "bot");
//     saveMessage(aiReply, "bot");
//   } catch (err) {
//     removeTypingIndicator();
//     const errorMsg = "Sorry, something went wrong.";
//     appendMessage(errorMsg, "bot");
//     saveMessage(errorMsg, "bot");
//   }
// }

// // --- Append message ---
// function appendMessage(text, sender, isTyping = false) {
//   const div = document.createElement("div");
//   div.classList.add("message", sender);
//   const contentDiv = document.createElement("div");
//   contentDiv.classList.add("message-content");
//   contentDiv.textContent = text;
//   if (isTyping) contentDiv.classList.add("typing");
//   div.appendChild(contentDiv);
//   chatWindow.appendChild(div);
//   chatWindow.scrollTop = chatWindow.scrollHeight;
// }

// // --- Remove typing indicator ---
// function removeTypingIndicator() {
//   const typing = chatWindow.querySelector(".message.bot .message-content.typing");
//   if (typing) typing.parentElement.remove();
// }

// // --- Save message ---
// async function saveMessage(message, sender) {
//   try {
//     await fetch(`${API_BASE_URL}/api/messages`, {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify({ sender, message }),
//     });
//   } catch (err) {
//     console.error("Save failed:", err);
//   }
// }

// // --- Load chat history ---
// async function loadChatHistory() {
//   chatWindow.innerHTML = "";
//   try {
//     const res = await fetch(`${API_BASE_URL}/api/messages`);
//     const history = await res.json();
//     history.forEach((msg) => {
//       appendMessage(msg.message, msg.sender);
//     });
//   } catch (err) {
//     console.error("Failed to load history:", err);
//   }
// }

// // --- Gemini API Call with PDF + memory ---
// async function fetchGeminiReply(userInput) {
//   // 1. Fetch chat history
//   const res = await fetch(`${API_BASE_URL}/api/messages`);
//   const history = await res.json();

//   // 2. Limit history
//   const limitedHistory = history.slice(-20);

//  // 3. Get PDF content if available
// let pdfContent = "";
// try {
//   const pdfRes = await fetch(`${API_BASE_URL}/api/pdf-content`);
//   const pdfData = await pdfRes.json();
//   pdfContent = pdfData.pdfText || "";
// } catch (err) {
//   console.warn("No PDF content found");
// }

// // 4. Build conversation
// const contents = limitedHistory.map((msg) => ({
//   role: msg.sender === "user" ? "user" : "model",
//   parts: [{ text: msg.message }],
// }));

// // ✅ Only add PDF context if it exists
// if (pdfContent.trim()) {
//   contents.unshift({
//     role: "system",
//     parts: [{ text: "Here is a document for context:\n" + pdfContent.slice(0, 4000) }],
//   });
// }

//   contents.push({ role: "user", parts: [{ text: userInput }] });

//   // 5. Call Gemini (if API key provided) otherwise return a local fallback
//   if (!GEMINI_API_KEY || GEMINI_API_KEY === "YOUR_GEMINI_API_KEY") {
//     // Local fallback so you can test the chat UI without an API key.
//     console.warn("GEMINI_API_KEY not set — returning canned reply for local testing.");
//     return `(local fallback) I received: "${userInput}"\n
// Context preview: ${pdfContent ? pdfContent.slice(0, 200) + '...' : 'no PDF loaded'}`;
//   }

//   const endpoint =
//     "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=" +
//     GEMINI_API_KEY;

//   const payload = { contents };

//   const response = await fetch(endpoint, {
//     method: "POST",
//     headers: { "Content-Type": "application/json" },
//     body: JSON.stringify(payload),
//   });

//   if (!response.ok) {
//     const text = await response.text().catch(() => "");
//     console.error("Gemini API returned error:", response.status, text);
//     throw new Error("API error");
//   }
//   const data = await response.json();

//   return (
//     data.candidates?.[0]?.content?.parts?.[0]?.text ||
//     "No response from Gemini AI."
//   );
// }



// recent new code ends here

//  const GEMINI_API_KEY = "AIzaSyDvoTkoaICVlWOsiBaxJN6LRWPYiwxDh0s"; // replace with your real key

const API_BASE_URL = "http://localhost:5000";

// DOM Elements
const trigger = document.getElementById("chatbotTrigger");
const popup = document.getElementById("chatbotPopup");
const closeBtn = document.getElementById("closeBtn");
const clearBtn = document.getElementById("clearBtn");
const chatWindow = document.getElementById("chatWindow");
const messageInput = document.getElementById("messageInput");
const sendBtn = document.getElementById("sendBtn");
const uploadPdfBtn = document.getElementById("uploadPdfBtn");
const pdfInput = document.getElementById("pdfInput");
// Top page uploader elements
const topFileInput = document.getElementById('topFileInput');
const topUploadBtn = document.getElementById('topUploadBtn');
const topFileHint = document.getElementById('topFileHint');
const fileStatus = document.getElementById("fileStatus");
const clearFileBtn = document.getElementById("clearFileBtn");
const micBtn = document.getElementById("micBtn");
const autoSpeakCheckbox = document.getElementById("autoSpeak");
// Mic diagnostic elements (added to index.html)
const micStatus = document.getElementById('micStatus');
const micLevel = document.getElementById('micLevel');
const micSelect = document.getElementById('micSelect');
const bypassMicCheck = document.getElementById('bypassMicCheck');
// throttle repeated low-signal warnings
let lastMicWarningAt = 0;
// persist selected device
const SAVED_MIC_KEY = 'selectedMicDeviceId';
try { const saved = localStorage.getItem(SAVED_MIC_KEY); if (saved) { /* applied later */ } } catch(e){}

// Helper: list input devices and populate select
async function populateMicDevices() {
  if (!navigator.mediaDevices || !navigator.mediaDevices.enumerateDevices) return;
  try {
    const devices = await navigator.mediaDevices.enumerateDevices();
    const inputs = devices.filter(d => d.kind === 'audioinput');
    if (!micSelect) return;
    micSelect.innerHTML = '<option value="">Default microphone</option>';
    inputs.forEach(d => {
      const opt = document.createElement('option');
      opt.value = d.deviceId;
      opt.textContent = d.label || d.deviceId;
      micSelect.appendChild(opt);
    });
    try {
      const saved = localStorage.getItem(SAVED_MIC_KEY);
      if (saved) micSelect.value = saved;
    } catch (e) {}
  } catch (err) {
    console.warn('populateMicDevices failed', err);
  }
}

function getBaselineForDevice(deviceId) {
  try {
    if (!deviceId) return 0;
    const v = localStorage.getItem('micBaseline:' + deviceId);
    if (!v) return 0;
    const n = Number(v);
    return isNaN(n) ? 0 : n;
  } catch (e) { return 0; }
}

function setBaselineForDevice(deviceId, value) {
  try { if (deviceId) localStorage.setItem('micBaseline:' + deviceId, String(value || 0)); } catch (e) {}
}

// Reset recognition fully: stop, abort, null and recreate to avoid stale browser state
function resetRecognition() {
  try {
    if (recognition) {
      try { recognition.onresult = null; } catch(e){}
      try { recognition.onstart = null; } catch(e){}
      try { recognition.onerror = null; } catch(e){}
      try { recognition.onend = null; } catch(e){}
      try { recognition.abort(); } catch(e){}
    }
  } catch (e) {}
  recognition = null;
  try { createRecognition(); } catch (e) { console.warn('resetRecognition createRecognition failed', e); }
}

// Measure microphone RMS for a short duration and return { hasSignal, maxRms }
async function measureMicRms(durationMs = 300, threshold = 0.0000005) {
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) return { hasSignal: true, maxRms: 0 };
  let stream = null;
  let ac = null;
  try {
    const constraints = { audio: true };
    try {
      const saved = micSelect && micSelect.value ? micSelect.value : (localStorage.getItem(SAVED_MIC_KEY) || '');
      if (saved) constraints.audio = { deviceId: { exact: saved } };
      else constraints.audio = true;
    } catch (e) { constraints.audio = true }
    stream = await navigator.mediaDevices.getUserMedia(constraints);
    ac = new (window.AudioContext || window.webkitAudioContext)();
    const src = ac.createMediaStreamSource(stream);
    const analyser = ac.createAnalyser();
    analyser.fftSize = 1024;
    src.connect(analyser);
    const buf = new Float32Array(analyser.fftSize);
    const start = Date.now();
    let maxRms = 0;
    while (Date.now() - start < durationMs) {
      analyser.getFloatTimeDomainData(buf);
      let sum = 0;
      for (let i = 0; i < buf.length; i++) sum += buf[i] * buf[i];
      const rms = Math.sqrt(sum / buf.length);
      if (rms > maxRms) maxRms = rms;
      await new Promise(r => setTimeout(r, 40));
    }
    try { stream.getTracks().forEach(t => t.stop()); } catch (e) {}
    try { ac.close(); } catch (e) {}
    console.info('measureMicRms maxRms=', maxRms);
    return { hasSignal: maxRms >= threshold, maxRms };
  } catch (err) {
    try { if (stream) stream.getTracks().forEach(t => t.stop()); } catch (e) {}
    try { if (ac) ac.close(); } catch (e) {}
    console.warn('measureMicRms error', err);
    // If we can't test, allow start and rely on recognition error handling
    return { hasSignal: true, maxRms: 0 };
  }
}

// Listen for a short window and detect a speech-like RMS spike (returns { hasSpeech, peakRms })
async function waitForSpeech(windowMs = 2000, detectionThreshold = 0.000005) {
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) return { hasSpeech: false, peakRms: 0 };
  let stream = null;
  let ac = null;
  try {
    const constraints = { audio: true };
    try { const saved = micSelect && micSelect.value ? micSelect.value : (localStorage.getItem(SAVED_MIC_KEY) || ''); if (saved) constraints.audio = { deviceId: { exact: saved } }; } catch(e) { /* ignore */ }
    stream = await navigator.mediaDevices.getUserMedia(constraints);
    ac = new (window.AudioContext || window.webkitAudioContext)();
    const src = ac.createMediaStreamSource(stream);
    const analyser = ac.createAnalyser();
    analyser.fftSize = 1024;
    src.connect(analyser);
    const buf = new Float32Array(analyser.fftSize);
    const start = Date.now();
    let peakRms = 0;
    while (Date.now() - start < windowMs) {
      analyser.getFloatTimeDomainData(buf);
      let sum = 0;
      for (let i = 0; i < buf.length; i++) sum += buf[i] * buf[i];
      const rms = Math.sqrt(sum / buf.length);
      if (rms > peakRms) peakRms = rms;
      if (rms >= detectionThreshold) {
        try { stream.getTracks().forEach(t => t.stop()); } catch(e){}
        try { ac.close(); } catch(e){}
        return { hasSpeech: true, peakRms };
      }
      await new Promise(r => setTimeout(r, 60));
    }
    try { stream.getTracks().forEach(t => t.stop()); } catch(e){}
    try { ac.close(); } catch(e){}
    return { hasSpeech: false, peakRms };
  } catch (err) {
    try { if (stream) stream.getTracks().forEach(t => t.stop()); } catch(e){}
    try { if (ac) ac.close(); } catch(e){}
    console.warn('waitForSpeech error', err);
    return { hasSpeech: false, peakRms: 0 };
  }
}

// Update saved selection and measure a baseline for the selected device
if (micSelect) micSelect.addEventListener('change', async () => {
  try { localStorage.setItem(SAVED_MIC_KEY, micSelect.value || ''); } catch (e) {}
  try {
    const did = micSelect.value || '';
    if (did) {
      if (micStatus) micStatus.textContent = 'Measuring baseline for selected microphone...';
      const r = await measureMicRms(500, 0);
      const baseline = r.maxRms || 0;
      try { localStorage.setItem('micBaseline:' + did, String(baseline)); } catch (e) {}
      if (micStatus) micStatus.textContent = `Baseline RMS stored: ${baseline.toFixed(6)}`;
      console.info('stored baseline for device', did, baseline);
    }
  } catch (err) {
    console.warn('failed to measure baseline on device change', err);
  }
});

// Allow bypass persistent choice
try { const b = localStorage.getItem('bypassMicCheck'); if (b === '1' && bypassMicCheck) bypassMicCheck.checked = true; } catch(e){}
if (bypassMicCheck) bypassMicCheck.addEventListener('change', () => {
  try { localStorage.setItem('bypassMicCheck', bypassMicCheck.checked ? '1' : '0'); } catch(e){}
});

// Language selector persistence (if present in DOM)
try {
  if (typeof langSelect !== 'undefined' && langSelect) {
    const savedLang = localStorage.getItem('selectedLang');
    if (savedLang) langSelect.value = savedLang;
    langSelect.addEventListener('change', () => {
      try { localStorage.setItem('selectedLang', langSelect.value || 'auto'); } catch (e) {}
      // recreate recognition to apply new language immediately
      try { resetRecognition(); } catch (e) { console.warn('resetRecognition failed', e); }
    });
  }
} catch (e) {}

// Call once at load
populateMicDevices();

// Refresh button
// refresh/populate mic devices when the page loads

// Open / Close popup
trigger.onclick = async () => {
  popup.style.display = "flex";
  await loadChatHistory();
};
closeBtn.onclick = () => (popup.style.display = "none");

// Clear chat
clearBtn.onclick = async () => {
  if (confirm("Clear all chat history?")) {
    try {
      await fetch(`${API_BASE_URL}/api/messages`, { method: "DELETE" });
      chatWindow.innerHTML = "";
      appendMessage("Chat cleared ✅", "bot");
    } catch {
      appendMessage("❌ Failed to clear chat", "bot");
    }
  }
};

// Send message
sendBtn.onclick = sendMessage;
messageInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter" && !e.shiftKey) {
    e.preventDefault();
    sendMessage();
  }
});

// Upload file
uploadPdfBtn.onclick = () => pdfInput.click();
pdfInput.onchange = async (e) => {
  const file = e.target.files[0];
  if (!file) return;
  appendMessage(`Uploading file: ${file.name}`, "bot");

  const formData = new FormData();
  formData.append("file", file);

  try {
    const res = await fetch(`${API_BASE_URL}/api/upload-file`, {
      method: "POST",
      body: formData,
    });
    const data = await res.json();
    if (data.success) appendMessage("✅ File uploaded and processed.", "bot");
    else appendMessage("❌ Failed to process file.", "bot");
    // Save fileId locally so we can scope future requests to this file
    if (data?.fileId) {
      try { localStorage.setItem('uploadedFileId', data.fileId); } catch (e) {}
    }
  } catch {
    appendMessage("❌ Error uploading file.", "bot");
  }
  // refresh file status
  await refreshFileStatus();
};

// Top uploader behavior (reuse same upload endpoint)
topFileInput.onchange = (e) => {
  const f = e.target.files[0];
  topFileHint.textContent = f ? f.name : 'No file selected';
};

topUploadBtn.onclick = async () => {
  const f = topFileInput.files[0];
  if (!f) {
    topFileHint.textContent = 'Please choose a file first';
    return;
  }
  appendMessage(`Uploading file: ${f.name}`, 'bot');
  const formData = new FormData();
  formData.append('file', f);
  try {
    const res = await fetch(`${API_BASE_URL}/api/upload-file`, { method: 'POST', body: formData });
    const data = await res.json();
    if (data.success) appendMessage('✅ File uploaded and processed.', 'bot');
    else appendMessage('❌ Failed to process file.', 'bot');
    if (data?.fileId) {
      try { localStorage.setItem('uploadedFileId', data.fileId); } catch (e) {}
    }
  } catch (err) {
    appendMessage('❌ Error uploading file.', 'bot');
  }
  await refreshFileStatus();
};

// Clear uploaded file (frontend)
clearFileBtn.onclick = async () => {
  try {
    const stored = localStorage.getItem('uploadedFileId');
    const query = stored ? `?fileId=${encodeURIComponent(stored)}` : '';
    const res = await fetch(`${API_BASE_URL}/api/file${query}`, { method: 'DELETE' });
    const data = await res.json();
    if (data.success) {
      appendMessage('🗑️ Uploaded file cleared', 'bot');
      try { localStorage.removeItem('uploadedFileId'); } catch (e) {}
      await refreshFileStatus();
    }
  } catch (err) {
    appendMessage('❌ Failed to clear uploaded file', 'bot');
  }
};

// Refresh file status UI
async function refreshFileStatus() {
  try {
    const stored = localStorage.getItem('uploadedFileId');
    const query = stored ? `?fileId=${encodeURIComponent(stored)}` : '';
    const res = await fetch(`${API_BASE_URL}/api/file${query}`);
    const data = await res.json();
    if (data.hasFile) {
      fileStatus.textContent = '📄 File loaded — preview: ' + data.preview;
    } else {
      fileStatus.textContent = 'No file loaded';
    }
  } catch (err) {
    fileStatus.textContent = 'File status unavailable';
  }
}

// Initial status check
refreshFileStatus();

// Send message to backend AI
async function sendMessage() {
  const userMsg = messageInput.value.trim();
  if (!userMsg) return;
  appendMessage(userMsg, "user");
  saveMessage(userMsg, "user");
  messageInput.value = "";
  appendMessage("...", "bot", true);

  try {
    // Include fileId if we have one stored locally so the server can include document context
    const stored = localStorage.getItem('uploadedFileId');
    const payload = stored ? { message: userMsg, fileId: stored } : { message: userMsg };
    const res = await fetch(`${API_BASE_URL}/api/ask`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = await res.json();
    removeTypingIndicator();
    appendMessage(data.reply, "bot");
    saveMessage(data.reply, "bot");
    // Optionally speak the reply
    if (autoSpeakCheckbox && autoSpeakCheckbox.checked) speakText(data.reply || '');
  } catch (err) {
    removeTypingIndicator();
    appendMessage("❌ Failed to get response from AI.", "bot");
  }
}

// Text-to-Speech helper
function speakText(text) {
  if (!text) return;
  if (!('speechSynthesis' in window)) return;
  try {
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    // Use the same language as recognition when available
    const lang = (window.currentRecognitionLang || navigator.language || 'en-US');
    u.lang = lang;
    // Choose a voice that best matches the lang if available
    const voices = window.speechSynthesis.getVoices();
    if (voices && voices.length) {
      let voice = voices.find(v => v.lang && v.lang.toLowerCase().startsWith(lang.toLowerCase()));
      if (!voice) voice = voices.find(v => v.lang && v.lang.startsWith((lang.split('-')[0])));
      if (voice) u.voice = voice;
    } else {
      // voices may not be loaded yet — attempt to wait briefly and retry
      window.speechSynthesis.onvoiceschanged = () => {
        const vs = window.speechSynthesis.getVoices();
        let v = vs.find(vv => vv.lang && vv.lang.toLowerCase().startsWith(lang.toLowerCase()));
        if (!v) v = vs.find(vv => vv.lang && vv.lang.startsWith((lang.split('-')[0])));
        if (v) u.voice = v;
        window.speechSynthesis.speak(u);
      };
      // fallthrough to speak now without specific voice assignment
    }
    window.speechSynthesis.speak(u);
  } catch (err) {
    console.warn('TTS failed', err);
  }
}

// Speech-to-Text (browser) using Web Speech API with permission helper
let recognition;
let recognizing = false;
// Guard against concurrent start() calls
let recognitionStartPending = false;
// Live mic meter state for active recognition
let liveStream = null;
let liveAudioCtx = null;
let liveAnalyser = null;
let liveMeterRaf = null;

async function ensureMicPermission() {
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
    throw new Error('Microphone API not supported in this browser');
  }
  const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
  // We only needed permission; stop tracks immediately
  stream.getTracks().forEach(t => t.stop());
  return true;
}

if ('SpeechRecognition' in window || 'webkitSpeechRecognition' in window) {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  // Track auto-retry attempts for 'no-speech'
  let noSpeechRetries = 0;
  // backoff state to avoid repeated immediate retries
  let lastNoSpeechAt = 0;
  let noSpeechBackoffMs = 4000; // minimum time between auto-retries (increased)
  // prevent concurrent no-speech handling which can spawn overlapping async listeners
  let handlingNoSpeech = false;

  // Named handlers so we can attach them to fresh instances when recreating
  function handleResult(ev) {
    let interim = '';
    let final = '';
    for (let i = ev.resultIndex; i < ev.results.length; ++i) {
      const res = ev.results[i];
      if (res.isFinal) final += res[0].transcript + ' ';
      else interim += res[0].transcript + ' ';
    }
    if (interim) messageInput.value = interim.trim();
    if (final) {
      messageInput.value = final.trim();
      noSpeechRetries = 0;
      sendMessage();
    }
  }

  function handleStart() {
    recognitionStartPending = false;
    recognizing = true;
    if (micBtn) micBtn.textContent = '⏹️';
    try { startLiveMeter(); } catch (e) {}
  }

  function handleError(e) {
    console.error('SpeechRecognition error event:', e);
    const code = e?.error || e?.message || 'unknown';
    if (code === 'no-speech') {
      // prevent overlapping handlers
      if (handlingNoSpeech) {
        console.info('Ignoring concurrent no-speech event because one is already being handled');
        return;
      }
      // diagnostics UI removed; no-op
      try { /* diagRetries element removed */ } catch (e) {}
      handlingNoSpeech = true;
      (async () => {
        try {
          const now = Date.now();
          console.info('no-speech event, retry count:', noSpeechRetries, 'lastNoSpeechAt=', lastNoSpeechAt);
          // avoid spamming retries: require backoff between auto-retries
          if (noSpeechRetries < 1 && (now - lastNoSpeechAt) > noSpeechBackoffMs) {
            noSpeechRetries += 1;
            lastNoSpeechAt = now;
            appendMessage('⚠️ No speech detected — I will listen for a short moment. Please say a short phrase now (2s).', 'bot');
            try { stopRecognitionSafe(); } catch (er) { console.warn(er) }
            // actively listen for a speech-like spike before retrying
            try {
              // compute detection threshold from per-device baseline if available
              // Default detection threshold lowered to support very quiet mics observed (~1e-5 RMS)
              let detectionThreshold = 0.000005; // default (more permissive)
              try {
                const did2 = micSelect && micSelect.value ? micSelect.value : (localStorage.getItem(SAVED_MIC_KEY) || '');
                const baseline2 = getBaselineForDevice(did2);
                if (baseline2 && baseline2 > 0) {
                  // Use a conservative fraction of the baseline so quiet mics are detected.
                  // Use 0.25 to be permissive while still above noise floor.
                  detectionThreshold = Math.max(1e-7, baseline2 * 0.25);
                  console.info('using baseline-based detectionThreshold', detectionThreshold, 'baseline', baseline2);
                }
              } catch (e) { /* ignore */ }
              const heard = await waitForSpeech(2000, detectionThreshold);
              console.info('waitForSpeech result', heard, 'detectionThreshold=', detectionThreshold);
              try { /* diag elements removed */ } catch(e){}
              if (heard && heard.hasSpeech) {
                appendMessage('✅ Detected voice activity — restarting recognition.', 'bot');
                try { createRecognition(); } catch (er) { console.warn('recreate before restart failed', er); }
                const started = startRecognitionSafe();
                if (!started) appendMessage('❌ Failed to restart recognition after detecting speech.', 'bot');
                return;
              } else {
                appendMessage('⚠️ No voice detected during the prompt. Select a different microphone or check microphone permissions.', 'bot');
                stopRecognitionSafe();
                return;
              }
            } catch (err) {
              console.warn('waitForSpeech failed', err);
              appendMessage('❌ Microphone check failed. Please check browser/OS microphone settings.', 'bot');
              stopRecognitionSafe();
              return;
            }
          }

          // Final fallback: give the user helpful guidance and stop recognition
          console.info('Final no-speech after retries.');
          appendMessage('⚠️ No speech detected. Try speaking louder and ensure the correct microphone is selected and permissions are granted.', 'bot');
          stopRecognitionSafe();
          return;
        } finally {
          handlingNoSpeech = false;
        }
      })();
      return;
    }

    if (code === 'not-allowed' || code === 'permission-denied') {
      appendMessage('❌ Microphone permission denied. Allow microphone access for this site and try again.', 'bot');
      stopRecognitionSafe();
      return;
    }

    appendMessage('❌ Voice recognition error: ' + code, 'bot');
    stopRecognitionSafe();
  }

  function handleEnd() {
    recognizing = false;
    recognitionStartPending = false;
    if (micBtn) micBtn.textContent = '🎤';
    stopLiveMeter();
  }

  // Helper to create a fresh recognition instance and attach handlers
  function createRecognition() {
    try {
      const r = new SR();
      // Use browser/user locale by default so recognition matches user's language
      // determine language: use selector if present and not 'auto', otherwise browser
      let userLang = (navigator.language || navigator.userLanguage || 'en-US');
      try {
        const sel = (typeof langSelect !== 'undefined' && langSelect) ? (langSelect.value || 'auto') : (localStorage.getItem('selectedLang') || 'auto');
        if (sel && sel !== 'auto') userLang = sel;
      } catch (e) { /* ignore */ }
      r.lang = userLang;
      // expose current recognition language globally so TTS can use the same
      try { window.currentRecognitionLang = userLang; } catch(e) { /* ignore */ }
      r.interimResults = true;
      r.continuous = true;
      r.maxAlternatives = 1;
      r.onresult = handleResult;
      r.onstart = handleStart;
      r.onerror = handleError;
      r.onend = handleEnd;
      recognition = r;
    } catch (err) {
      console.warn('createRecognition failed:', err);
      recognition = null;
    }
  }

  // Create initial recognition
  createRecognition();

  // Safe start/stop helpers to avoid calling start() twice
  function startRecognitionSafe() {
    if (!recognition) return false;
    if (recognitionStartPending) return false;
    if (recognizing) return false;
    try {
      recognitionStartPending = true;
      try { recognition.abort(); } catch (e) { /* ignore */ }
      recognition.start();
      recognizing = true;
      recognitionStartPending = false;
      return true;
    } catch (err) {
      recognitionStartPending = false;
      console.warn('recognition.start() threw:', err && err.message ? err.message : err);
      const msg = (err && err.message) ? err.message : '';
      if (/already started|Failed to execute 'start'/.test(msg) || /start/.test(msg)) {
        try { recognition.abort(); } catch (e) { /* ignore */ }
        try {
          recognitionStartPending = true;
          recognition.start();
          recognizing = true;
          recognitionStartPending = false;
          console.info('recognition.start() succeeded on retry');
          return true;
        } catch (e2) {
          console.warn('Secondary recognition.start() threw:', e2 && e2.message ? e2.message : e2);
        }
      }
      appendMessage('❌ Voice recognition failed to start: ' + (err?.message || err), 'bot');
      recognizing = false;
      stopLiveMeter();
      if (micBtn) micBtn.textContent = '🎤';
      return false;
    }
  }

  function stopRecognitionSafe() {
    try { if (recognition) recognition.stop(); } catch (e) {}
    recognizing = false;
    recognitionStartPending = false;
    stopLiveMeter();
    if (micBtn) micBtn.textContent = '🎤';
  }
}

if (micBtn) {
  micBtn.onclick = async () => {
    if (!recognition) {
      appendMessage('❌ Speech recognition not supported in this browser', 'bot');
      return;
    }

    // Prevent starting while a start is pending
    if (recognitionStartPending) {
      console.warn('Recognition start already pending — ignoring click');
      return;
    }

    if (recognizing) {
      // use safe stopper
      stopRecognitionSafe();
      return;
    }

    try {
      // Ensure browser prompts for mic access (reduces 'not-allowed' errors)
      await ensureMicPermission();
    } catch (permErr) {
      console.error('Microphone permission failed:', permErr);
      appendMessage('❌ Microphone access denied or unavailable. Check browser/site microphone permissions.', 'bot');
      return;
    }

    // Quick pre-start signal check using the shared measurer
    try {
      // derive default threshold from per-device baseline when available
      // Lowered default to support very quiet microphones (observed RMS ~6e-6..9e-6)
      let DEFAULT_THRESHOLD = 0.0000005;
      try {
        const did = micSelect && micSelect.value ? micSelect.value : (localStorage.getItem(SAVED_MIC_KEY) || '');
        const baseline = getBaselineForDevice(did);
        if (baseline && baseline > 0) {
          // use a fraction of baseline as threshold (more permissive for quiet mics)
          DEFAULT_THRESHOLD = Math.max(1e-7, baseline * 0.25);
          console.info('using device baseline threshold', DEFAULT_THRESHOLD, 'baseline', baseline);
        }
      } catch (e) { /* ignore */ }
      const result = await measureMicRms(350, DEFAULT_THRESHOLD);
      const hasSignal = result.hasSignal;
      const maxRms = result.maxRms || 0;
      if (micStatus) micStatus.textContent = `Mic RMS: ${maxRms.toFixed(6)}`;
      // If measured RMS is below threshold and user hasn't opted to bypass, attempt an active listen
      if (!hasSignal && !(bypassMicCheck && bypassMicCheck.checked)) {
        const now = Date.now();
        if (micStatus) micStatus.textContent = `Mic: very low signal (RMS ${maxRms.toFixed(6)})`;
        const fallbackAllowed = maxRms > 0 && maxRms >= (DEFAULT_THRESHOLD * 0.4);
        if (fallbackAllowed) {
          if (now - lastMicWarningAt > 3000) {
            appendMessage(`⚠️ Microphone signal is low (RMS ${maxRms.toFixed(6)}). I'll attempt to listen briefly before starting recognition.`, 'bot');
            lastMicWarningAt = now;
          }
          // Try an active short listen (2.5s) using the baseline-derived detection threshold
          try {
            let baseline = 0;
            try { const did = micSelect && micSelect.value ? micSelect.value : (localStorage.getItem(SAVED_MIC_KEY) || ''); baseline = getBaselineForDevice(did) || 0; } catch(e){}
            const detectionThreshold = baseline > 0 ? Math.max(1e-8, baseline * 0.2) : Math.max(1e-8, DEFAULT_THRESHOLD * 0.5);
            console.info('pre-start active listen using detectionThreshold', detectionThreshold, 'baseline', baseline);
            try { /* diag elements removed */ } catch(e){}
            const heard = await waitForSpeech(2500, detectionThreshold);
            console.info('pre-start waitForSpeech result', heard, 'detectionThreshold=', detectionThreshold);
            if (!heard || !heard.hasSpeech) {
              if (now - lastMicWarningAt > 3000) {
                appendMessage('⚠️ No voice activity detected during the brief listen. Select a different microphone or check permissions.', 'bot');
                lastMicWarningAt = now;
              }
              return;
            }
            // If we did hear speech, continue to start recognition
          } catch (err) {
            console.warn('Active pre-start listen failed', err);
            appendMessage('❌ Microphone check failed. Please check browser/OS microphone settings.', 'bot');
            return;
          }
        } else {
            if (now - lastMicWarningAt > 3000) {
                appendMessage(`⚠️ Microphone signal is very low (RMS ${maxRms.toFixed(6)}). Move the microphone closer or select a different microphone before starting voice input.`, 'bot');
                lastMicWarningAt = now;
              }
          return;
        }
      }
    } catch (err) {
      console.warn('pre-start signal check failed', err);
    }

    // use safe starter to avoid "recognition has already started" errors
    // Aggressive approach: recreate a fresh recognition instance on each mic click to
    // avoid any stale internal recognition state inside the browser implementation.
    try { createRecognition(); } catch (e) { console.warn('recreate before start failed', e); }
    const started = startRecognitionSafe();

    if (started) {
      // briefly disable the button to avoid extra clicks during startup
      try { micBtn.disabled = true; } catch (e) {}
      setTimeout(() => { try { micBtn.disabled = false; } catch (e) {} }, 1000);
      micBtn.textContent = '⏹️';
      startLiveMeter();
    }
  };
}

// Start the live mic meter during active recognition
async function startLiveMeter() {
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) return;
  try {
    // If already running, don't recreate
    if (liveStream) return;
  // use selected device if present
  let lmConstraints = { audio: true };
  try { const saved = micSelect && micSelect.value ? micSelect.value : (localStorage.getItem(SAVED_MIC_KEY) || ''); if (saved) lmConstraints = { audio: { deviceId: { exact: saved } } }; } catch(e) { lmConstraints = { audio: true } }
  liveStream = await navigator.mediaDevices.getUserMedia(lmConstraints);
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    liveAudioCtx = new AudioCtx();
    const src = liveAudioCtx.createMediaStreamSource(liveStream);
    liveAnalyser = liveAudioCtx.createAnalyser();
    liveAnalyser.fftSize = 2048;
    src.connect(liveAnalyser);

    const buffer = new Float32Array(liveAnalyser.fftSize);

    function update() {
      // If analyser or buffer were cleared during async cleanup, stop the loop
      if (!liveAnalyser || !buffer) {
        liveMeterRaf = null;
        return;
      }
      try {
        liveAnalyser.getFloatTimeDomainData(buffer);
      } catch (e) {
        // analyser might have been disconnected/closed; bail out gracefully
        liveMeterRaf = null;
        return;
      }
      let sum = 0;
      for (let i = 0; i < buffer.length; i++) sum += buffer[i] * buffer[i];
      const rms = Math.sqrt(sum / buffer.length);
      const pct = Math.min(1, rms * 5);
      if (micLevel) micLevel.style.width = Math.round(pct * 100) + '%';
      liveMeterRaf = requestAnimationFrame(update);
    }

    update();
  } catch (err) {
    console.warn('startLiveMeter failed', err);
    // cleanup if partial
    stopLiveMeter();
  }
}

function stopLiveMeter() {
  try {
    if (liveMeterRaf) cancelAnimationFrame(liveMeterRaf);
  } catch (e) {}
  liveMeterRaf = null;
  try {
    if (liveAnalyser) liveAnalyser.disconnect();
  } catch (e) {}
  liveAnalyser = null;
  try {
    if (liveAudioCtx) liveAudioCtx.close();
  } catch (e) {}
  liveAudioCtx = null;
  try {
    if (liveStream) liveStream.getTracks().forEach(t => t.stop());
  } catch (e) {}
  liveStream = null;
  if (micLevel) micLevel.style.width = '0%';
}

// ...existing code...

// Append / Remove messages
function appendMessage(text, sender, isTyping = false) {
  const div = document.createElement("div");
  div.classList.add("message", sender);
  const contentDiv = document.createElement("div");
  contentDiv.classList.add("message-content");
  contentDiv.textContent = text;
  if (isTyping) contentDiv.classList.add("typing");
  div.appendChild(contentDiv);
  chatWindow.appendChild(div);
  chatWindow.scrollTop = chatWindow.scrollHeight;
}

function removeTypingIndicator() {
  const typing = chatWindow.querySelector(".message.bot .message-content.typing");
  if (typing) typing.parentElement.remove();
}

// Save / load chat
async function saveMessage(message, sender) {
  try {
    await fetch(`${API_BASE_URL}/api/messages`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ sender, message }),
    });
  } catch {}
}

async function loadChatHistory() {
  chatWindow.innerHTML = "";
  try {
    const res = await fetch(`${API_BASE_URL}/api/messages`);
    const history = await res.json();
    history.forEach((msg) => appendMessage(msg.message, msg.sender));
  } catch {}
}

