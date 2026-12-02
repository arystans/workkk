# Корпоративный портал ТОО «РЦШ ПВАСС» (`centrspas.kz`)

Полноценное многоязычное корпоративное веб-приложение для **ТОО «Республиканский центральный штаб профессиональных военизированных аварийно-спасательных служб»** (РК, г. Алматы, ул. Панфилова, 102).

## Стек технологий
- **Framework:** Next.js 15 (App Router) + React 19 + TypeScript 5
- **Styling:** Tailwind CSS 3 + Framer Motion
- **i18n:** `next-intl` (`/ru`, `/kk`, `/en`)
- **Validation & API:** Zod + Route Handlers (`/api/contact`, `/api/quote`, `/api/careers`) + Nodemailer / CRM Webhook

## Локальный запуск
```bash
npm install
cp .env.example .env.local
npm run dev
```

Приложение будет доступно по адресу `http://localhost:3000/ru`.
