# Week 3: Node.js, Express.js & REST APIs (Backend Foundations)

**Focus:** Server-side JavaScript with Node.js, modules, file system, async architecture, HTTP servers, Express.js routing, and MongoDB basics.

---

## What Was Learned (from `Fullstack(backend).txt` & Projects)

- **NPM & Modules (`node/myfirst.js`):** Initializing backend projects with `npm init`, creating separate utility files, exporting functions, and importing them in the main JS file.
- **File System (`fs` Module) (`node/file.js`):** Reading, writing, and appending files programmatically—especially useful for server request logs.
- **Node.js Architecture:** Understanding **Blocking (Sync)** vs **Non-Blocking (Async)** execution for handling concurrent server requests efficiently without stalling the event loop.
- **HTTP Methods & Logging Server (`node/server/index.js`):** Creating an HTTP server that handles requests and logs incoming traffic using the `fs` module.
- **Express.js & RESTful CRUD (`project-01`, `react-server`):** Building REST APIs with Express routes (`routes/user.js`), Mongoose models (`models/user.js`), MongoDB connections (`connection.js`), and testing with `MOCK_DATA.json`.
- **API Integration (`discord bot`):** Building a Node.js Discord bot (`command.js`, `index.js`) to interact with external APIs and slash commands.

---

## Folder Structure

| Folder | Description |
| :--- | :--- |
| `node/` | Node.js basics (`fs` module, exports, and HTTP logging server) |
| `project-01/` | Express.js + MongoDB REST API with User model, routes, and mock data |
| `react-server/` | Lightweight backend server for the React API client |
| `discord bot/` | Node.js Discord bot with custom commands |
| `extra-task-express-middleware/` | *(Added Task)* Express middleware practice (request logger, validation, error handler) |

---

## Extra Task

See `extra-task-express-middleware/server-task.js` for a self-contained Express-style middleware & routing exercise covering:
- Custom request logging middleware (method, URL, timestamp)
- Input validation middleware for `POST` requests
- Centralized error-handling middleware
