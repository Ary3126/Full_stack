# Week 4: Authentication, MVC Architecture, File Uploads & Real-Time Apps

**Focus:** Full-stack MVC patterns, user authentication & middleware, file uploads, server-side rendering (EJS), and real-time WebSockets.

---

## What Was Learned

- **MVC Architecture & Authentication (`short-url`):**
  - Separating concerns into `models/`, `views/`, `controllers/`, `routes/`, and `middlewares/`.
  - Protecting routes with authentication middleware (`middlewares/auth.js`) and handling user login/signup.
- **File Uploads (`img-uploader`):**
  - Handling multipart form data and image uploads on the backend and serving uploaded static files.
- **Full-Stack Blogging Platform (`ary-blog`):**
  - Managing multiple MongoDB models (`User`, `Blog`, `Comment`), user authentication, blog creation with cover image uploads, and comment threads.
- **Real-Time Communication (`chat-app`):**
  - Implementing live, bidirectional messaging between clients and the server using WebSockets / Socket.io.

---

## Folder Structure

| Folder | Description |
| :--- | :--- |
| `short-url/` | URL Shortener with MVC architecture, MongoDB, EJS views, and auth middleware |
| `img-uploader/` | Express image upload service with static frontend |
| `ary-blog/` | Full-stack Blog platform (users, blogs, comments, uploads, auth) |
| `chat-app/` | Real-time chat application |
| `extra-task-auth-security/` | *(Added Task)* Reusable auth guard & simple in-memory rate limiter middleware |

---

## Extra Task

Review `extra-task-auth-security/securityMiddleware.js` for a practice implementation of:
- Bearer token / header validation middleware (`requireAuthHeader`)
- Basic per-IP request rate limiter middleware (`createRateLimiter`)
