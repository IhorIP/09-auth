# NoteHub — авторизація (Next.js)

Next.js (App Router) + TanStack Query + Zustand.

- `app/(auth routes)` — `/sign-in`, `/sign-up`
- `app/(private routes)` — `/profile`, `/profile/edit`, `/notes/...` (захищені через `proxy.ts`)
- `app/api` — готові серверні роути (проксі до https://notehub-api.goit.study)
- `lib/api/clientApi.ts` — запити з клієнтських компонентів, `lib/api/serverApi.ts` — із серверних

## Запуск

1. `npm install`
2. Створіть `.env` з `.env.example`: `NEXT_PUBLIC_API_URL=http://localhost:3000`
   (на Vercel вкажіть URL свого застосунку)
3. `npm run dev`
