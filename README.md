# Netlify Chatbot (local)

This project is a simple chatbot frontend + Node/Express backend that can:

- Accept file uploads (PDF, DOCX, TXT, CSV, XLSX, PPTX, images) and extract text
- Use the extracted text as context when asking an AI model (Gemini)
- Provide voice input (browser SpeechRecognition) and speech output (SpeechSynthesis)

Quick start

````bash
npm install
npm start
# open http://localhost:8080 (or open index.html directly)
```markdown
# Netlify Chatbot (local)

This project is a simple chatbot frontend + Node/Express backend that can:

- Accept file uploads (PDF, DOCX, TXT, CSV, XLSX, PPTX, images) and extract text
- Use the extracted text as context when asking an AI model (Gemini)
- Provide voice input (browser SpeechRecognition) and speech output (SpeechSynthesis)

Quick start

```bash
npm install
node server.js
# open http://localhost:5000 in your browser
````

Smoke test

```bash
bash smoke-test.sh
```

Notes

- Uploaded files are now stored temporarily on disk (in `uploads/`) and parsed. The parsed text is persisted to MongoDB in the `files` collection.
- Environment variables added:

  - `UPLOAD_MAX_BYTES` — maximum upload size in bytes (default: 10485760 = 10 MB).
  - `ADMIN_API_KEY` — optional admin key to protect destructive endpoints (pass via `x-admin-key` header or `?adminKey=` query param).
  - `GEMINI_API_KEY` — set this to use the Gemini API; otherwise the server returns a local fallback reply for development.
  - `MONGO_URI` — MongoDB connection string (recommended for persistence).

- If `MONGO_URI` is not provided the server will skip DB connection; some features (persistence) require Mongo.

Deployment

- This repo currently runs a full Node server. To deploy on Netlify, convert the backend endpoints to Netlify Functions or host the backend separately and point the frontend to it.

If you'd like, I can help convert the endpoints to serverless functions.

```

```
