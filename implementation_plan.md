# 🚀 Backend Architecture & Real Data Integration Plan

This document outlines the architecture, database schema, API design, and frontend migration strategy to transition **CricPulse** from static mock data to a fully functional, live production system with real-time score feeds and AI-powered predictions.

> **Implementation note:** We will not build the entire architecture in one jump. The safest path is a staged monorepo rollout that first moves the React app onto an API contract backed by existing mock-shaped data, then plugs in real cricket feeds, then adds persistence, live broadcasts, and finally the AI bot. This keeps every step testable and avoids debugging frontend migration, provider mapping, database schemas, sockets, and AI behavior at the same time.

---

## 🏗️ Architectural Overview

We will establish a modern **three-tier architecture** that keeps the frontend fast and responsive, while the backend continuously ingests cricket feeds, calculates predictions, and broadcasts updates instantly to all connected clients.

```mermaid
graph TD
    subgraph Client Layer (React)
        Client["React Web Client (Vite)"]
    end

    subgraph Backend Layer (Node.js/Express)
        Server["Express API Server"]
        WS["Socket.io WebSocket Server"]
        Poller["API Ingestion Engine (Cron)"]
        AI["AI Prediction Service"]
    end

    subgraph Data Layer
        DB[("MongoDB Database")]
    end

    subgraph External
        FeedAPI["Cricket Data API (EntitySport / CricAPI)"]
    end

    %% Data Flow
    FeedAPI -->|Live Poll| Poller
    Poller -->|Write raw scores| DB
    Poller -->|Trigger Prediction| AI
    AI -->|Save win probability| DB
    Poller -->|Broadcast score update| WS
    WS -->|WebSocket Push| Client
    Client -->|REST Query / REST API| Server
    Server -->|Read standings & historical data| DB
```

---

## ✅ Pre-Implementation Product Fixes

The current browser review surfaced two UI issues that should be fixed before real data integration, because live/provider data will introduce longer names, wider numbers, and more frequent route transitions:

1.  **Route scroll restoration**
    - Current behavior can preserve old scroll position after navigation, causing headers to open clipped beneath the navbar.
    - Add a lightweight `ScrollToTop` component that listens to route pathname changes and calls `window.scrollTo(0, 0)`.
2.  **Scorecard column spacing**
    - Scorecard numeric columns are too tight, causing values like wickets and strike rate to visually merge.
    - Increase stat column widths/gaps and verify on desktop and mobile.

These are small frontend polish tasks and should be completed before the backend migration begins.

---

## 🛠️ Technology Stack

We propose a robust, highly cohesive JavaScript/Node.js stack that mirrors the frontend language, ensuring clean full-stack coordination.

*   **Runtime & Framework**: Node.js with **Express** (clean, fast, scalable).
*   **Database**: **MongoDB** with **Mongoose**. Highly flexible JSON-like document structure that maps perfectly to complex cricket data (batting/bowling scorecards, ball-by-ball commentary array) without requiring 15 relational tables.
*   **Real-time Push**: **Socket.io** (WebSockets with automatic polling fallback) to broadcast ball-by-ball live score adjustments, commentary, and AI win probabilities instantly.
*   **Background Jobs**: **node-cron** to trigger external API synchronization at regular intervals (e.g., every 15s during active live matches).
*   **Local Development**: **Concurrently** to launch both frontend and backend with a single `npm run dev` command.

### Rollout Decision

MongoDB, Socket.io, and provider polling remain part of the target architecture, but they should be introduced after the frontend has been migrated to a stable API client. The first backend milestone should return the same internal data shape the UI already consumes. This allows us to validate routing, loading states, error states, and page rendering before introducing real provider variability.

---

## 🧭 Implementation Phases

### Phase 0: Frontend Readiness Fixes

- Add route scroll restoration.
- Fix scorecard stat column spacing and responsive behavior.
- Confirm Home, Match Detail, Teams, Team Detail, and CricAI shell still render correctly in the browser.

### Phase 1: Frontend Data Access Layer

- Create `src/services/api.js`.
- Create custom hooks:
  - `src/hooks/useMatches.js`
  - `src/hooks/useMatchDetail.js`
  - `src/hooks/useTeams.js`
  - `src/hooks/useTeamDetail.js`
- Add `.env`-controlled data mode:
  - `VITE_DATA_MODE=mock`
  - `VITE_API_BASE_URL=http://localhost:4000/api`
- Keep mock files as a fallback so the UI never breaks during backend work.
- Refactor pages away from direct imports like `MATCHES`, `TEAMS_DATA`, and `PLAYERS_DATA`.

### Phase 2: Mock-Compatible Express Backend

- Add a `server/` folder in the same repo.
- Implement Express endpoints using the existing mock data shape first.
- Add `concurrently` so one command starts both client and backend.
- Validate the frontend against backend responses before adding real external APIs.

### Phase 3: Provider Adapter & Real Cricket Feed

- Add provider adapters under `server/services/providers/`.
- Normalize provider-specific responses into the existing CricPulse internal match/team/player shape.
- Start with read-only REST sync for matches and team data.
- Add provider configuration via backend environment variables only; API keys must not be exposed to the Vite frontend.

### Phase 4: Persistence With MongoDB

- Add MongoDB/Mongoose after provider normalization works.
- Store normalized matches, teams, players, standings, commentary, and prediction snapshots.
- Keep schemas close to the current frontend shape for smooth compatibility.

### Phase 5: Live Polling & Socket Updates

- Add `node-cron` polling for active live matches.
- Add Socket.io events:
  - `matchUpdate`
  - `commentaryUpdate`
  - `predictionUpdate`
- Add a simulator script before spending real API limits:
  - `server/scripts/simulateLiveMatch.js`

### Phase 6: AI Prediction Engine

- Implement deterministic win probability first using match state:
  - runs required
  - balls remaining
  - wickets lost
  - current run rate
  - required run rate
  - innings/format context
- Save prediction output to the match document.
- Generate concise insight text from the same calculated factors.

### Phase 7: CricAI Bot Integration

- Keep the current CricAI UI mounted during earlier phases.
- Wire the bot only after match data, predictions, and live context are stable.
- Add backend chat endpoint later, with match-aware context and guardrails.

---

## 🗄️ Database & Schema Design

> **Timing:** This schema is the target persistence model. It should be implemented in Phase 4, after the mock-compatible backend and provider normalizers have been validated.

Below is the proposed document structure for key collections, mirroring and expanding on the current frontend data structure for maximum backward compatibility.

### 1. `Matches` Collection
```json
{
  "_id": "ObjectId",
  "matchId": "String",          // External API reference
  "status": "String",           // "live" | "upcoming" | "finished"
  "series": "String",           // e.g. "IPL 2025 · Match 42"
  "format": "String",           // "T20" | "ODI" | "TEST"
  "venue": "String",            // e.g. "Wankhede Stadium, Mumbai"
  "startTime": "Date",
  "team1": {
    "name": "String",
    "short": "String",          // e.g. "MI"
    "score": "String",          // e.g. "178/4"
    "overs": "String"           // e.g. "17.3"
  },
  "team2": {
    "name": "String",
    "short": "String",
    "score": "String",
    "overs": "String"
  },
  "highlight": "String",
  "highlightColor": "String",   // "blue" | "green" | "orange" | "red"
  "aiInsight": "Boolean",
  "prediction": {
    "t1pct": "Number",
    "t2pct": "Number",
    "insight": "String"
  },
  "summary": "String",
  "batting": [
    {
      "name": "String",
      "status": "String",       // e.g. "c Dhoni b Jadeja"
      "runs": "Number",
      "balls": "Number",
      "fours": "Number",
      "sixes": "Number",
      "sr": "String",
      "out": "Boolean",
      "isBatting": "Boolean"
    }
  ],
  "bowling": [
    {
      "name": "String",
      "overs": "String",
      "maidens": "Number",
      "runs": "Number",
      "wickets": "Number",
      "eco": "String",
      "isBowling": "Boolean"
    }
  ],
  "commentary": [
    {
      "over": "String",
      "desc": "String",
      "type": "String"          // "dot" | "run" | "four" | "six" | "wicket"
    }
  ]
}
```

---

## ⚡ Live Data Ingestion & In-Game Prediction

To update CricPulse with real scores, we will connect to a reliable cricket feed provider (e.g. **EntitySport**, **CricketData.org**, or **Cricbuzz RapidAPI**).

Before connecting provider data directly to the UI, every external response must pass through a normalizer that returns the internal CricPulse shape. This protects the React components from provider-specific field names, missing values, inconsistent score formats, and changing API contracts.

1.  **Polling Scheduler (Poller)**:
    - Running in the background, a cron job checks if there are any active `live` matches in the database.
    - If a live match is found, it polls the external API every 15–30 seconds.
    - It updates the database scorecard, extras, partnership, and commentary arrays.
2.  **AI Win-Probability engine**:
    - On every incoming ball, our algorithm triggers a calculation:
      $$\text{Win Probability} = f(\text{Runs Required}, \text{Balls Remaining}, \text{Wickets Lost}, \text{Current RR}, \text{Required RR}, \text{Venue historical stats})$$
    - The server saves this prediction and appends a dynamic AI text insight describing the momentum shift.
3.  **Real-Time Broadcast**:
    - The server emits a `matchUpdate` event via Socket.io carrying the updated match document.
    - Connected browsers capture this event and trigger clean animations for the scores and progress bars.

---

## 🛣️ API Endpoints

The backend will expose a clean, secure JSON REST API for initial page load operations:

| Method | Endpoint | Description |
|:---|:---|:---|
| **GET** | `/api/matches` | Retrieve all matches (filterable by `status=live\|upcoming\|finished`) |
| **GET** | `/api/matches/:id` | Get full scorecard, roster, prediction, and commentary for a match |
| **GET** | `/api/teams/:leagueId` | List all teams grouped by league (IPL, ICC, BBL, etc.) |
| **GET** | `/api/teams/:leagueId/:teamId` | Get detailed team profile, records, and roster |
| **GET** | `/api/players/:playerId` | Get full player stats (matches, career runs, wickets, styles) |

### Initial Phase 2 Endpoint Behavior

During the first backend milestone, these endpoints will return mock-compatible data from the existing dataset. That is intentional. The goal is to prove the client/server contract before introducing database persistence or real provider feeds.

### API Response Envelope

All REST endpoints should use a consistent response envelope:

```json
{
  "data": {},
  "source": "mock | provider | database",
  "updatedAt": "ISO-8601 timestamp",
  "error": null
}
```

For failures:

```json
{
  "data": null,
  "source": "backend",
  "updatedAt": "ISO-8601 timestamp",
  "error": {
    "code": "MATCH_NOT_FOUND",
    "message": "Match could not be found"
  }
}
```

---

## 🔄 Client Migration Strategy

To transition our React SPA cleanly without breaking any existing page views, we will execute a staged integration:

1.  **Core API Client (`src/services/api.js`)**:
    - We will build an API gateway client in the frontend using standard `fetch` or `axios`.
    - It will have an option to switch between `mock` and `live` modes (controlled via `.env` file) to facilitate risk-free testing.
2.  **Global Socket Context (`src/context/SocketContext.jsx`)**:
    - Connect to the backend WebSocket server on app initialization.
    - Register listeners for live matches. When a live score comes in, it updates the global state, forcing instant UI updates on all open cards and scorecards.
3.  **Refactoring Components**:
    - Swap direct static file imports (e.g., `import { MATCHES } from '../data/mockMatches'`) with custom React hooks (`useMatches()`, `useMatchDetail(id)`).
    - Provide gorgeous skeleton load screens and error boundary overlays.

### Fallback Behavior

The frontend should preserve the current polished experience if the backend is unavailable:

- Use backend data when available.
- Fall back to local mock data in development.
- Show a small, non-intrusive sample-data indicator when mock fallback is active.
- Never render a blank match list due to a temporary backend/API failure.

---

## ❓ Open Questions for User Review

Please review the following essential architectural preferences:

> [!IMPORTANT]
> 1. **Cricket API Provider**: Which API provider do you prefer to utilize? We highly recommend **EntitySport** (very generous free tier, outstanding detailed scorecards, reliable WebSockets) or **CricketData.org**.
> 2. **Hosting Environment**: Do you want to run the server and client as a **Monorepo setup** (highly recommended for local development so everything starts with one command), or separate the backend into its own repository?
> 3. **Database Preference**: Do you have any preference for the database host? We suggest **MongoDB Atlas** (perfect free-tier, cloud-native cluster, sets up in 2 minutes).

### Recommended Defaults

Unless the user chooses otherwise, proceed with:

1.  **Monorepo setup** inside this repository.
2.  **Express backend** in `server/`.
3.  **Mock-compatible API first**, then real provider adapter.
4.  **MongoDB Atlas** when persistence begins.
5.  **EntitySport** as the preferred provider if credentials are available; otherwise start with CricketData.org or provider-agnostic mock simulator.
6.  **CricAI bot last**, after live match data and prediction context are stable.

---

## 🛡️ Verification & Testing Plan

### Step-by-Step Validation:
0.  **Frontend Polish Verification**:
    - Confirm route navigation starts at the top of each page.
    - Confirm scorecard stats do not visually merge on desktop or mobile.
1.  **Local API Test Suite**:
    - We will write a lightweight mock script in `server/scripts/simulateLiveMatch.js` that simulates a live IPL match, slowly appending balls, runs, and wickets to ensure our WebSockets and AI prediction math run accurately before spending API limits.
2.  **E2E Connection Verification**:
    - Verify that matches are loaded from the database on page load.
    - Open two browser tabs side-by-side: run the simulator on the backend and verify that the scores, win-probability progress bars, and commentary items animate **instantly** without manually refreshing the browser.
