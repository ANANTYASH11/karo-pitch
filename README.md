# Karo Pitch - Demo Website

🚀 **India's most accessible startup pitch platform for Bharat entrepreneurs**

A modern, responsive landing page for Karo Pitch - a platform where early-stage founders from across India can pitch their businesses directly to investors.

![Karo Pitch](https://img.shields.io/badge/Karo-Pitch-6366f1?style=for-the-badge)
![Node.js](https://img.shields.io/badge/Node.js-18+-339933?style=flat-square&logo=node.js)
![Express](https://img.shields.io/badge/Express-4.x-000000?style=flat-square&logo=express)
![MongoDB](https://img.shields.io/badge/MongoDB-Ready-47A248?style=flat-square&logo=mongodb)

---

## 🚀 Quick Start (One Command)

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/karo-pitch.git
cd karo-pitch

# Install and run (one command)
npm run setup
```

**That's it!** Open http://localhost:3000 in your browser.

---

## 📋 Prerequisites

- [Node.js](https://nodejs.org/) v18 or higher
- (Optional) MongoDB Atlas account for database

---

## 🛠️ Manual Installation

```bash
# 1. Clone the repo
git clone https://github.com/YOUR_USERNAME/karo-pitch.git
cd karo-pitch

# 2. Install dependencies
npm install

# 3. (Optional) Set up environment variables
cp .env.example .env
# Edit .env with your MongoDB URI

# 4. Start the server
npm start
```

---

## ✨ Features

- ✅ Modern, premium dark UI with animations
- ✅ Fully responsive (mobile, tablet, desktop)
- ✅ Working application form with validation
- ✅ Express.js backend with REST API
- ✅ MongoDB integration for data storage
- ✅ Rate limiting & security headers
- ✅ WhatsApp integration
- ✅ SEO optimized

---

## 📁 Project Structure

```
karo-pitch/
├── index.html          # Main landing page
├── styles.css          # All CSS styles
├── script.js           # Frontend JavaScript
├── server.js           # Express.js backend
├── package.json        # Dependencies & scripts
├── .env.example        # Environment template
├── vercel.json         # Vercel deployment
├── render.yaml         # Render deployment
└── README.md           # Documentation
```

---

## 📡 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/api/applications` | Submit startup application |
| `GET` | `/api/applications` | List all applications |
| `GET` | `/api/applications/:id` | Get single application |
| `PATCH` | `/api/applications/:id` | Update application status |
| `GET` | `/api/stats` | Dashboard statistics |
| `GET` | `/api/health` | Health check |

---

## 🌐 Deployment

### Render (Recommended)
[![Deploy to Render](https://render.com/images/deploy-to-render-button.svg)](https://render.com/deploy)

### Vercel
```bash
npm i -g vercel
vercel
```

### Railway
[![Deploy on Railway](https://railway.app/button.svg)](https://railway.app/new)

---

## 🔧 Environment Variables

Create a `.env` file (copy from `.env.example`):

```env
PORT=3000
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/karopitch
NODE_ENV=development
```

---

## 📞 Contact

- **Email**: business@karostartup.com
- **Phone**: +91 93151 94393
- **Instagram**: [@karopitch](https://www.instagram.com/karopitch/)
- **Website**: [karostartup.com](https://www.karostartup.com)

---

## 📄 License

MIT License - Free to use and modify.

---

**Built with ❤️ for Bharat's founders by KaroStartup**