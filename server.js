
// third attempt to serve static files

import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import bodyParser from "body-parser";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";
import multer from "multer";
import fs from "fs/promises";
import fsSync from "fs";
import rateLimit from "express-rate-limit";
// Use the global `fetch` available in recent Node versions instead of the
// `node-fetch` package to avoid adding another dependency.
import pdfParse from "pdf-parse/lib/pdf-parse.js";
import { fileTypeFromBuffer } from "file-type";
import mammoth from "mammoth";
import textract from "textract";
import { parse as csvParse } from "csv-parse/sync";
import xlsx from "xlsx";
import Tesseract from "tesseract.js";

dotenv.config();
const app = express();
const PORT = 5000;

// ESM: construct __dirname equivalent so we can serve static files
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(cors());
app.use(bodyParser.json());

// --- MongoDB connection ---
if (process.env.MONGO_URI) {
  // Connect without deprecated options; mongoose manages drivers internally.
  mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log("✅ MongoDB connected"))
    .catch(err => console.error("❌ MongoDB error:", err));
} else {
  console.warn("⚠️ MONGO_URI not set, skipping DB connection");
}

// --- Chat Schema ---
const chatSchema = new mongoose.Schema({
  sender: String,
  message: String,
  timestamp: { type: Date, default: Date.now }
});
const Chat = mongoose.model("Chat", chatSchema);

// --- File Schema (persist parsed text) ---
const fileSchema = new mongoose.Schema({
  filename: String,
  mime: String,
  text: String,
  uploadedAt: { type: Date, default: Date.now }
});
const File = mongoose.model("File", fileSchema);

// --- PDF Storage in memory (with upload limit) ---
// Prevent extremely large uploads from exhausting memory. Configure with UPLOAD_MAX_BYTES env var.
const UPLOAD_MAX_BYTES = process.env.UPLOAD_MAX_BYTES ? parseInt(process.env.UPLOAD_MAX_BYTES, 10) : 10 * 1024 * 1024; // 10 MB
// Temporarily store uploads on disk to avoid storing large buffers in memory for long
const diskStorage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, path.join(__dirname, 'uploads')),
  filename: (req, file, cb) => cb(null, `${Date.now()}-${file.originalname}`)
});
const upload = multer({ storage: diskStorage, limits: { fileSize: UPLOAD_MAX_BYTES } });

// In-memory cache for the last parsed file ID (for quick lookup). Prefer DB for production.
let lastFileId = null;

// --- Routes ---

// Rate limiter for upload/ask endpoints to reduce abuse
const limiter = rateLimit({ windowMs: 60 * 1000, max: 30 }); // 30 requests per minute
app.use(['/api/upload-file', '/api/ask'], limiter);

// Save chat message
app.post("/api/messages", async (req, res) => {
  try {
    if (!Chat) return res.json([]);
    const { sender, message } = req.body;
    const chat = new Chat({ sender, message });
    await chat.save();
    res.status(201).json({ success: true });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// Get all messages
app.get("/api/messages", async (req, res) => {
  try {
    if (!Chat) return res.json([]);
    const messages = await Chat.find().sort({ timestamp: 1 });
    res.json(messages);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Delete all messages
app.delete("/api/messages", async (req, res) => {
  try {
    if (!Chat) return res.json({ success: true });
    await Chat.deleteMany({});
    res.json({ success: true, message: "All messages deleted" });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// Upload & parse PDF
app.post("/api/upload-file", upload.single("file"), async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ success: false, error: "No file uploaded" });

    const filePath = req.file.path;
    const fileBuf = await fs.readFile(filePath);
    const ft = await fileTypeFromBuffer(fileBuf).catch(() => null);
    const mime = ft?.mime || req.file.mimetype || "application/octet-stream";

    let extracted = "";

    if (mime === "application/pdf") {
      const data = await pdfParse(fileBuf);
      extracted = data.text || "";
    } else if (mime === "application/vnd.openxmlformats-officedocument.wordprocessingml.document") {
      const result = await mammoth.extractRawText({ buffer: fileBuf }).catch(() => ({ value: "" }));
      extracted = result.value || "";
    } else if (mime === "text/plain") {
      extracted = fileBuf.toString("utf8");
    } else if (mime === "text/csv") {
      const records = csvParse(fileBuf.toString("utf8"));
      extracted = records.map(r => r.join(" ")).join("\n");
    } else if (mime === "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" || mime === "application/vnd.ms-excel") {
      const wb = xlsx.read(fileBuf, { type: "buffer" });
      extracted = wb.SheetNames.map(n => xlsx.utils.sheet_to_csv(wb.Sheets[n])).join("\n");
    } else if (mime === "application/vnd.openxmlformats-officedocument.presentationml.presentation") {
      extracted = await new Promise((resolve, reject) => {
        textract.fromFileWithPath(filePath, (err, txt) => err ? reject(err) : resolve(txt));
      }).catch(() => "");
    } else if (mime && mime.startsWith("image/")) {
      const { data: { text } } = await Tesseract.recognize(filePath, 'eng');
      extracted = text || "";
    } else {
      extracted = await new Promise((resolve, reject) => {
        textract.fromFileWithPath(filePath, (err, txt) => err ? reject(err) : resolve(txt));
      }).catch(() => "");
    }

  // Persist parsed text in DB
  const fileDoc = await File.create({ filename: req.file.originalname, mime, text: (extracted || "").toString() });
  // Keep lastFileId for backward compatibility but return the fileId to the client
  lastFileId = fileDoc._id;

    // Remove the temporary upload
    await fs.unlink(filePath).catch(() => {});

    res.json({ success: true, fileId: fileDoc._id, textPreview: fileDoc.text.slice(0, 300) + "..." });
  } catch (err) {
    console.error("Upload/parse error:", err);
    res.status(500).json({ success: false, error: "Failed to parse file" });
  }
});

// Get PDF content
app.get("/api/file-content", async (req, res) => {
  try {
    // Allow client to request a specific fileId (per-session). Fall back to lastFileId for compatibility.
    const fileId = req.query.fileId || null;
    const idToUse = fileId || lastFileId;
    if (!idToUse) return res.json({ text: "" });
    const doc = await File.findById(idToUse).lean();
    res.json({ text: doc?.text || "" });
  } catch (err) {
    res.status(500).json({ text: "" });
  }
});

// Get file status (whether a file is loaded and a short preview)
app.get("/api/file", async (req, res) => {
  try {
    // Support per-session fileId via query param. Fall back to lastFileId for compatibility.
    const fileId = req.query.fileId || null;
    const idToUse = fileId || lastFileId;
    if (!idToUse) return res.json({ hasFile: false, preview: "" });
    const doc = await File.findById(idToUse).lean();
    return res.json({ hasFile: Boolean(doc?.text && doc.text.trim()), preview: doc?.text ? doc.text.slice(0, 300) + "..." : "" });
  } catch (err) {
    return res.json({ hasFile: false, preview: "" });
  }
});

// Clear the loaded file from memory
app.delete("/api/file", async (req, res) => {
  // If ADMIN_API_KEY is set, require it for destructive operations
  const adminKey = process.env.ADMIN_API_KEY;
  if (adminKey) {
    const provided = req.headers['x-admin-key'] || req.query.adminKey;
    if (!provided || provided !== adminKey) return res.status(401).json({ success: false, error: 'Missing or invalid admin key' });
  }

  try {
    // Allow deletion of a specific fileId (from query or body) or fallback to lastFileId
    const fileId = req.query.fileId || req.body?.fileId || null;
    if (fileId) {
      await File.findByIdAndDelete(fileId);
      // If we deleted the lastFileId, clear it
      if (String(lastFileId) === String(fileId)) lastFileId = null;
      return res.json({ success: true, message: `File ${fileId} cleared` });
    }

    if (lastFileId) await File.findByIdAndDelete(lastFileId);
    lastFileId = null;
    res.json({ success: true, message: "File cleared" });
  } catch (err) {
    res.status(500).json({ success: false, error: 'Failed to clear file' });
  }
});

// Ask AI
app.post("/api/ask", async (req, res) => {
  const { message } = req.body;
  if (!message) return res.json({ reply: "No message provided." });

  try {
    // Get last 20 messages for context
    const history = Chat ? await Chat.find().sort({ timestamp: 1 }) : [];
    const limitedHistory = history.slice(-20);

    const contents = limitedHistory.map(msg => ({
      role: msg.sender === "user" ? "user" : "model",
      parts: [{ text: msg.message }]
    }));

    // Include persisted file context if client provided a fileId or if lastFileId exists
    const requestedFileId = req.body?.fileId || req.query?.fileId || null;
    const idToUse = requestedFileId || lastFileId;
    if (idToUse) {
      const fileDoc = await File.findById(idToUse).lean();
      if (fileDoc?.text) {
        contents.unshift({ role: "user", parts: [{ text: "Document for context:\n" + fileDoc.text.slice(0, 2000) }] });
      } else {
        contents.unshift({ role: "model", parts: [{ text: "You are a helpful AI assistant." }] });
      }
    } else {
      contents.unshift({ role: "model", parts: [{ text: "You are a helpful AI assistant." }] });
    }

    // Latest user input
    contents.push({ role: "user", parts: [{ text: message }] });

    // Call Gemini API
    if (!process.env.GEMINI_API_KEY) {
      return res.json({ reply: `(local fallback) You asked: "${message}"` });
    }

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${process.env.GEMINI_API_KEY}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ contents })
      }
    );

    if (!response.ok) {
      const txt = await response.text().catch(() => "");
      console.error("Gemini API error:", response.status, txt);
      return res.json({ reply: "❌ Failed to get response from AI." });
    }

    const data = await response.json();
    const reply = data.candidates?.[0]?.content?.parts?.[0]?.text || "No response from AI.";
    res.json({ reply });
  } catch (err) {
    console.error(err);
    res.json({ reply: "❌ Failed to get response from AI." });
  }
});

// If a built React client exists at client/dist, serve it. Otherwise serve
// the original static files from the project root.
const clientDist = path.join(__dirname, 'client', 'dist');
if (fsSync.existsSync(clientDist)) {
  app.use(express.static(clientDist));
  // Use a RegExp route to avoid path-to-regexp parsing of wildcard tokens
  app.get(/^\/.*/, (req, res) => res.sendFile(path.join(clientDist, 'index.html')));
} else {
  // Serve root static files (legacy single-file UI)
  app.use(express.static(path.join(__dirname, '.')));
  app.get('/', (req, res) => res.sendFile(path.join(__dirname, 'index.html')));
}

// Start listening after routes/middleware are registered
app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
