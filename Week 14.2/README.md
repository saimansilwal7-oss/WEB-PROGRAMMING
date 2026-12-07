# Week 14.2 — Node.js HTTP server and grade calculator

This week includes a browser-based weighted grade calculator and a separate Node.js HTTP server that reads student data from a JSON file.

## Browser exercise
Open `index.html` in a modern browser and test the weighted grade calculator and route-response preview.

## Run the Node.js server
1. Install Node.js 18 or newer.
2. Open a terminal in this folder.
3. Run `npm start` (or `node server.js`).
4. Visit `http://localhost:3000/`.

## Routes
- `GET /` — welcome text
- `GET /time` — current ISO timestamp as JSON
- `GET /health` — JSON health status
- `GET /data` — reads and returns `students.json`
- Unknown route — JSON 404 response
- Non-GET request — 405 response

The server runs locally; GitHub Pages can host the browser demo but cannot execute this Node.js process.
