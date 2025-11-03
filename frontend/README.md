# TaxSmart Frontend

Modern, responsive web application for TaxSmart - Nigerian Tax Calculator & AI Assistant.

## 🚀 Features

- **Landing Page**: Beautiful marketing homepage with features, pricing, and CTA sections
- **Interactive Calculators**: PAYE and VAT calculators with real-time calculations
- **Responsive Design**: Mobile-first design using Tailwind CSS
- **TypeScript**: Full type safety across the application
- **Next.js 14**: Latest features including App Router and Server Components

## 📋 Prerequisites

- Node.js 18.x or higher
- npm or yarn package manager

## 🛠️ Installation

1. **Install dependencies:**
   ```bash
   cd frontend
   npm install
   ```

2. **Run development server:**
   ```bash
   npm run dev
   ```

3. **Open in browser:**
   ```
   http://localhost:3000
   ```

## 📁 Project Structure

```
frontend/
├── src/
│   ├── app/
│   │   ├── page.tsx           # Landing page
│   │   ├── calculator/
│   │   │   └── page.tsx       # Calculator page
│   │   ├── layout.tsx         # Root layout
│   │   └── globals.css        # Global styles
│   ├── components/            # Reusable components (coming soon)
│   ├── lib/                   # Utility functions (coming soon)
│   └── types/                 # TypeScript types (coming soon)
├── public/                    # Static assets
├── package.json
├── tsconfig.json
├── tailwind.config.js
└── next.config.js
```

## 🎨 Tech Stack

- **Framework**: Next.js 14
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Heroicons
- **Charts**: Recharts (for analytics)
- **Forms**: React Hook Form + Zod

## 🔗 API Integration

The frontend connects to the Django backend API:

```typescript
const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api/v1'
```

## 📱 Pages Overview

### 1. Landing Page (`/`)
- Hero section with value proposition
- Features showcase
- How it works section
- Pricing tiers
- Call-to-action sections
- Footer with links

### 2. Calculator Page (`/calculator`)
- PAYE calculator with band breakdown
- VAT calculator with rate information
- Real-time calculations
- Formatted currency display
- Mobile-responsive design

### Coming Soon:
- User authentication (`/login`, `/signup`)
- User dashboard (`/dashboard`)
- Calculation history (`/history`)
- Admin panel (`/admin`)
- Tax resources (`/resources`)

## 🚀 Deployment

### Vercel (Recommended)
```bash
npm run build
vercel deploy
```

### Manual Deployment
```bash
npm run build
npm start
```

## 🔧 Environment Variables

Create a `.env.local` file:

```env
NEXT_PUBLIC_API_URL=http://localhost:8000/api/v1
```

For production:
```env
NEXT_PUBLIC_API_URL=https://api.taxsmart.ng/api/v1
```

## 📝 Development Commands

```bash
# Development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Lint code
npm run lint
```

## 🎯 Next Steps

1. **Complete authentication flow** - Login/Signup pages
2. **Build user dashboard** - Calculation history and analytics
3. **Add admin panel** - User management and system monitoring
4. **Integrate backend API** - Connect all features to Django
5. **Add real-time features** - WebSocket for live updates
6. **Implement PDF export** - Downloadable tax reports

## 🤝 Contributing

This is part of the TaxSmart project. See main README for contribution guidelines.

## 📄 License

See LICENSE file in the root directory.

---

Built with ❤️ for Nigeria 🇳🇬
