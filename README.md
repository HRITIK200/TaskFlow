# TaskFlow – Task Management Dashboard

A responsive task management application built with React. TaskFlow helps users organize, track, filter, and manage their daily tasks through a clean dashboard interface.

## Features

- **Dashboard:** View task statistics and recent activity.
- **Task Management:** Create, edit, delete, and update task statuses.
- **Search:** Search tasks by title and description.
- **Filtering:** Filter tasks by status.
- **Sorting:** Sort tasks by creation date and title.
- **Pagination:** Navigate through task lists.
- **Authentication Demo:** Login and registration interface with protected frontend routes.
- **Form Validation:** Form validation using React Hook Form and Zod.
- **Responsive Design:** Layout designed for desktop, tablet, and mobile.
- **Notifications:** Success and error feedback using Sonner.
- **Data Fetching:** Server-state handling using TanStack Query.

## Technology Stack

| Technology | Purpose |
|---|---|
| React | UI development |
| Vite | Development and build tooling |
| JavaScript | Application logic |
| Tailwind CSS | Styling and responsive layouts |
| React Router | Client-side routing |
| Redux Toolkit | State management practice |
| TanStack Query | Data fetching and caching |
| React Hook Form | Form handling |
| Zod | Form validation |
| Lucide React | Icons |
| Sonner | Toast notifications |
| Vitest | Testing |
| React Testing Library | Component testing |

## Project Structure

```text
src/
├── app/
│   ├── store.js
│   └── queryClient.js
├── components/
├── context/
├── features/
├── hooks/
├── layouts/
├── pages/
├── services/
├── test/
├── utils/
├── App.jsx
├── main.jsx
└── index.css
```

## Getting Started

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Navigate to the project

```bash
cd taskflow
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

Open the local URL displayed in your terminal.

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Starts the development server |
| `npm run build` | Creates a production build |
| `npm run preview` | Previews the production build |
| `npm run test` | Runs tests in watch mode |
| `npm run test:run` | Runs tests once |

## Application Architecture

TaskFlow uses a modular frontend architecture:

- **Pages:** Application-level screens.
- **Components:** Reusable UI elements.
- **Hooks:** Reusable React logic.
- **Services:** API-related operations.
- **Context:** Authentication demo state.
- **App:** Routing and application composition.

TanStack Query manages task data fetching and caching. Local React state handles page-specific UI interactions.

## Current Limitations

- Authentication is a frontend demonstration, not production authentication.
- Tasks are stored in a mock in-memory service and reset after a full page refresh.
- No persistent database or production backend is connected yet.
- The application is currently a frontend project.

## Future Improvements

- Integrate a Node.js and Express backend.
- Add MongoDB persistence.
- Implement secure server-side authentication.
- Add user-specific task management.
- Add more comprehensive component and integration tests.
- Improve deployment and production monitoring.

## Author

Developed as a frontend portfolio project to demonstrate React development, component architecture, state management, API integration patterns, responsive design, and testing.
