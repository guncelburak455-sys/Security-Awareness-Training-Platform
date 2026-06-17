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
├── public/                 # static assets (favicon)
├── src/
│   ├── main.jsx            # app entry, mounts React + Router
│   ├── App.jsx             # route definitions
│   ├── index.css           # global styles & design tokens
│   ├── components/         # reusable UI components
│   │   ├── Navbar.jsx      # top navigation (responsive)
│   │   └── Placeholder.jsx # stub shown on not-yet-built screens
│   ├── pages/              # one component per route/screen
│   │   ├── Home.jsx        # fully implemented
│   │   ├── Lessons.jsx     # placeholder (built in 4.5)
│   │   ├── Dashboard.jsx   # placeholder (built in 4.5)
│   │   ├── PhishingExamples.jsx  # placeholder (built in 4.5)
│   │   └── NotFound.jsx
│   └── data/               # mock data (to be replaced by a backend later)
│       └── lessons.js
└── design-draft.pdf        # design document (milestone-2)
```

## Screens & routes

> At this scaffold stage only **Home** is fully implemented. The other routes
> render a placeholder so navigation can be demonstrated; they will be built in
> milestone 4.5.

| Route        | Screen            | Status                                    |
| ------------ | ----------------- | ----------------------------------------- |
| `/`          | Home              | ✅ Hero, stats, lesson topics, progress    |
| `/lessons`   | Lessons           | Placeholder (built in 4.5)                |
| `/dashboard` | Dashboard         | Placeholder (built in 4.5)                |
| `/phishing`  | Phishing Examples | Placeholder (built in 4.5)                |

## Project team

| Name                  | Immatriculation | Email                                |
| --------------------- | --------------- | ------------------------------------ |
| Abdullah Aydın Lületci| 6824057         | abdullah.lueleci@study.thws.de       |
| Öykü Akay             | 10004584        | oeykue.akay@study.thws.de            |
| Çağatay Emre Bingöl   | 10013538        | cagatayemre.binguel@study.thws.de    |
| Burak İnce            | 6824027         | burak.ince@study.thws.de             |
| Berkant Demiroğlu     | 6824008         | berkant.demiroglu@study.thws.de      |

## AI acknowledgement

AI tooling (Claude) was used to support the scaffold setup and wording. All
project-specific decisions were made and reviewed by the team, and the code is
understood by the team and explainable in the code interview.
