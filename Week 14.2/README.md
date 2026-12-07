# Week 14.2 — Node.js HTTP server and file processing

## Files
- `server.js`: built-in HTTP server with GET /, /time, /health and /data routes, 404 handling and method validation.
- `students.json`: sample student score data.
- `grades.js`: validates scores, calculates averages and letter grades, writes `grades.json`, and prints a table.
- `list-files.js`: asynchronously lists regular files and sizes.
- `grade-calculator.html`: browser-based weighted grade calculator.
- `practice-exercises.html`: explanations of file I/O, CommonJS exports, status codes and server testing.
- `index.html`: interactive overview and route response preview.

## Run locally (Node.js 18+)
```bash
npm start
npm run grades
npm run list
```
In another terminal, test the server:
```bash
curl http://localhost:3000/health
curl http://localhost:3000/time
curl http://localhost:3000/data
curl http://localhost:3000/unknown
```

The server uses only Node.js built-in modules; no npm packages are required.
