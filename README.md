# NEXUS – Connect. Learn. Grow.

NEXUS is a college-focused EdTech platform designed to connect students and teachers in one digital learning environment.

The platform aims to simplify academic collaboration, project management, communication, and access to study materials.

## Project Overview

- **Project Name:** NEXUS
- **Category:** EdTech / SaaS
- **Institution:** GLA University
- **Frontend:** React.js + Vite
- **Backend:** Node.js + Express.js
- **Database:** MongoDB Atlas
- **Authentication:** JSON Web Tokens (JWT)
- **Password Security:** bcryptjs

## Key Features

- Student and teacher roles
- Student registration and login
- Secure password hashing
- JWT-based authentication
- Protected student profile API
- Role-based teacher dashboard access
- Study material and academic collaboration (planned)
- Project and task management (planned)
- Student-teacher communication (planned)
- In-app AI help chatbot (planned)
- Automated UI testing using Selenium (planned)

## Technology Stack

| Area | Technology |
|---|---|
| Frontend | React.js, Vite |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas |
| Authentication | JWT |
| Password Hashing | bcryptjs |
| API Testing | Postman |
| Version Control | Git and GitHub |
| UI Testing | Selenium (planned) |

## Project Structure

```text
NEXUS/
├── public/
├── src/
├── server/
│   ├── middleware/
│   ├── models/
│   ├── server.js
│   ├── package.json
│   └── package-lock.json
├── .gitignore
├── index.html
├── package.json
├── package-lock.json
└── README.md
```

## Backend API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | / | Backend welcome message |
| GET | /api/health | Check backend status |
| POST | /api/students | Register a student |
| POST | /api/login | Authenticate a user |
| GET | /api/profile | Access protected profile |
| GET | /api/teacher/dashboard | Teacher-only dashboard |

## Installation and Setup

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd NEXUS
```

### 2. Install frontend dependencies

```bash
npm install
```

### 3. Install backend dependencies

```bash
cd server
npm install
```

### 4. Configure environment variables

Create a `.env` file inside the `server` folder.

Add your own credentials:

```env
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
PORT=5000
```

Never upload your actual `.env` file or secret credentials to GitHub.

### 5. Start the backend

From the `server` folder:

```bash
node server.js
```

### 6. Start the frontend

Open another terminal in the project root:

```bash
npm run dev
```

## Current Development Progress

- React + Vite frontend initialized.
- Express backend configured.
- MongoDB Atlas connection established.
- Student database model created.
- Student registration API implemented.
- Password hashing implemented using bcryptjs.
- JWT login authentication implemented.
- Protected profile API implemented.
- Role-based teacher dashboard API implemented.
- Frontend-backend integration is the next development stage.

## Project Vision

NEXUS aims to begin at GLA University and gradually expand into a broader academic collaboration platform for colleges and universities.

**NEXUS – Connect. Learn. Grow.**
