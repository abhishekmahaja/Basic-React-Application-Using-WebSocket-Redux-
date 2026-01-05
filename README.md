# Basic React Application Using WebSocket & Redux

A real-time analytics dashboard built using **React**, **Redux Toolkit**, and **WebSockets**.  
This project demonstrates how live data streams from a server can be consumed via WebSockets and reflected instantly in the UI using centralized Redux state management.

---

## 🚀 Project Overview

The application showcases a scalable frontend architecture where:

- WebSocket connections are used for real-time updates
- Redux Toolkit manages global application state
- Multiple chart components visualize live analytical data
- UI automatically updates when new data arrives from the server

This structure closely resembles real-world analytics and monitoring dashboards.

---

## 🧠 High-Level Architecture

    WebSocket Server
          ↓
    WebSocket Service (services/salesSocket.jsx)
          ↓
    Redux Slices (store/*Slice files)
          ↓
    Redux Store
          ↓
    React Chart Components
          ↓
    Live UI Updates

---

## 📂 Project Structure

    src/

├── components/
│ ├── AnalyticsChart.jsx
│ ├── BoostLineChart.jsx
│ ├── FloodEventsChart.jsx
│ └── SalesChart.jsx
│
├── services/
│ └── salesSocket.jsx # WebSocket connection & listeners
│
├── store/
│ ├── index.jsx # Redux store configuration
│ ├── salesSlice.jsx # Sales data state management
│ ├── floodSlice.jsx # Flood analytics state
│ ├── floodEventsSlice.jsx # Flood event-based state
│ └── serverMetricsSlice.js # Server metrics state
│
├── App.jsx
├── main.jsx
└── index.css

---

## 🔌 WebSocket Integration

- A persistent WebSocket connection is established inside `services/salesSocket.jsx`
- The socket listens for real-time events from the backend
- On receiving new data, Redux actions are dispatched
- Redux store updates automatically trigger UI re-renders

This approach avoids:

- Polling
- Redundant API calls
- Manual refresh logic

---

## 🧩 Redux State Management

Redux Toolkit is used as the central state manager.

### Redux Slices:

- **salesSlice** → Manages live sales trends
- **floodSlice** → Manages flood analytics data
- **floodEventsSlice** → Handles flood-related events
- **serverMetricsSlice** → Tracks server performance metrics

Each slice:

- Maintains isolated state
- Contains reducers for updates
- Receives data from WebSocket events

---

## 📊 Chart Components

Each chart component:

- Subscribes to Redux state using `useSelector`
- Automatically updates on state changes
- Contains only UI-related logic

### Examples:

- `SalesChart.jsx` → Live sales visualization
- `FloodEventsChart.jsx` → Flood event monitoring
- `BoostLineChart.jsx` → Performance boost analytics

---

## 🛠 Tech Stack

- React
- Redux Toolkit
- WebSocket
- Vite
- JavaScript
- CSS

---

## ▶️ Running the Project

```bash
npm install
npm run dev

```
