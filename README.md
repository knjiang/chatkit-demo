# ChatKit Demo

A React application demonstrating OpenAI's ChatKit integration with your custom workflow.

## Setup

1. Dependencies are already installed!

2. Create a `.env` file with your OpenAI API key:
   ```bash
   cp .env.example .env
   # Edit .env and add your OPENAI_API_KEY
   ```

3. Start the backend server (in one terminal):
   ```bash
   npm run server
   ```

4. Start the React dev server (in another terminal):
   ```bash
   npm run dev
   ```

5. Open your browser to `http://localhost:3000`

## Features

- Uses your custom ChatKit workflow: `wf_68e4182ad4e081909f00b8a9881652f0066c093e0bd76403`
- Server-side session token generation for security
- React integration with ChatKit via the global script API
- Clean, modern UI with gradient background

## Project Structure

- `src/App.jsx` - Main ChatKit React component
- `src/main.jsx` - React app entry point
- `public/index.html` - HTML with ChatKit script tag
- `server.js` - Express server for ChatKit session tokens
- `vite.config.js` - Vite configuration with proxy

## How It Works

1. The ChatKit script loads from OpenAI's CDN
2. Backend creates a session using your workflow ID
3. Frontend receives a client secret token
4. ChatKit initializes with the token and renders the chat UI
