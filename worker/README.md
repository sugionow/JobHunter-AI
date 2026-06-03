# JobHunter Worker

Worker ini dipakai untuk scraping lowongan dan nanti untuk semi auto apply.

## Current scope

- TypeScript worker entry point
- Seek scraper baseline dengan Playwright
- Seek scraper mendukung multi-keyword dan dedupe hasil
- Mock job seeding untuk menghidupkan dashboard lebih cepat
- Supabase ingestion service ke tabel `jobs`
- Dry-run mode untuk aman saat awal development

## Setup

1. Copy `.env.example` menjadi `.env`
2. Isi `SUPABASE_URL` dan `SUPABASE_SERVICE_ROLE_KEY`
3. Install dependency:

```bash
npm install
```

## Commands

```bash
npm run dev
npm run check
npm run build
npm run seed:mock
```

## Example mock seed

Untuk benar-benar mengisi tabel `jobs` di Supabase:

```bash
WORKER_PLATFORM=mock
WORKER_DRY_RUN=false
npm run seed:mock
```

## Notes

- Default mode adalah `WORKER_PLATFORM=mock`
- Untuk benar-benar mengisi Supabase, ubah `WORKER_DRY_RUN=false`
- Worker saat ini fokus ke `Seek`
- `SEEK_MAX_RESULTS` mengontrol batas hasil akhir setelah dedupe
- Setelah pipeline stabil, modul `auto-apply` bisa dikembangkan terpisah
