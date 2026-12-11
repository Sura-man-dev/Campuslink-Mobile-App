# CampusLink

CampusLink contains separate web and Expo mobile applications. Run commands from this repository's root directory unless noted otherwise.

## Install

```bash
npm install
```

## Run the web application

```bash
npm run dev:web
```

Open the URL Vite prints, usually `http://localhost:5173`.

## Run the mobile application

In a second terminal:

```bash
npm run dev:mobile
```

Scan Expo's QR code with Expo Go, or press `w` in the Expo terminal to open its web preview. Use `a` to open an installed Android emulator.

## Validate

```bash
npm run build:web
npm run test:web
npm run lint:mobile
npm run typecheck:mobile
```