# Week 13.2 — React Router course catalog

## Static overview
Open `index.html` for a static-host-friendly overview and route demonstration.

## Complete React Router project
The runnable Vite project is in `react-router-app/`.
1. Open a terminal in that folder.
2. Run `npm install`.
3. Run `npm run dev`.
4. Run `npm run build` to create a production build.

## Routes
- `/` — home
- `/courses` — catalog
- `/courses/:courseId` — dynamic course detail using useParams
- `/about` — about page
- `*` — not-found route

HashRouter is used so the application works on static hosting without server rewrite rules. The JSX example in `react-router-source.jsx` is a concise reference; the Vite project is the full implementation.

## Practice
`practice-exercises.html` explains client-side navigation, Link vs anchor, route parameters, fallback routes, and why HashRouter is suitable for static hosting.
