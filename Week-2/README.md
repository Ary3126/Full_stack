# Week 2: React.js & Modern Frontend Development

**Focus:** Component-based UI architecture, JSX, Props, State (`useState`), Side Effects (`useEffect`), and API integration in React.

---

## What Was Learned (from `Fullstack(frontend).txt` & Projects)

- **React Setup (`day-6/namo-world`, `hello-world`):** Creating React apps using `npx create-react-app project-name` and understanding the project structure (`src/`, `public/`, `package.json`).
- **Components & JSX (`new-world-app`):** Everything in React is a component; writing UI in JSX (JavaScript XML) and following the PascalCase naming rule for React components so they render properly.
- **Import/Export & Props (`new-world-app`):** Organizing components into separate files, exporting/importing them cleanly, and passing data from parent to child via `props`.
- **Hooks — `useState` & `useEffect` (`use-effect`):**
  - `useState`: Re-rendering a component automatically when its state changes, while keeping each component instance's state isolated.
  - `useEffect`: Handling side effects such as timers, logging, and lifecycle-based function calls (`Mycomp.jsx`, `Timer.jsx`).
- **Interactive React Apps & API Fetching (`tic-tac-toe-react`, `react-api-client`):** Building a React Tic-Tac-Toe game with reusable board/square components and fetching data from a backend API in React.

---

## Folder Structure

| Folder | Description |
| :--- | :--- |
| `day-6/namo-world/` | First React application setup |
| `hello-world/` | Initial React environment practice |
| `new-world-app/` | React components, JSX, props, and production build |
| `use-effect/` | `useState` and `useEffect` hook practice (`Timer.jsx`, `Mycomp.jsx`) |
| `tic-tac-toe-react/` | Tic-Tac-Toe game built with React components & state |
| `react-api-client/` | React frontend consuming a backend API |
| `extra-task-react-practice/` | *(Added Task)* Combined `props` + `useState` + `useEffect` practice component |

---

## Extra Task

Review and integrate `extra-task-react-practice/Week2PracticeTask.jsx` into any React app to practice:
- Passing `topic` as a prop
- Tracking study minutes with `useState`
- Auto-incrementing a study timer with `useEffect` and cleanup (`clearInterval`)
