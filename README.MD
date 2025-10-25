<h1 align="center">✨ Full-Stack Chat App with Auth & Emails ✨</h1>

Highlights:

- 🔐 Custom JWT Authentication (no 3rd-party auth)
- ⚡ Real-time Messaging via Socket.io
- 🟢 Online/Offline Presence Indicators
- 🔔 Notification & Typing Sounds (with toggle)
- 📨 Welcome Emails on Signup (Resend)
- 🗂️ Image Uploads (Cloudinary)
- 🧰 REST API with Node.js & Express
- 🧱 MongoDB for Data Persistence
- 🚦 API Rate-Limiting powered by Arcjet
- 🎨 Beautiful UI with React, Tailwind CSS

---

# Chatify

Chatify is a compact full-stack real-time chat application with authentication, image sharing and basic bot protection. It uses a React + Tailwind frontend and a Node/Express backend with MongoDB and Socket.IO.

## Features

- Real-time one-to-one chat using Socket.IO
- Authentication (JWT stored in an HTTP-only cookie)
- Send text messages and images
  - Images upload to Cloudinary when configured
  - Base64 fallback for local development when Cloudinary isn't configured
- Optimistic UI for sending messages
- Optional Arcjet middleware for bot detection and rate limiting
- Tailwind CSS + DaisyUI for rapid theming and components

---

## Repository structure (top-level)

```
package.json
README.MD
backend/
  package.json
  src/
    server.js
    controllers/
    routes/
    lib/        # helpers: cloudinary, db, env, arcjet, socket
    models/
    middleware/
frontend/
  package.json
  src/
    main.jsx
    App.jsx
    pages/
    components/
    index.css
```

---

## Prerequisites

- Node.js v18+ (recommended)
- npm
- MongoDB database (Atlas or local)
- (Optional) Cloudinary account for production image hosting
- (Optional) Arcjet account for bot protection

---

## Environment variables

Create a `.env` file inside `backend/`. Example (do not commit secrets):

```env
PORT=3000
MONGO_URI=mongodb+srv://<username>:<password>@cluster0.mongodb.net/chatify
NODE_ENV=development
JWT_SECRET=supersecret
CLIENT_URL=http://localhost:5173

# Optional: Email (Resend)
RESEND_API_KEY=your_resend_api_key
EMAIL_FROM=you@example.com
EMAIL_FROM_NAME=YourName

# Optional: Cloudinary (recommended for production)
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret

# Optional: Arcjet (bot protection)
ARCJET_KEY=your_arcjet_key
ARCJET_ENV=development
```

Notes:
- If Cloudinary credentials are missing, the backend falls back to storing the base64 image string (development fallback).
- If Arcjet is not provided, the middleware may be skipped or configured in DRY_RUN mode for local dev.

---

## Local development (quick start)

Start backend and frontend in separate terminals.

### Backend

```bash
cd backend
npm install
npm run dev
```

By default the backend listens on port `3000` (see `backend/.env`).

### Frontend

```bash
cd frontend
npm install
npm run dev
```

Vite usually serves at `http://localhost:5173`.

---

## Testing functionality

- Sign up and login using the UI.
- Open a chat and send a text message — it should show up instantly.
- Attach and send an image:
  - Client enforces a 2MB max file size by default.
  - If Cloudinary credentials are set in `backend/.env`, images are uploaded to Cloudinary and the DB stores the returned URL.
  - If Cloudinary is NOT configured, the server stores the base64 image string (development fallback). This is useful for local testing but not recommended for production.

  ![alt text](image.png)
  ![alt text](image-2.png)

---

## Troubleshooting

- "Server error" when sending images:
  - Check the backend logs. If Cloudinary upload fails you will see a `Cloudinary upload error:` message.
  - Confirm Cloudinary env vars are set, or rely on the base64 fallback for dev.
  - Inspect the browser network tab for the POST `/api/messages/send/:id` response body and status.

- Arcjet related errors (403 or 429):
  - If you don't have an Arcjet key, either set `ARCJET_KEY` or run Arcjet in dry-run / disable its middleware for local development.

- 413 / Request entity too large:
  - The backend JSON body parser limit is configured to `10mb` in `backend/src/server.js`. For very large base64 payloads either increase the limit or use Cloudinary/direct upload.

- Tailwind `@apply` editor warnings:
  - Some editors may report lint warnings for Tailwind directives. These are harmless if Tailwind is configured; run the dev server to validate the actual build.

---
