![React](https://img.shields.io/badge/React-19-61DAFB?logo=react)
![Node.js](https://img.shields.io/badge/Node.js-Express-339933?logo=node.js)
![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-47A248?logo=mongodb)
![JWT](https://img.shields.io/badge/Auth-JWT-orange)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-06B6D4?logo=tailwindcss)
![Render](https://img.shields.io/badge/Backend-Render-46E3B7)
![Vercel](https://img.shields.io/badge/Frontend-Vercel-black?logo=vercel)


# 📝 ThinkBoard

A production-ready full-stack MERN Notes Application that enables users to securely create, organize, update, and manage personal notes. The application features JWT-based authentication, HTTP-only cookie sessions, RESTful APIs, and Redis-powered rate limiting for enhanced security.

Built with React, Node.js, Express.js, MongoDB Atlas, Tailwind CSS, and Upstash Redis.
---

## 🚀 Live Demo


🌐 Frontend: https://notes-management-app-sdfw.vercel.app

🔗 Backend API: https://thinkboard-backend-jiup.onrender.com

---

## 📸 Preview
## 📸 Screenshots

### Login Page

![Login Page](./screenShots/login.png)

---

### Signup Page

![Signup Page](./screenShots/signup.png)

---

### Dashboard

![Dashboard](./screenShots/dashboard.png)

---


# ✨ Features

### 🔐 Authentication

- User Signup
- User Login
- Secure Logout
- JWT Authentication
- HTTP Only Cookies
- Protected Routes

---

### 📝 Notes Management

- Create Notes
- View Notes
- Update Notes
- Delete Notes

---

### 🛡️ Security

- Password Hashing using bcrypt
- JWT Authentication
- Cookie-based Authentication
- Input Validation
- Upstash Redis Rate Limiting
- Protected Backend APIs

---

### 🎨 User Experience

- Modern Responsive Design
- Tailwind CSS
- DaisyUI Components
- Toast Notifications
- Loading States

---

# 🛠 Tech Stack

## Frontend

- React 19
- React Router v7
- Axios
- Tailwind CSS
- DaisyUI
- Lucide React
- React Hot Toast

---

## Backend

- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- JWT
- bcryptjs
- Cookie Parser
- CORS
- Dotenv

---

## Database

- MongoDB Atlas

---

## Rate Limiting

- Upstash Redis
- @upstash/ratelimit

---

# 🏗 Architecture

Client (React)

↓

REST API (Express.js)

↓

MongoDB Atlas

↓

Upstash Redis (Rate Limiting)

---

# 📂 Project Structure

```text
ThinkBoard
│
├── backend
│   ├── src
│   │   ├── config
│   │   ├── controller
│   │   ├── middleware
│   │   ├── model
│   │   ├── routes
│   │   ├── utils
│   │   └── server.js
│   ├── package.json
│   └── package-lock.json
│
├── frontend
│   ├── src
│   │   ├── assets
│   │   ├── components
│   │   ├── context
│   │   ├── lib
│   │   ├── pages
│   │   ├── utils
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   ├── vite.config.js
│   └── package-lock.json
│
├── screenShots
│   ├── dashboard.png
│   ├── login.png
│   └── signup.png
│
├── .gitignore
├── package.json
├── package-lock.json
└── README.md
```

---


# ⚙️ Installation

## 1️⃣ Clone the Repository

```bash
git clone https://github.com/Kaushiki-Kesarwani/Notes-taking-app.git

cd Notes-taking-app
```

---

## 2️⃣ Backend Setup

```bash
cd backend

npm install

cp .env.example .env

npm run dev
```

---

## 3️⃣ Frontend Setup

```bash
cd frontend

npm install

npm run dev
```

---

## Frontend

```bash
cd frontend
npm install
npm run dev
```

---

# 🔑 Environment Variables

## Backend (.env)

```env
PORT=5002

MONGODB_URI=your_mongodb_connection_string

JWT_SECRET=your_secret_key

CLIENT_URL=http://localhost:5173

UPSTASH_REDIS_REST_URL=your_upstash_url

UPSTASH_REDIS_REST_TOKEN=your_upstash_token

NODE_ENV=development
```

---

# 📌 API Endpoints

## Authentication

| Method | Endpoint | Description |
|---------|----------|-------------|
| POST | `/api/auth/signup` | Register User |
| POST | `/api/auth/login` | Login User |
| POST | `/api/auth/logout` | Logout User |
| GET | `/api/auth/me` | Get Logged-in User |

---

## Notes

| Method | Endpoint | Description |
|---------|----------|-------------|
| GET | `/api/notes` | Get All Notes |
| POST | `/api/notes/add` | Create Note |
| PUT | `/api/notes/:id` | Update Note |
| DELETE | `/api/notes/:id` | Delete Note |

---

# 🔒 Authentication Flow

- User signs up.
- Password is securely hashed using bcrypt.
- User logs in.
- JWT token is generated.
- Token is stored in an HTTP-only cookie.
- Protected routes verify the JWT before allowing access.

---

# 🚀 Deployment

### Frontend

- Vercel

### Backend

- Render

### Database

- MongoDB Atlas

### Rate Limiting

- Upstash Redis

---

# 🚀 Upcoming Features

- 🗂 Archive Notes
- 🗑 Trash & Restore Notes
- 📖 Full Note View (Open and read notes on a dedicated page)
- 📄 Rich Text Editor
- 🖼 Image Uploads with Cloudinary
- 👤 User Profile Management
- 🔐 Forgot Password & Password Reset
- ✉️ Email Verification
- 🤖 AI Note Summarizer
- 🤖 AI Title Generator
- 📝 AI Grammar & Writing Assistant
- 📚 Swagger API Documentation
- 🐳 Docker Support
- 🌙 Dark/Light Theme Toggle
- 📱 Progressive Web App (PWA) Support
---
# 👩‍💻 Author

**Kaushiki Kesharwani**

GitHub:
https://github.com/Kaushiki-Kesarwani

---

⭐ If you found this project helpful, don't forget to give it a star!
