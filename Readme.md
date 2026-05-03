# 🔍 CodeLens — AI Code Reviewer

An AI-powered code review tool built with the MERN stack. Paste your code or upload a file and get instant, structured feedback powered by AI.

![Review Page](./screenshots/review.png)

---

## ✨ Features

- 🔐 User Authentication (Register / Login / JWT)
- 🤖 AI-powered code review with structured feedback
- 📁 File upload support (drag & drop)
- 📊 Quality score out of 10
- 🐛 Bug detection & security analysis
- 📜 Review history saved to MongoDB
- 🗑️ Delete reviews from history
- 15+ programming languages supported

---

## 🖼️ Screenshots

### Login Page
![Login](./screenshots/login.PNG)

### Register Page
![Register](./screenshots/register.PNG)

### Code Review Interface
![Interface](./screenshots/interface.PNG)

### File Upload
![Upload](./screenshots/upload_file.PNG)

### Working
![Working](./screenshots/working.PNG)
---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React.js, Vite, React Router |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Auth | JWT, bcryptjs |
| AI | OpenRouter API (google/gemma-3-4b-it) |
| HTTP | Axios |

---

## 🚀 Installation & Setup

### Prerequisites
Make sure you have these installed:
- [Node.js](https://nodejs.org) (v18 or higher)
- [Git](https://git-scm.com)
- MongoDB Atlas account (free) → [cloud.mongodb.com](https://cloud.mongodb.com)
- OpenRouter API key (free) → [openrouter.ai](https://openrouter.ai)

---

### 1️⃣ Clone the Repository
```bash
git clone https://github.com/animeshDevarkar/ai-code-reviewer.git
cd ai-code-reviewer
```

### 2️⃣ Setup Backend
```bash
cd backend
npm install
```

Create `.env` file inside `backend/`:
```bash
cp .env.example .env
```

Fill in your values in `backend/.env`: