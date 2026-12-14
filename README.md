# Travel Explorer

A React web application for browsing and managing travel destinations. The frontend is built with React and Vite, and a lightweight REST API runs on JSON Server.

**Live Demo:** [travel-explorer1-app.netlify.app](https://travel-explorer1-app.netlify.app/)

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Redux](https://img.shields.io/badge/Redux_Toolkit-764ABC?style=for-the-badge&logo=redux&logoColor=white)
![React Router](https://img.shields.io/badge/React_Router-CA4245?style=for-the-badge&logo=react-router&logoColor=white)
![Axios](https://img.shields.io/badge/Axios-5A29E4?style=for-the-badge&logo=axios&logoColor=white)
![Netlify](https://img.shields.io/badge/Netlify-00C7B7?style=for-the-badge&logo=netlify&logoColor=white)
![Render](https://img.shields.io/badge/Render-46E3B7?style=for-the-badge&logo=render&logoColor=black)

---

## Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Deployment](#deployment)
- [Known Limitations](#known-limitations)
- [Credits](#credits)
- [Author](#author)

---

## Overview

Travel Explorer lets users browse destinations, view their details, and save favorites. It has two parts:

- **Frontend:** a single-page application built with React, Vite, Redux Toolkit and React Router.
- **Backend:** a JSON Server REST API that stores destinations and users.

---

## Features

- Browse destinations and view their details
- Search by name, filter by category and budget, and sort by rating
- Add, edit and delete destinations
- Save favorites, kept in the browser with Redux Toolkit and localStorage
- Basic login and logout for practice purposes
- Login required to edit a destination

---

## Tech Stack

| Layer    | Technology                           |
| -------- | ------------------------------------ |
| Frontend | React, Vite                          |
| State    | Redux Toolkit                        |
| Routing  | React Router                         |
| HTTP     | Axios                                |
| Backend  | JSON Server (Node.js)                |
| Hosting  | Netlify (frontend), Render (backend) |

---

## Project Structure

```
Travel-Explorer/
├── travel-explorer-backend/     # JSON Server REST API
│   ├── db.json
│   └── package.json
└── travel-explorer-frontend/    # React + Vite client
    ├── public/
    │   └── _redirects           # Netlify routing rule
    ├── src/
    │   ├── app/                 # Redux store
    │   ├── Components/
    │   ├── features/            # Redux slices
    │   ├── pages/
    │   ├── routes/
    │   └── services/            # Axios instance
    └── package.json
```

---

## Getting Started

You need Node.js 20.19+ or 22.12+, npm and Git.

```bash
git clone https://github.com/Manoj9487/Travel-Explorer.git
cd Travel-Explorer
```

**Backend**

```bash
cd travel-explorer-backend
npm install
npx json-server --watch db.json --port 3000
```

**Frontend** (in a new terminal, from the project root)

```bash
cd travel-explorer-frontend
npm install
npm run dev
```

The API address is set in `src/services/api.js`. Change it to `http://localhost:3000` to use your local backend.

---

## Deployment

| Setting           | Render (backend)          | Netlify (frontend)              |
| ----------------- | ------------------------- | ------------------------------- |
| Root/Base folder  | `travel-explorer-backend` | `travel-explorer-frontend`      |
| Build command     | `npm install`             | `npm run build`                 |
| Start/Publish     | `npm start`               | `travel-explorer-frontend/dist` |

---

## Known Limitations

- Authentication is for learning only: passwords are stored as plain text and the API is public. Do not use real credentials.
- The Register page is currently behind the protected route, so logged-out visitors are sent to Login.
- Free Render services sleep when idle, so the first request can be slow.
- Changes to data may be lost when the backend restarts or redeploys.

---

## Credits

Based on the [frontend](https://github.com/yogeeswarmukala/travel-explorer-frontend) and [backend](https://github.com/yogeeswarmukala/travel-explorer-backend) by [@yogeeswarmukala](https://github.com/yogeeswarmukala), recreated for React practice.

---

## Author

**Manoj**

- GitHub: [@Manoj9487](https://github.com/Manoj9487)
