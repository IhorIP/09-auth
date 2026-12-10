# NoteHub — Zustand, SEO, Roboto

Next.js (App Router) + TanStack Query + Zustand.

- SEO: `metadata` / `generateMetadata` + Open Graph на всіх сторінках
- Шрифт Roboto через `next/font/google`
- `/notes/action/create` — створення нотатки; чернетка зберігається в Zustand (+ `localStorage`)
- `/notes/filter/[...slug]` — список нотаток з фільтром за тегом
- `@modal/(.)notes/[id]` — модальний перегляд нотатки

## Запуск

1. `npm install`
2. Створіть `.env` з `.env.example` і вкажіть `NEXT_PUBLIC_NOTEHUB_TOKEN`
3. `npm run dev`
