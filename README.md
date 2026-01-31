# AQMS Frontend – Air Quality Monitoring System

Frontend application for **AQMS (Air Quality Monitoring System)**. Responsible for displaying real-time air quality data, device monitoring dashboards, and sensor analytics.

This project is built with **TanStack Start, TypeScript, shadcn/ui**, and **Recharts**.

---

## ✨ Features

- Dashboard UI for real-time air quality monitoring
- Interactive charts and data visualization (Recharts)
- Server state management with TanStack Query
- Consistent UI components via shadcn/ui
- REST API integration with AQMS Backend (Axios)
- Environment-based configuration

---

## 🧱 Tech Stack

| Layer            | Technology     |
| ---------------- | -------------- |
| Runtime          | Node.js        |
| Language         | TypeScript     |
| Framework        | TanStack Start |
| UI Components    | shadcn/ui      |
| State Management | TanStack Query |
| HTTP Client      | Axios          |
| Charts           | Recharts       |

---

## 🔐 Environment Setup

This project uses environment variables for configuration.

**1. Copy the example file:**

```bash
cp .env.example .env
```

**2. Fill in the required values:**

- `VITE_API_BASE_URL` — AQMS Backend base URL (e.g. `http://localhost:8000`)

> ⚠️ **Never commit `.env` files to GitHub.**

---

## ▶️ Getting Started

**1️⃣ Install dependencies**

```bash
npm install
```

**2️⃣ Set up environment variables**

```bash
cp .env.example .env
```

Fill in the values as described in the [Environment Setup](#-environment-setup) section above.

**3️⃣ Run the development server**

```bash
npm run dev
```

The app will start on `http://localhost:3000`.

---

## 🏗️ Build & Production

**Build**

```bash
npm run build
```

**Preview production build**

```bash
npm run preview
```

---
