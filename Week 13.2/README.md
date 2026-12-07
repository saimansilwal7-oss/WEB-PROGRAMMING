# Week 13.2 — Client-side routing and course catalog

The browser demo in `index.html` demonstrates home, catalog, course-detail, about, and not-found routes using the URL hash. This allows the demo to run directly on static GitHub Pages.

## React Router source
`react-router-source.jsx` contains a React Router v6 example using `BrowserRouter`, `Routes`, `Route`, `Link`, and `useParams`.

## Run the React Router example in a React project
1. Create or open a React project.
2. Install dependencies: `npm install react-router-dom`.
3. Copy `react-router-source.jsx` into the app and import it from the entry point.
4. Start the React development server with the project's start script.

## Concepts demonstrated
- Route matching and nested URL parameters
- Link navigation without full-page reloads
- Data lookup using a route parameter
- A fallback route for unknown paths
