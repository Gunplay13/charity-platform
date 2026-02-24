# Charity Platform

A production-ready full-stack charity and donations platform built with modern technologies.

## 🚀 Features

- **Multiple Payment Methods**: Stripe, PayPal, Cash App, Bitcoin, Ethereum
- **Campaign Management**: Create, edit, and track fundraising campaigns
- **Admin Dashboard**: Full control over campaigns, donations, and users
- **Transparency**: Public donation ledger, financial charts, downloadable reports
- **Board Members**: Showcase leadership with photos and bios
- **Photo Galleries**: Donation proof images and impact photos
- **Email Notifications**: Donation receipts and admin alerts
- **Security**: JWT auth, rate limiting, CSRF protection, role-based access

## 🛠 Tech Stack

### Frontend
- Next.js 14 (App Router)
- React 18
- Tailwind CSS
- ShadCN UI
- Framer Motion
- Recharts
- Axios

### Backend
- Node.js + Express
- PostgreSQL
- Prisma ORM
- JWT Authentication
- Nodemailer

## 📋 Prerequisites

- Node.js 18+
- PostgreSQL 14+
- Docker (optional)

## 🔧 Setup Instructions

### 1. Clone and Install Dependencies

```
bash
# Install root dependencies
npm install

# Install server dependencies
cd server
npm install

# Install client dependencies
cd ../client
npm install
```

### 2. Environment Variables

Copy the example environment file:

```
bash
# Server
cp server/.env.example server/.env

# Update with your values
```

Required environment variables:
- `DATABASE_URL` - PostgreSQL connection string
- `JWT_SECRET` - Secret for JWT tokens
- `STRIPE_SECRET_KEY` - Stripe API key
- `PAYPAL_CLIENT_ID` - PayPal credentials
- `SMTP_*` - Email configuration

### 3. Database Setup

```
bash
# Using Docker
docker-compose up -d

# Generate Prisma client
cd server
npx prisma generate

# Push schema to database
npx prisma db push

# Seed database with sample data
npm run prisma:seed
```

### 4. Run Development Servers

```
bash
# From root - runs both frontend and backend
npm run dev

# Or run separately:
# Terminal 1 - Backend
cd server && npm run dev

# Terminal 2 - Frontend  
cd client && npm run dev
```

The application will be available at:
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000

### 5. Default Admin Account

After seeding the database:

```
Email: admin@charityplatform.org
Password: admin123
```

## 📁 Project Structure

```
charity-platform/
├── client/                 # Next.js frontend
│   ├── src/
│   │   ├── app/          # App router pages
│   │   ├── components/   # React components
│   │   └── lib/         # Utilities and API
│   └── public/          # Static assets
├── server/               # Express backend
│   ├── controllers/      # Route handlers
│   ├── middleware/      # Express middleware
│   ├── routes/          # API routes
│   ├── prisma/          # Database schema
│   └── utils/           # Helpers
└── docker-compose.yml    # Docker configuration
```

## 🔐 API Endpoints

### Public
- `GET /api/campaigns` - List campaigns
- `GET /api/campaigns/:slug` - Campaign details
- `GET /api/public/board` - Board members
- `GET /api/public/transparency` - Transparency data
- `GET /api/public/testimonials` - Testimonials

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user

### Donations
- `POST /api/donations` - Create donation
- `GET /api/donations/my` - User donations

### Admin
- `POST /api/admin/login` - Admin login
- `POST /api/campaigns` - Create campaign
- `GET /api/donations/admin/all` - All donations

## 🎨 Themes

The platform supports 5 theme presets:
1. Default (Minimal Scandinavian)
2. Luxury Black & Gold
3. Dark Tech Futuristic
4. Crypto-Native
5. Conversion-Optimized

Toggle themes using the theme switcher in the UI.

## 📦 Deployment

### Option 1: Docker (Easiest)

```
bash
# 1. Make sure Docker is installed and running
# 2. From project root:
docker-compose up -d

# 3. The database will start automatically
# 4. Install dependencies and run:
npm install
cd server && npm install
cd ../client && npm install

# 5. Set up database:
cd server
cp .env.example .env
# Edit .env with your values
npx prisma generate
npx prisma db push
npm run prisma:seed

# 6. Run the app:
npm run dev
```

View at: http://localhost:3000

---

### Option 2: Vercel + Render (Production)

#### Step 1: Deploy Backend to Render
1. Push your code to GitHub
2. Go to https://render.com and create account
3. Click "New" → "Web Service"
4. Connect your GitHub repository
5. Configure:
   - Name: charity-platform-api
   - Build Command: (leave empty)
   - Start Command: `node server.js`
   - Add environment variables (see .env.example)
6. Click "Create Web Service"

#### Step 2: Deploy Frontend to Vercel
1. Go to https://vercel.com and create account
2. Click "Add New..." → "Project"
3. Import your GitHub repository
4. Configure:
   - Framework Preset: Next.js
   - Build Command: `next build`
   - Output Directory: `.next`
5. Add environment variable:
   - `NEXT_PUBLIC_API_URL` = your Render backend URL
6. Click "Deploy"

---

### Option 3: Local Production Build

```
bash
# Frontend
cd client
npm run build
npm start

# Backend (separate terminal)
cd server
npm run build  # if you have TypeScript
npm start
```

---

### Quick Start (5 minutes)

```
bash
# 1. Install Docker Desktop from https://docker.com

# 2. Open terminal in project folder:
cd charity-platform

# 3. Start database:
docker-compose up -d

# 4. Install & setup:
npm install
cd server && npm install
cp .env.example .env

# 5. Edit .env - at minimum set:
# DATABASE_URL="postgresql://charity_user:charity_secure_pass@localhost:5432/charity_platform"

# 6. Setup database:
npx prisma generate
npx prisma db push
npm run prisma:seed

# 7. Run app:
npm run dev
```

**Open browser to: http://localhost:3000**

## 📝 License

MIT License - feel free to use this project for any purpose.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.
