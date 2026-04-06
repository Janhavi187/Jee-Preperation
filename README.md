# JEE Practice Portal

A modern, polished JEE exam practice platform built with **Next.js 16**, **TypeScript**, and **Tailwind CSS v4**.

## ✨ Features

- **Landing Page** — Stunning gradient hero section with animated CTA
- **Dashboard** — 10 curated JEE questions (Physics, Chemistry, Maths)
- **Instant Feedback** — Green for correct, red for incorrect answers
- **Responsive** — Works seamlessly on mobile and desktop
- **Dark Theme** — Modern, premium UI inspired by Vercel/Stripe

## 🚀 Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📁 Project Structure

```
src/
├── app/
│   ├── page.tsx              # Landing page
│   ├── layout.tsx            # Root layout with Navbar
│   ├── globals.css           # Global styles & animations
│   └── dashboard/
│       └── page.tsx          # Questions dashboard
├── components/
│   ├── Navbar.tsx            # Sticky navigation
│   └── QuestionCard.tsx      # Interactive question card
└── data/
    └── questions.ts          # Hardcoded JEE questions
```

## 🛠 Tech Stack

- [Next.js 16](https://nextjs.org/) (App Router)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS v4](https://tailwindcss.com/)

## 📦 Deployment

Deployed on [Vercel](https://vercel.com).
