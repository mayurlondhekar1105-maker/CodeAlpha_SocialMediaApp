# 🌟 LinkNest: Mini Social Media Platform

LinkNest is a lightweight, full-stack social media web application. It features a modern, responsive single-page web interface paired with two alternative backend implementations: one built using **Express.js** (optimized for development speed and middleware utilities) and another built using **Pure Node.js** standard library modules (zero external dependencies).

---

## 📂 Workspace Architecture

The workspace is organized into two primary implementations of the same platform:

```text
ma/
├── work/
│   └── social-media-platform/          # Express.js implementation (with --watch hot-reload)
│       ├── data/db.json                # Local JSON database
│       ├── public/                     # Frontend static files (HTML, CSS, JS)
│       ├── package.json                # Dependencies (Express.js)
│       └── server.js                   # Server logic using Express.js
│
├── outputs/
│   └── social-media-platform/          # Zero-dependency Pure Node.js implementation
│       ├── data/db.json                # Local JSON database
│       ├── public/                     # Frontend static files (HTML, CSS, JS)
│       ├── package.json                # No runtime dependencies
│       └── server.js                   # Server logic using native 'http' module
│
└── README.md                           # Main workspace documentation (This file)
```

---

## ✨ Features

- **Dynamic Profiles**:
  - Auto-generated initials avatars (e.g., "Aarya Sen" ➔ `AS`).
  - Personal bio card, plus live-updated counts for posts, followers, and following.
  - Follow/unfollow other users instantly (with self-following validation).
- **Interactive Feed**:
  - Publish posts under the currently selected active profile.
  - Interactive Like/Unlike toggles displaying live count updates.
- **Threaded Comments**:
  - Comment on any post as the active user.
  - Comments display commenter's name and are nested under the target post.
- **Flat-File JSON Database**:
  - Dynamic persistence inside `data/db.json` with synchronous-equivalent atomic file read/writes.

---

## 🛠️ Technology Stack

### Frontend
- **HTML5**: Semantic tags (`<article>`, `<aside>`, `<template>`) for high accessibility.
- **CSS3**: Custom CSS variables, flexible layouts (Flexbox & Grid), smooth hover transition animations, and modern container panels.
- **JavaScript (ES6+)**: Event-driven client state updates, Fetch API integration, HTML escaping, and dynamic DOM manipulation.

### Backend Variations
| Feature / Characteristic | `work/` (Express.js Variation) | `outputs/` (Pure Node.js Variation) |
| :--- | :--- | :--- |
| **Framework** | Express.js (`^4.19.2`) | None (Native Node.js `http` module) |
| **Dependencies** | 1 (Express) | **0** (Zero runtime dependencies) |
| **Development Utility** | Supports Node `--watch` for hot reload | Standard Node execution |
| **Routing & Parsing** | Built-in Express routers & JSON middleware | Custom RegExp routing & Buffer stream readers |

---

## 🗄️ Database Schema (`data/db.json`)

The database is structured as a single JSON object containing four relational collections:

```json
{
  "users": [
    {
      "id": 1,
      "name": "Aarya Sen",
      "username": "aarya",
      "bio": "Frontend learner, coffee fan, and UI experimenter.",
      "avatar": "AS"
    }
  ],
  "posts": [
    {
      "id": 1,
      "userId": 1,
      "content": "Started building a mini social media app today.",
      "createdAt": "2026-06-28T07:15:00.000Z",
      "likes": [2, 3]
    }
  ],
  "comments": [
    {
      "id": 1,
      "postId": 1,
      "userId": 3,
      "text": "Nice! Add follow suggestions next.",
      "createdAt": "2026-06-28T07:25:00.000Z"
    }
  ],
  "follows": [
    {
      "followerId": 1,
      "followingId": 2
    }
  ]
}
```

---

## 🌐 REST API Endpoints

Both backend variations expose the exact same REST API:

| Method | Endpoint | Description | Request Body Example | Status / Response |
| :--- | :--- | :--- | :--- | :--- |
| **GET** | `/api/users` | List all profiles with posts & follower counts. | *None* | `200 OK` (JSON Array) |
| **GET** | `/api/follows` | Retrieve the active follower social graph. | *None* | `200 OK` (JSON Array) |
| **GET** | `/api/users/:id` | Get detailed profile info and its post history. | *None* | `200 OK` (JSON) / `404 Not Found` |
| **POST** | `/api/users` | Register a new user profile. | `{"name": "...", "username": "...", "bio": "..."}` | `201 Created` / `409 Username Taken` |
| **GET** | `/api/posts` | Fetch all posts, sorted chronologically. | *None* | `200 OK` (JSON Array) |
| **POST** | `/api/posts` | Publish a new post. | `{"userId": 1, "content": "..."}` | `201 Created` / `400 Bad Request` |
| **POST** | `/api/posts/:id/comments` | Add a comment to a post. | `{"userId": 1, "text": "..."}` | `201 Created` / `404 Post Not Found` |
| **POST** | `/api/posts/:id/like` | Toggle like/unlike status for a post. | `{"userId": 1}` | `200 OK` (Updated Post Object) |
| **POST** | `/api/users/:id/follow` | Toggle follow/unfollow for a user profile. | `{"followerId": 1}` | `200 OK` (Updated Target Profile) |

---

## 🚀 Running the Project

Ensure you have [Node.js](https://nodejs.org/) installed (version 18+ recommended).

### Choice A: Express.js Server (`work/social-media-platform/`)
Best for active editing, development, and standard framework usage.

1. Navigate to the directory:
   ```bash
   cd work/social-media-platform
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run in development hot-reload mode:
   ```bash
   npm run dev
   ```
   *(Or run production-like mode with `npm start`)*
4. Open your browser to [http://localhost:3000](http://localhost:3000)

---

### Choice B: Zero-Dependency Server (`outputs/social-media-platform/`)
Best for testing a lightweight setup running on native Node.js core modules.

1. Navigate to the directory:
   ```bash
   cd outputs/social-media-platform
   ```
2. Run the application (no installation required):
   ```bash
   npm start
   ```
3. Open your browser to [http://localhost:3000](http://localhost:3000)
