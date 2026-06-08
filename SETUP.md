# Parchi UI — Slap onto Your Backend

Build the frontend into a static bundle and serve it directly from your existing backend Repl. No separate Repl needed.

---

## Step 1 — Build the frontend

On your local machine (or in a separate shell):

```bash
npm install
npm run build
```

This produces a `dist/` folder containing all the static files (HTML, JS, CSS).

---

## Step 2 — Copy `dist/` into your backend

Drop the entire `dist/` folder into the root of your backend Replit project. Your backend file tree should look like:

```
your-backend/
├── dist/           ← paste this here
│   ├── index.html
│   └── assets/
├── server.js       (or index.js / app.js)
├── package.json
└── ...
```

---

## Step 3 — Serve the static files from Express

Add this to your backend **after** all your API routes:

```js
const path = require('path')
const express = require('express')

// Serve the built frontend
app.use(express.static(path.join(__dirname, 'dist')))

// All non-API routes → return index.html (React Router handles the rest)
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'dist', 'index.html'))
})
```

> The wildcard `*` route must come **last** — after all your `/api/...` routes — otherwise it will swallow API requests.

---

## Step 4 — API calls (no env var needed)

Since the frontend is now served from the same server, use relative paths in your API calls:

```js
fetch('/api/your-endpoint')
```

No `VITE_API_URL` needed. No CORS issues either — same origin.

---

## That's it

Start your backend as usual. Visiting your backend Repl's URL will serve the Parchi UI, and all `/api/...` calls will hit your backend routes.

---

## Rebuilding after UI changes

Every time you update the UI, rebuild and re-paste the `dist/` folder:

```bash
npm run build
# then copy dist/ into your backend again
```
