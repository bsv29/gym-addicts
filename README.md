# GymAddicts

Gym, trainer and diet platform for the seven VIT-AP men's hostels (MH-1 to MH-7).
Built with **React 18 + Vite + React Router**. No UI library: every component and animation is hand-written CSS.

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in dist/
npm run preview    # serve the production build
```

Node 18 or newer.

## Demo logins

| Role | Username | Password |
|---|---|---|
| Platform owner | `owner` | `owner123` |
| Trainer (Jammi Bharath Chandra, MH-2) | `trainer` | `trainer123` |
| Client | `client` | `client123` |

Clients created in the app log in with the username and password set in the New client wizard.
Trainers get a login when the owner sets a username and password for them in the Gym editor.

> Demo-level auth: passwords are SHA-256 hashed but checked in the browser and stored in localStorage.
> Before a real launch, move auth and data to a backend (see "Connecting a backend").

## Flow

Cover page → Login → role dashboard. The session is kept in memory, so every visit starts at the cover page.

| Role | Pages |
|---|---|
| Owner | Overview, Hostel blocks, Clients, Client details, Trainers, New client, Gym editor, Hostel pages |
| Trainer | Overview, My clients, New client (locked to own block and self), My block, My profile |
| Client | Today, Workout plan, Diet plan, Food progress, My trainer, My hostel gym |

## Folder structure

```
src/
├── main.jsx                  # entry: providers + router
├── app/
│   ├── App.jsx               # all routes + role guards
│   └── navigation.js         # sidebar items per role, page titles
├── context/                  # global state
│   ├── DataContext.jsx       # hostels, clients, progress, applications (+ save actions)
│   ├── AuthContext.jsx       # login/logout, session, current user, scoped clients
│   ├── ThemeContext.jsx      # dark mode
│   └── ToastContext.jsx      # toast messages
├── services/storage.js       # persistence (localStorage) — swap for API calls
├── data/
│   ├── constants.js          # hostel colours, goals, meals, days, demo accounts
│   └── sampleHostels.js      # sample gym data until the owner saves real details
├── utils/                    # pure helpers: dates, BMI, plan generators, hashing, images
├── hooks/                    # useReveal, useStreak, useNotifications
├── components/
│   ├── brand/                # Logo (mark + wordmark), Splash
│   ├── layout/               # Navbar, Footer, PublicLayout, AppLayout, Sidebar, Topbar
│   ├── home/                 # cover page sections: Hero, Ticker, About, GymsGrid, TrainersShowcase, JoinForm, QuoteCta
│   ├── charts/               # Donut, Ring, Sparkline, VBars (SVG, no chart library)
│   └── common/               # Icon, Avatar, Pill, Empty, CountUp, HostelDetail, AppBits (cards, tables)
├── features/create-client/   # 6-step New client wizard + live MemberCard
├── pages/
│   ├── public/               # HomePage, LoginPage, HostelsPage
│   ├── shared/               # Overview, Clients, ClientDetail (owner + trainer)
│   ├── owner/                # Blocks, Trainers, GymEditor
│   ├── trainer/              # MyBlock (also used by clients), TrainerProfile
│   └── client/               # ClientToday, Workout, Diet, Progress, MyTrainer
└── styles/                   # base, brand, navbar, home, login, hostels, app-shell, app-pages, overrides
```

## Connecting a backend

All reads and writes go through `src/context/DataContext.jsx`, which uses `src/services/storage.js`.
To use a real API (for example FastAPI + PostgreSQL), replace the `storage.get/set` calls with `fetch` calls,
and move the password check in `AuthContext.jsx` to a `/login` endpoint that returns a token.
