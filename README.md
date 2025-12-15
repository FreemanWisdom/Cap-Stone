 # Taskify — To‑Do with Motivation & Calendar

A lightweight React + Vite to‑do app with a built‑in mini calendar, daily motivation, categories, and a pleasant theme-ready UI. Built for a school project — responsive with a mobile hamburger menu, per-day tasks and time selection.

**Features**
- Add tasks assigned to specific dates and optional times.
- Per-day task lists via the calendar.
- Categories management and a dedicated Categories page.
- Daily motivational quote (shuffle/new quote).
- Theme toggle (light/dark) with preference saved.
- Simple local-only auth (signup/login) stored in `localStorage` for demo.

**LocalStorage keys**
- `todoTasks_v1` — tasks grouped by date (YYYY-MM-DD).
- `taskCategories_v1` — array of category names.
- `users_v1` — stored users by email (signup/login flow).
- `user_v1` — current logged-in user (Auth context).
- `theme` — saved theme (`light` or `dark`).

Quick start

1. Install dependencies

```bash
npm install
```

2. Start dev server

```bash
npm run dev
```

3. Open the app in your browser (usually http://localhost:5173)

Usage notes

- Create an account via the Signup page to access the protected Dashboard and Categories pages.
- The first time you open the Categories page the app will seed 5 default categories and 5 sample tasks (with times) for demonstration.
- When adding a task you can choose a time. Times are saved on the task and displayed in the task list.
- Use the calendar to pick the date you want to add tasks for.
- Categories can be created and deleted from the Categories page and assigned when creating or editing tasks.

Project structure (important files)

- `src/pages/Dashboard.jsx` — main dashboard, calendar, add tasks, per-day list.
- `src/pages/Categories.jsx` — manage categories and view tasks by category.
- `src/pages/Login.jsx`, `src/pages/Signup.jsx`, `src/pages/Profile.jsx` — auth and profile UI.
- `src/components/Navbar.jsx`, `src/components/ThemeToggle.jsx` — header + theme control.
- `src/utils/MotivationData.js` — motivational quote data.
- `src/App.css` — app styling and responsive rules.

Build & preview

```bash
npm run build
npm run preview
```

Troubleshooting

- If `/dashboard` redirects to login even after signing up, make sure you used the Signup form (it stores users under `users_v1` and sets `user_v1`).
- If the UI looks off on small screens, try resizing the browser or test on a mobile device — the navbar switches to a hamburger menu under 768px.
- If the dev server fails to start, ensure Node and npm are installed and run `npm install` again.

Next improvements you might want

- Add drag-and-drop ordering for tasks.
- Add reminders/notifications using the selected task time.
- Persist tasks to a backend so data syncs across devices.
- Add better accessibility and keyboard navigation.

If you want, I can:
- Run the dev server here and verify the UI, or
- Implement inline edit/assign controls for tasks, or
- Improve the styling/animations further.

Tell me which you'd like next and I'll continue.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
