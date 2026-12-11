# Campuslink Web Application

Standalone React website built with Vite.

## Requirements

- Node.js 20.19 or newer
- npm

## Install and run

From the repository root, install both applications once:

```bash
cd "/home/sura/Projects/CampuslinkApp"
npm install
```

Start the web application from this directory:

```bash
cd "/home/sura/Projects/CampuslinkApp/Web Application"
npm run dev
```

Or, from the repository root, use `npm run dev` to start the web application. Vite prints the local URL, usually `http://localhost:5173`.

If Vite reports that another process is already running for this project, use the existing server or stop it with `Ctrl+C` in its terminal before starting another copy.

For a production build and local preview, run from this directory:

```bash
npm run build
npm run preview
```

## Checks

```bash
npm test
npm run typecheck
```