# Backup Solutions

Corporate B2B website for **Backup Solutions** — an IT infrastructure, structured cabling, networking, and video surveillance company based in Burgas, Bulgaria.

🌐 **Live Website:** [https://lan-bg.com](https://lan-bg.com)

---

## Overview

Built with **Next.js (App Router)**, **TypeScript**, and **Tailwind CSS**, designed for static export deployment alongside a lightweight **PHP** backend endpoint for handling quote requests via **PHPMailer**.

### Key Features

- **Service Pages & Mega Menu:** Dedicated pages for five core services — Video Surveillance, Local Networking, Communication Equipment, Maintenance, and IoT & Smart Automation — accessible through the desktop mega menu and responsive mobile navigation.
- **Quote Request Modal (`QuoteRequestModal`):** Accessible, keyboard-navigable (ESC & focus trap) React Portal modal with client-side validation, loading/error/success states, and service pre-selection.
- **Static Export Ready:** Configured to generate a static bundle (`STATIC_EXPORT=1`) compatible with shared hosting environments.
- **PHP Quote Endpoint (`backend/request-quote.php`):** JSON API endpoint with server-side validation, strict method/content-type checks, local CORS support, and SMTP email delivery via PHPMailer.
- **Company Info & Location:** Reusable company details (`CompanyDetails`), embedded location map (`LocationMap`), FAQ, project showcase, and privacy policy page.

---

## Tech Stack

- **Frontend:** Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4
- **Backend:** PHP, Composer, PHPMailer
- **Tooling:** ESLint, React Compiler (`babel-plugin-react-compiler`)

---

## Project Structure

```text
├── backend/
│   ├── composer.json          # PHPMailer dependency
│   ├── request-quote.php      # Quote request JSON POST handler
│   └── test-turnstile.php     # Turnstile verification test script
├── public/                    # Static assets & images
├── src/
│   ├── app/
│   │   ├── about/             # About page
│   │   ├── privacy/           # Privacy policy page
│   │   ├── projects/          # Projects page
│   │   ├── services/          # Individual service pages
│   │   │   ├── iot/
│   │   │   ├── equipment/
│   │   │   ├── maintenance/
│   │   │   ├── networking/
│   │   │   └── video-surveillance/
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx           # Home page
│   ├── components/            # Reusable UI & layout components
│   └── lib/
│       └── company.ts         # Shared company details & service options
└── next.config.ts
```

---

## Getting Started

### Prerequisites

- Node.js 20+
- npm
- PHP & Composer (for the backend quote endpoint)

### Frontend Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Linting & Type Checking

```bash
npm run lint
npx tsc --noEmit
```

### Production & Static Export Build

Standard Next.js build:

```bash
npm run build
```

Static export (outputs to `out/`):

```bash
STATIC_EXPORT=1 npm run build
```

### Backend Setup

```bash
cd backend
composer install
```
