# JobHunter Worker

Worker ini dipakai untuk scraping lowongan dan nanti untuk semi auto apply.

## Current scope

- TypeScript worker entry point
- Seek scraper baseline dengan Playwright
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
```

## Notes

- Default mode adalah `WORKER_DRY_RUN=true`
- Worker saat ini fokus ke `Seek`
- Setelah pipeline stabil, modul `auto-apply` bisa dikembangkan terpisah
