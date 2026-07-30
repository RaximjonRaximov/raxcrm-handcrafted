# RaxCRM — Handcrafted Next.js CRM

RaxCRM — bu Next.js 14 App Router, TypeScript, Prisma, PostgreSQL va NextAuth v5 beta asosida qo‘lda yozilgan CRM/CMS tizimi. Boshqaruv paneli, kontaktlar, kompaniyalar, bitimlar, vazifalar, hisob-fakturalar, kalendar, hisobotlar va admin foydalanuvchilar boshqaruvi modullarini o‘z ichiga oladi.

## Xususiyatlar

- **Auth**: NextAuth credentials provideri, `ADMIN`, `MANAGER`, `SALES`, `VIEWER` rollari, middleware bilan admin yo‘llarini himoyalash.
- **Kontaktlar va kompaniyalar**: CRUD, qidiruv, kompaniya-bitim aloqalari, izohlar.
- **Bitimlar**: savdo narvonasi (pipeline), holat almashinuvi, ehtimollik va kutilayotgan yopilish sanasi.
- **Vazifalar**: prioritet, muddat, biriktirilgan foydalanuvchi.
- **Hisob-fakturalar**: qatorli elementlar, QQS, summa hisoblash, holat boshqaruvi.
- **Kalendar**: tadbirlar qo‘shish va o‘chirish.
- **Hisobotlar**: Recharts bilan bitimlar va tushum diagrammalari.
- **Faoliyat jurnali**: CRUD amallari avtomatik yoziladi.

## O‘rnatish

```bash
pnpm install
```

`DATABASE_URL` va `NEXTAUTH_SECRET` ni `.env` fayliga qo‘ying (`.env.example` ga qarang):

```bash
DATABASE_URL="postgresql://kulol:kulol@localhost:5432/raxcrm?schema=public"
NEXTAUTH_SECRET="your-secret-key"
NEXTAUTH_URL="http://localhost:3000"
```

## Ma’lumotlar bazasini sozlash

```bash
pnpm db:push
pnpm db:seed
```

Seed natijasida 4 ta demo foydalanuvchi yaratiladi:

- `admin@raxcrm.uz / admin123` (ADMIN)
- `manager@raxcrm.uz / manager123` (MANAGER)
- `sales@raxcrm.uz / sales123` (SALES)
- `viewer@raxcrm.uz / viewer123` (VIEWER)

## Ishga tushirish

```bash
pnpm dev        # dev server
pnpm build      # production build
pnpm start      # production server
pnpm lint       # ESLint
```

## Arxitektura

- `src/lib` — Prisma client, NextAuth config, validatsiya (Zod), server actions, ma’lumotlar so‘rovlar.
- `src/app` — sahifalar va server components.
- `src/components` — takrorlanuvchi UI komponentlari va forma komponentlari.
- `prisma` — Prisma sxemasi va seed scripti.

## Texnologiyalar

- Next.js 14.2.3
- React 18
- TypeScript 5
- Tailwind CSS 3.4
- Prisma 5
- PostgreSQL
- NextAuth v5 beta
- Zod
- React Hook Form
- Recharts
- date-fns
- lucide-react

## Litsenziya

MIT
