# 📋 Task Manager — Full-Stack Portfolio Project

A clean, modern, and fully functional **Full-Stack Task Manager** application built to demonstrate solid software architecture, clean code principles, and professional-grade UI/UX.

## ✨ Features

- **Full CRUD** — Create, Read, Update, Delete tasks
- **Status Toggle** — One-click mark as completed / pending
- **Dynamic Filtering** — Filter by All / Pending / Completed with live count badges
- **Priority System** — Low / Medium / High with color-coded indicators
- **Due Date Tracking** — Due date picker with overdue visual alerts
- **Inline Editing** — Edit any task details seamlessly
- **Layered Architecture** — Routes → Services → Repositories → DB (Repository Pattern)
- **Local Persistence** — SQLite database, zero external dependencies
- **Premium UI** — Glassmorphism, gradient backgrounds, smooth animations, responsive design

## 💻 Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 19, Vite, Tailwind CSS v4, Axios |
| Backend | Node.js, Express.js |
| Database | SQLite (via better-sqlite3) |

## 📁 Architecture

```
task-manager/
├── backend/
│   └── src/
│       ├── config/         # Database connection & schema
│       ├── repositories/   # Direct SQL queries (Data Access Layer)
│       ├── services/       # Business logic & validation
│       ├── routes/         # Express route handlers
│       └── server.js       # Entry point
└── frontend/
    └── src/
        ├── api/            # HTTP client layer (Axios)
        ├── components/     # Separated React components
        │   ├── TaskForm    # Create / Edit form
        │   ├── TaskItem    # Single task card
        │   ├── TaskList    # Task list renderer
        │   └── FilterBar   # Status filter buttons
        └── App.jsx         # Root state orchestrator
```

> **Design Principle:** The Controller layer never touches SQL. Data access is isolated in the Repository, making a future migration to PostgreSQL or MongoDB a single-file change.

## 🛠️ Installation & Running Locally

**Prerequisites:** Node.js 18+

```bash
# Clone the repository
git clone https://github.com/YourUsername/task-manager.git
cd task-manager

# Start the Backend
cd backend
npm install
npm start
# → Server runs on http://localhost:5001

# Start the Frontend (new terminal)
cd frontend
npm install
npm run dev
# → Vite runs on http://localhost:5173
```

## 🧠 What I Learned

- **Separation of Concerns** — Implemented a clean layered architecture (Routes → Services → Repositories) where each layer has a single responsibility. The Repository Pattern isolates all database queries, enabling seamless future migration to any RDBMS.
- **Component Architecture** — Designed the React frontend with clear Smart/Dumb component separation, keeping state management in the root `App` component while delegating presentation to focused child components.
- **Synchronous SQLite in Node.js** — Leveraged `better-sqlite3` for synchronous, high-performance local data persistence while maintaining the same architectural patterns used with full production databases.

## 🚧 Technical Challenges Solved

- **Database Abstraction** — Designed the data layer so that switching from SQLite to PostgreSQL requires changing only one file (`taskRepository.js`), with zero changes to business logic or API routes.
- **Partial Update Merging** — Implemented smart update merging in the Service layer, allowing partial updates (e.g., changing only the status) without overwriting existing fields.
- **Optimistic UI vs Server Sync** — Balanced responsive UI updates with server-side source of truth by updating local state after confirmed API responses.

## 🚀 Future Upgrades

- [ ] Authentication (JWT) & user-scoped tasks
- [ ] Full-text search & sorting
- [ ] Dark mode toggle
- [ ] Toast notifications
- [ ] Docker & Docker Compose
- [ ] Automated tests (Jest / Supertest)
- [ ] Migration to PostgreSQL
