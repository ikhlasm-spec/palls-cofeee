# Pals Coffemate

Next.js, Tailwind CSS, shadcn/ui, Drizzle ORM, dan PostgreSQL.

## Menjalankan secara lokal

Gunakan Node.js, pnpm, dan Docker Desktop yang sedang berjalan.

    Copy-Item .env.example .env
    docker compose up -d db
    pnpm install
    pnpm db:migrate
    pnpm db:seed
    pnpm dev

Buka http://localhost:3000. PostgreSQL tersedia di localhost:5433. Sesuaikan DATABASE_URL dalam .env jika menggunakan server lain. Nilai contoh ditujukan untuk pengembangan lokal.

## Database

- pnpm db:generate — buat migration dari perubahan schema.
- pnpm db:migrate — terapkan migration yang tersedia.
- pnpm db:seed — isi menu awal. Aman dijalankan ulang untuk menu dengan ID yang sama.
- pnpm db:studio — buka Drizzle Studio.

Migration SQL disimpan di folder drizzle. Jalankan migration sebelum seed.

## API

- GET /api/menus — katalog dan harga dari database.
- GET /api/customers?q= — cari pelanggan.
- POST /api/customers — simpan nama, nickname, phone, birthday.
- GET /api/transactions — daftar transaksi.
- POST /api/transactions — simpan requestId, items, customerId, method, received. Harga dihitung di server.
- GET /api/transactions/[id] — detail transaksi.

Keranjang disimpan di browser. Pelanggan, menu, dan transaksi disimpan di PostgreSQL. QRIS dan transfer dikonfirmasi manual. Better Auth belum diimplementasikan. API belum ditujukan untuk deployment publik.

Logo tersedia di public/pals-logo.png.

## Deployment

Lihat [deployment guide](docs/deployment.md) untuk Docker dan Node.js.
