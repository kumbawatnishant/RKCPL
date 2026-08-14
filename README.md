# RKCPL Website - Rakesh Kumar Choudhary Private Limited

A premium, production-ready Next.js 14 website for RKCPL featuring modern 2026 design standards, dark mode support, glassmorphism effects, and full responsiveness.

## 🚀 Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui + Radix UI
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Theme**: next-themes (Dark/Light mode)
- **Deployment**: Vercel (Static Export)

## 📁 Project Structure

```
rkcpl-website/
├── app/
│   ├── globals.css          # Global styles & CSS variables
│   ├── layout.tsx            # Root layout with fonts & metadata
│   └── page.tsx              # Home page composing all sections
├── components/
│   ├── ui/                   # Reusable UI components (Button, Card, Badge, Separator)
│   ├── sections/             # Page sections
│   │   ├── navbar.tsx        # Responsive navigation with mobile menu
│   │   ├── hero.tsx          # Hero section with stats
│   │   ├── about.tsx         # Company overview & features
│   │   ├── services.tsx      # 8 service cards
│   │   ├── projects.tsx      # Project portfolio (NO costs/stakes shown)
│   │   ├── toll-operations.tsx # NHAI toll plaza operations
│   │   ├── leadership.tsx    # Director profile
│   │   ├── contact.tsx       # Contact info & map
│   │   └── footer.tsx        # Footer with links
│   └── theme-provider.tsx    # Dark/light mode provider
├── lib/
│   └── utils.ts              # cn() utility for Tailwind classes
├── public/
│   └── images/                 # Add your actual project photos here
├── next.config.js            # Static export config for Vercel
├── tailwind.config.ts          # Custom theme with RKCPL colors
├── postcss.config.js
├── tsconfig.json
└── package.json
```

## 🛠️ Local Development Setup

### Prerequisites
- Node.js 18+
- npm or yarn

### Step 1: Install Dependencies
```bash
cd rkcpl-website
npm install
```

### Step 2: Add Your Project Images
Replace the Unsplash placeholder URLs in these files with your actual project photos from the PDF:
- `components/sections/hero.tsx` - Hero background image
- `components/sections/projects.tsx` - 4 project card images
- `components/sections/leadership.tsx` - Director photo
- `components/sections/footer.tsx` - Background texture

To use local images:
1. Copy your images to `public/images/`
2. Update image paths: `/images/your-photo.jpg`

### Step 3: Update Contact Details
Edit `components/sections/contact.tsx`:
- Update phone number in the `tel:` link
- Update email address
- Update Google Maps embed URL with your exact coordinates

### Step 4: Run Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000)

## 🚀 Deploy to Vercel (Production)

### Method 1: Vercel CLI (Recommended)

1. **Install Vercel CLI**
```bash
npm i -g vercel
```

2. **Login to Vercel**
```bash
vercel login
```

3. **Deploy**
```bash
vercel --prod
```

### Method 2: Git + Vercel Dashboard

1. **Initialize Git Repository**
```bash
git init
git add .
git commit -m "Initial commit"
```

2. **Push to GitHub/GitLab/Bitbucket**
Create a new repository and push:
```bash
git remote add origin https://github.com/YOUR_USERNAME/rkcpl-website.git
git branch -M main
git push -u origin main
```

3. **Import to Vercel**
- Go to [vercel.com](https://vercel.com)
- Click "Add New Project"
- Import your Git repository
- Framework Preset: Next.js
- Build Command: `next build`
- Output Directory: `dist` (already configured in next.config.js)
- Click "Deploy"

4. **Add Custom Domain**
- In Vercel Dashboard → Project Settings → Domains
- Add `rkcpl.co`
- Follow Vercel's DNS instructions to update nameservers at your domain registrar

### Method 3: Static Export + Manual Upload

The project is configured for static export (`output: 'export'`). After build:

```bash
npm run build
```

This generates a `dist/` folder. You can upload this to any static host, or drag-and-drop to Vercel.

## 🎨 Customization Guide

### Colors
Edit `tailwind.config.ts` under `theme.extend.colors.rkcpl`:
- `gold`: Primary brand color (#C9A227)
- `navy`: Dark backgrounds (#0F172A)

### Content Updates
- **Projects**: Edit `components/sections/projects.tsx`
- **Services**: Edit `components/sections/services.tsx`
- **Toll Plazas**: Edit `components/sections/toll-operations.tsx`

### Important: Hidden Fields
The following are intentionally NOT displayed on the website per your requirements:
- ❌ Project estimated costs
- ❌ Stakes/ownership percentages in projects

## 📱 Features

- ✅ Fully responsive (Mobile, Tablet, Desktop)
- ✅ Dark/Light mode toggle
- ✅ Smooth scroll animations (Framer Motion)
- ✅ Glassmorphism effects
- ✅ Gold gradient accents
- ✅ SEO optimized metadata
- ✅ Fast static generation
- ✅ Accessible UI components

## 🔒 License

Private - For Rakesh Kumar Choudhary Private Limited use only.
