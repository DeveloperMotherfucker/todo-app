# ZenTask - PERN Stack ToDo App

A modern, high-performance ToDo List application built with the PERN stack (PostgreSQL, Express, React, Node.js).

## 🚀 Features
- **Complete Auth System**: Secure Registration and Login with JWT and Bcrypt hashing.
- **Clean Architecture**: Backend organized into Routes, Controllers, Services, and Models.
- **Robust Validation**: Data integrity verified with Zod schemas.
- **Modern UI**: Polished, minimalist dark design using NextUI and Tailwind CSS.
- **Responsive**: Mobile-First approach ensures it looks great on any device.
- **ORM**: Prisma for seamless PostgreSQL interactions.

## 🛠️ Tech Stack
- **Frontend**: React, Vite, NextUI, Tailwind CSS, Axios, Lucide Icons.
- **Backend**: Node.js, Express, Prisma, JWT, Zod, Bcryptjs.
- **Database**: PostgreSQL.

## 📦 Getting Started

### Prerequisites
- Node.js installed.
- Docker Desktop (optional, for Postgres) or a Supabase instance.

### Installation

1. **Clone the Repo**
2. **Backend Setup**
   ```bash
   cd backend
   npm install
   # Create a .env file based on .env.example and add your DATABASE_URL
   npx prisma db push
   npm run dev
   ```
3. **Frontend Setup**
   ```bash
   cd frontend
   npm install
   npm run dev
   ```

## 🌐 Deployment Suggestions
- **Database**: [Supabase](https://supabase.com/) (Free tier PostgreSQL).
- **Backend**: [Render](https://render.com/) or [Railway](https://railway.app/).
- **Frontend**: [Vercel](https://vercel.com/) or [Netlify](https://www.netlify.com/).

---
*Built with ❤️ and following Clean Architecture and SOLID principles.*
