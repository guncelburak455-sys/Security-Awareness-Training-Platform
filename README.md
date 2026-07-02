# SecureLearn — Security Awareness Training Platform

> *think before you click*

An interactive frontend for learning cybersecurity awareness: lessons, quizzes,
a progress dashboard, and realistic phishing examples. Built with **React** and
**Vite** for the *Frontend Systems* portfolio project (THWS, SS 2026).

## Tech stack

- [React 18](https://react.dev/)
- [Vite 5](https://vitejs.dev/) — dev server & build tool
- [React Router 6](https://reactrouter.com/) — client-side routing
- Plain CSS with design tokens (no UI framework)

## Requirements

- [Node.js](https://nodejs.org/) 18 or newer (includes `npm`)

## Setup & run

```bash
# 1. Install dependencies
npm install

# 2. Start the development server
npm run dev
```

Then open the URL shown in the terminal (default: <http://localhost:5173>).

Other scripts:

```bash
npm run build     # production build into dist/
npm run preview   # preview the production build locally
```

## Project structure

```
.
├── index.html              # HTML entry point
├── public/
│   └── api/                # mocked JSON "API" fetched at runtime
│       ├── lessons.json
│       ├── lesson-content.json
│       └── phishing-emails.json
├── src/
│   ├── main.jsx            # app entry, mounts React + Router
│   ├── App.jsx             # route definitions
│   ├── index.css           # global styles & design tokens
│   ├── hooks/
│   │   └── useFetch.js     # custom hook: async data loading with cache
│   ├── components/         # reusable UI components
│   │   ├── Navbar.jsx      # top navigation (responsive)
│   │   ├── LessonCard.jsx  # lesson card with status
│   │   └── DataStatus.jsx  # loading spinner / error message
│   ├── pages/              # one component per route/screen
│   │   ├── Home.jsx
│   │   ├── Lessons.jsx
│   │   ├── LessonDetail.jsx  # teaching pages + quiz + results
│   │   ├── Dashboard.jsx
│   │   ├── PhishingExamples.jsx
│   │   └── NotFound.jsx
│   └── data/
│       └── progress.js     # progress persistence (localStorage)
└── design-draft.pdf        # design document (milestone-2)
```

## Screens & routes

All data is loaded asynchronously (`fetch` + custom `useFetch` hook) from the
mocked JSON API under `public/api/`, with loading and error states. Quiz
results and time spent are persisted in `localStorage`.

| Route                | Screen            | Description                                   |
| -------------------- | ----------------- | --------------------------------------------- |
| `/`                  | Home              | Hero, live stats, lesson topics, progress bar |
| `/lessons`           | Lessons           | Lesson cards with completion/availability     |
| `/lessons/:lessonId` | Lesson Detail     | 5 teaching pages → quiz → results with review |
| `/dashboard`         | Dashboard         | Metrics, weekly chart, achievements           |
| `/phishing`          | Phishing Examples | Master–detail emails with red-flag toggle     |

## Project team

| Name                  | Immatriculation | Email                                |
| --------------------- | --------------- | ------------------------------------ |
| Abdullah Aydın Lületci| 6824057         | abdullah.lueleci@study.thws.de       |
| Öykü Akay             | 10004584        | oeykue.akay@study.thws.de            |
| Çağatay Emre Bingöl   | 10013538        | cagatayemre.binguel@study.thws.de    |
| Burak İnce            | 6824027         | burak.ince@study.thws.de             |
| Berkant Demiroğlu     | 6824008         | berkant.demiroglu@study.thws.de      |
