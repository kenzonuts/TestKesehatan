# 🌱 GEN-Z GROWTH

**Gerakan Eliminasi Stunting & Gizi Sekolah** — modern e-learning prototype built with **Next.js (App Router)** and **Tailwind CSS**.

A clean, mobile-first platform for nutrition education and stunting prevention with Duolingo-style gamification.

## ✨ Features

- **Home** — hero, feature cards, marketing landing
- **Login** — simple form with role select (no real auth, redirects to dashboard)
- **Dashboard** — welcome, child summary, progress, badges, growth chart, quick actions
- **Learning Hub** — module cards with progress bar
- **Module Detail** — video placeholder, description, "Selesaikan" button → +10 points & badge
- **Cek Gizi** — BMI calculator with colored indicator (red / yellow / green)
- **Kantin Virtual** — food cards with tags (protein / murah / cepat / kalsium)
- **Community** — posts feed with like and create-post form
- **Profile** — user info, child info, progress summary, badge collection

## 🎨 Design System

- Colors: **Primary green** `#34D399`, **Secondary orange** `#FB923C`, white background
- Font: **Poppins** (Google Fonts)
- Rounded `2xl` cards with soft shadows
- Mobile-first with bottom-tab nav, sticky top nav for desktop

## 🧠 Mock Data

All data is local — no backend yet. See `lib/data.js` for `user`, `child`, `growthData`, `modules`, `badges`, kantin foods, community posts, etc.

## 🎮 Gamification

- Points start at **120**, +10 for each completed module
- Badges auto-unlock per module
- State persisted in `localStorage` via `GameProvider` (React context)

## 🚀 Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## 🏗️ Build

```bash
npm run build
npm start
```

## 📁 Project Structure

```
app/
  layout.js              # Root layout + Poppins font + providers
  page.js                # Home (/)
  login/page.js          # Login (/login)
  dashboard/page.js      # Dashboard (/dashboard)
  learning/page.js       # Module list (/learning)
  learning/[id]/page.js  # Module detail (/learning/[id])
  cek-gizi/page.js       # BMI calculator (/cek-gizi)
  kantin/page.js         # Food cards (/kantin)
  community/page.js      # Posts (/community)
  profile/page.js        # Profile (/profile)
components/
  GameProvider.js        # Gamification context (points, badges, completion)
  GrowthChart.js         # Chart.js wrapper
  Navbar.js              # Top nav (desktop + mobile)
  BottomNav.js           # Bottom tab bar (mobile only)
  ui/Button.js
  ui/Card.js
  ui/ProgressBar.js
  ui/Badge.js
lib/
  data.js                # All mock data
```

## 🛠️ Tech Stack

- Next.js 14 (App Router)
- React 18
- Tailwind CSS 3
- Chart.js + react-chartjs-2

---

Made with 💚 for a stunting-free Indonesia.
# TestKesehatan
