# Evaan — Conversational AI Chatbot

Evaan is a modular, service-oriented conversational AI assistant built as a Single Page Application (React + Vite) with a stateless Node.js/Express backend and MongoDB persistence. The system integrates with Google Gemini (LLM) to generate responses and manages short- and long-term user memory for more coherent multi-turn conversations.

---

## Table of contents
- [Project Goals](#project-goals)
- [Features](#features)
- [Architecture](#architecture)
- [Getting started](#getting-started)
  - [Requirements](#requirements)
  - [Environment variables](#environment-variables)
  - [Local development](#local-development)
- [Folder structure](#folder-structure)
- [Components](#components)
- [API overview](#api-overview)
- [Deployment & scaling notes](#deployment--scaling-notes)
- [Security & privacy](#security--privacy)
- [Contributing](#contributing)
- [License & credits](#license--credits)

---

## Project Goals
- Provide a responsive, interactive chat UI that feels natural and persistent across sessions.
- Keep the backend stateless so instances can scale horizontally.
- Store long-term user facts and short-term session memories in MongoDB.
- Use Google Gemini as the primary LLM for fast, cost-effective responses.

---

## Features
- Multi-turn conversation with context-aware responses.
- Memory management: sessions, long-term user facts, and chat logs.
- Tone analysis and metadata on messages.
- Optimistic UI updates on the frontend for snappy UX.
- Clear separation of concerns: controllers, services, models.

---

## Architecture

System overview: Evaan uses a Service-Oriented Architecture (SOA). The stack is:
- Frontend: React + Vite (SPA)
- Backend: Node.js + Express (stateless API)
- Database: MongoDB (Atlas recommended)
- LLM: Google Gemini (e.g., `gemini-2.5-flash`)

High-level diagram (Mermaid):

```mermaid
graph TD
    User[User / Client] -->|HTTP/JSON| LB[Load Balancer / Nginx]
    LB -->|Requests| API[Node.js API Server]
    
    subgraph Backend Services
    API -->|Validates| Controller[Chat Controller]
    Controller -->|Analyze| ToneService[Tone Analyzer]
    Controller -->|Fetch Context| MemoryService[Memory Manager]
    Controller -->|Generate| GeminiService[Gemini Wrapper]
    end
    
    subgraph Data Persistence
    MemoryService <-->|Read/Write| Mongo[(MongoDB Atlas)]
    Mongo -->|Store| Users[User Collection]
    Mongo -->|Store| Sessions[Session Collection]
    Mongo -->|Store| ChatLogs[Memory Collection]
    end
    
    GeminiService <-->|Prompt/Response| LLM[Google Gemini API]
```

---

## Getting started

### Requirements
- Node.js >= 18
- pnpm / npm / yarn
- MongoDB Atlas (or local MongoDB)
- Google Cloud credentials / Gemini API key (or an equivalent LLM endpoint)
- Optional: Docker and Docker Compose for containerized local run

### Environment variables
Create a `.env` file in the backend root (example below). Never commit secrets.

Example `.env` (backend)
```
PORT=4000
MONGODB_URI=mongodb+srv://<user>:<pass>@cluster0.mongodb.net/evaan?retryWrites=true&w=majority
JWT_SECRET=your_jwt_secret_here
GEMINI_API_KEY=your_google_gemini_api_key_or_service_account_token
GEMINI_API_URL=https://api.example.com/v1/gemini-2.5-flash
NODE_ENV=development
```

Frontend `.env` (if needed)
```
VITE_API_BASE_URL=http://localhost:4000/api
```

### Local development

1. Clone repository
```bash
git clone https://github.com/surajsingh001706/Evaan-Chatbot.git
cd Evaan-Chatbot
```

2. Install dependencies
- Backend:
  ```bash
  cd server
  pnpm install    # or npm install / yarn
  ```
- Frontend:
  ```bash
  cd ../client
  pnpm install
  ```

3. Start services
- Start backend (from /server):
  ```bash
  pnpm dev         # or npm run dev
  ```
- Start frontend (from /client):
  ```bash
  pnpm dev
  ```

4. Open the client (typically http://localhost:5173) and start chatting.

---

## Folder structure (high-level)
- /client — React + Vite SPA
  - src/
    - components/
    - hooks/ (e.g., useChat)
    - api.ts
    - styles/
- /server — Express API
  - src/
    - controllers/  — stateless route handlers
    - services/     — business logic (MemoryService, GeminiService, ToneService)
    - models/       — Mongoose schemas (User, Session, Memory)
    - routes/
    - utils/
    - app.ts / server.ts
- /scripts — helper scripts, database seeding, migrations
- README.md

---

## Components (detailed)

### Frontend (React + Vite)
- Role: presentation and UX.
- Key libraries: axios, framer-motion, tailwindcss (or chosen CSS).
- Important patterns:
  - `useChat` hook: handles optimistic local updates, streaming responses, typing/loader states.
  - `api.ts`: single place for HTTP interactions and token handling.

### Backend (Express + Node.js)
- Role: orchestrates prompts and system flows; stateless.
- Key responsibilities:
  - Validate incoming requests and user authentication.
  - Build prompt/context for Gemini through the GeminiService.
  - Manage short-term context (sessions) and long-term facts (users/memories).
  - Tone analysis and metadata enrichment.
- Organization:
  - Controllers: minimal, stateless, orchestrating the services.
  - Services: encapsulate business logic and external integrations.
  - Models: Mongoose schemas for persistence.

### Database (MongoDB)
- Stores:
  - Users: long-lived facts (profile, preferences, persistent memories).
  - Sessions: active conversation context and ephemeral tokens/metadata.
  - Memories/ChatLogs: chat transcripts, tone tags, embeddings (optional).

### AI Engine (Google Gemini)
- Responsible for generation, with a wrapper service (GeminiService) that:
  - Builds safe prompts (system + user + memory context).
  - Sends requests to Gemini.
  - Handles rate limiting, retries, and streaming where supported.

---

## API Overview (examples)
- POST /api/chat/send — send a user message, returns streaming/generative response
- GET /api/session/:id — fetch session context
- POST /api/user/:id/memory — add a persistent memory/fact
- GET /api/user/:id/memories — list user memories

(See server README or /server/src/routes for full list.)

---

## Deployment & scaling notes
- Backend is stateless — scale horizontally behind a load balancer (Nginx or cloud LB).
- Use Kubernetes or Docker Compose for container orchestration.
- Use MongoDB Atlas with proper indices for sessions & memories to maintain performance.
- Externalize secrets to your cloud provider (Secrets Manager, K8s Secrets).
- Monitor LLM usage and set throttles to avoid unexpectedly high costs.

---

## Security & privacy
- Never log raw messages containing sensitive PII.
- Use HTTPS and enforce TLS for all external LLM calls and client traffic.
- Apply rate limiting and authentication (JWT or session tokens).
- For privacy-sensitive deployments, consider on-premise or private LLM options and stringent data-retention policies.

---

## Troubleshooting & tips
- If LLM calls fail, confirm API key and endpoint, and check for quota or billing limits.
- For poor-context responses, tune prompt engineering and adjust how many prior messages are sent as context.
- For performance issues, add caching for non-sensitive calls and paginate memory fetches.

---

## Contributing
Contributions are welcome! Guiding steps:
1. Fork the repository.
2. Create a feature branch: `git checkout -b feat/your-feature`
3. Run tests and linting locally.
4. Open a pull request with a clear description.

Please follow the repository's code style and include tests for new functionality.
---
