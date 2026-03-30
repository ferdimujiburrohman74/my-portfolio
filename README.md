# Ferdi Mujiburrohman — Portfolio v2

Premium personal portfolio built with **Next.js 14 App Router**, **TypeScript (strict)**, **Tailwind CSS**, **Framer Motion**, and **Lenis** smooth scroll.

---

## 🚀 Quick Start

```bash
npm install
npm run dev
# → http://localhost:3000
```

## 📦 Production Build

```bash
npm run build && npm start
```

---

## 🗂 Project Structure

```
ferdi-v2/
├── app/
│   ├── layout.tsx           # Root layout — SEO, fonts, providers
│   ├── globals.css          # Full design system (CSS vars + utilities)
│   ├── page.tsx             # Home — Hero, Bio preview, Stats, Carousel, Marquee, CTA
│   ├── not-found.tsx        # 404
│   ├── about/page.tsx       # Full bio, combined timeline, skill bars
│   ├── projects/page.tsx    # Filtered grid + SAR case study cards
│   ├── credentials/page.tsx # Cert grid + education accordion
│   └── contact/page.tsx     # Form, WhatsApp, email, social links
├── components/
│   ├── ThemeProvider.tsx    # Dark/light — affects FULL site via CSS vars
│   ├── SmoothScroll.tsx     # Lenis integration
│   ├── Preloader.tsx        # Entrance animation
│   ├── Reveal.tsx           # Scroll-reveal + stagger wrappers
│   ├── Navbar.tsx           # Sticky glass navbar + mobile menu
│   └── Footer.tsx           # Footer with socials
├── data/
│   └── cv.ts                # ✅ ALL content lives here — edit this file
└── public/
    └── resume.pdf           # ⚠️ Add your actual CV PDF here
```

---

## 🎨 Color System

### Light Mode (applied)
| Token | Value | Role |
|-------|-------|------|
| `--bg` | `rgb(236, 227, 206)` | Page background |
| `--bg-card` | `rgb(245, 239, 225)` | Card / section backgrounds |
| `--primary` | `rgb(115, 144, 114)` | Sage — borders, tags, secondary text |
| `--secondary` | `rgb(79, 111, 82)` | Forest — buttons, links, active states |
| `--accent` | `rgb(58, 77, 57)` | Moss — strong text, hover states |
| `--text-h` | `rgb(38, 52, 38)` | Headings |
| `--text-b` | `rgb(72, 90, 72)` | Body text |
| `--text-m` | `rgb(115, 135, 115)` | Muted / labels |

### Dark Mode
Deep charcoal palette with green tints — toggled via `.dark` class on `<html>`.

---

## 🖼 Adding Your Photo

In `app/page.tsx`, replace the `<div>` monogram avatar inside `.hero-img-frame` with:

```tsx
<Image
  src="/profile.png"   // place your transparent PNG in /public/
  alt="Ferdi Mujiburrohman"
  fill
  className="object-cover object-top"
  priority
/>
```

---

## ✏️ Updating Content

All content is in **`data/cv.ts`**. Edit that single file to update:
- Personal info, contact, social links
- Experience entries (SAR case studies)
- Certifications
- Skills and tech stack
- Education

---

## 📄 Resume PDF

Place your CV at `public/resume.pdf`. The Download Resume button throughout the site links here.

---

## 📊 Google Analytics

In `app/layout.tsx`, uncomment and replace the GA placeholder:

```js
gtag('config', 'G-XXXXXXXXXX');
```

---

## 📧 Activating the Contact Form

The form currently simulates submission. To go live:

- **Formspree**: add `action="https://formspree.io/f/YOUR_ID"` to the form
- **EmailJS**: install `@emailjs/browser` and configure service/template IDs
- **Custom API**: create `app/api/contact/route.ts`

---

## 🚢 Deployment

### Vercel (recommended)
```bash
npx vercel
```

### Netlify / Railway
Connect your GitHub repo and set build command to `npm run build`.

---

## 🧩 Tech Stack

| Tool | Purpose |
|------|---------|
| Next.js 14 App Router | Framework |
| TypeScript (strict) | Type safety |
| Tailwind CSS | Styling |
| Framer Motion | Animations, scroll-reveal, carousel |
| Lenis | Smooth scroll |
| Lucide React | Icons |
| Cormorant Garamond | Display / heading font |
| DM Sans | Body / UI font |
