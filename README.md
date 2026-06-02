# 🚀 Premium 3D Portfolio — Full Stack Developer

A stunning, production-ready portfolio website with interactive 3D visuals, smooth animations, and a complete backend API.

## ✨ Features

- 🎨 Premium dark glassmorphism UI
- 🌐 Interactive 3D hero scene (Three.js + React Three Fiber)
- ⚡ Smooth Framer Motion animations
- 🖱️ Custom animated cursor
- 📊 Scroll progress indicator
- 💬 Contact form with email (Nodemailer)
- 📦 Projects API with JSON data store
- 🔒 Rate limiting & input validation
- 📱 Fully responsive mobile-first design
- ⚡ Vite + code splitting for performance
- 🔍 SEO meta tags

---

## 📁 Project Structure

```
portfolio/
├── frontend/     # React + Vite + Three.js app
└── backend/      # Node.js + Express API
```

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- npm or yarn

### 1. Backend Setup

```bash
cd backend
npm install
cp .env.example .env
# Edit .env with your email credentials
npm run dev
# Server runs on http://localhost:5000
```

### 2. Frontend Setup

```bash
cd frontend
npm install
cp .env.example .env
# VITE_API_URL=http://localhost:5000 (already set)
npm run dev
# App runs on http://localhost:5173
```

---

## 🔧 Backend Configuration

Edit `backend/.env`:

```env
PORT=5000
FRONTEND_URL=http://localhost:5173

# Gmail SMTP (use App Password, not regular password)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your@gmail.com
EMAIL_PASS=your_app_password
EMAIL_TO=your@gmail.com
```

**Gmail App Password setup:**
1. Go to Google Account → Security → 2-Step Verification
2. Enable it, then go to App Passwords
3. Generate a password for "Mail"
4. Use that 16-char password as EMAIL_PASS

---

## 📡 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/health` | Server health check |
| GET | `/api/projects` | Get all projects |
| GET | `/api/projects?category=fullstack` | Filter by category |
| GET | `/api/projects?featured=true` | Get featured only |
| GET | `/api/projects/:id` | Get project by ID |
| POST | `/api/contact` | Send contact message |

**Contact request body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "message": "Your message here (10-2000 chars)"
}
```

---

## 🎨 Customization

### Update Personal Info
- `frontend/src/constants/index.js` — Social links, skills, stats, experience, education
- `backend/data/projects.json` — Your projects data
- `frontend/index.html` — SEO meta tags, your name

### Fonts
Google Fonts loaded in `index.html`: Syne (display), DM Sans (body), JetBrains Mono (code)

### Colors
Edit `frontend/tailwind.config.js` and `frontend/src/index.css` CSS variables

---

## 🚢 Deployment

### Frontend → Vercel / Netlify
```bash
cd frontend && npm run build
# Deploy the /dist folder
# Set VITE_API_URL to your backend URL
```

### Backend → Railway / Render / Fly.io
```bash
cd backend
# Set environment variables in your platform
# Start command: node app.js
```

---

## 🛠 Tech Stack

**Frontend:** React 18, Vite, Three.js, React Three Fiber, Framer Motion, Tailwind CSS  
**Backend:** Node.js, Express, Nodemailer, express-validator, helmet

---

Built with ❤️ — Production-ready, award-winning design
