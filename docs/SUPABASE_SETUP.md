# Supabase Setup Guide

Panduan ini dipakai supaya frontend dashboard dan worker benar-benar terhubung ke project Supabase asli.

## 1. Buat project Supabase

Di Supabase dashboard, buat project baru lalu simpan:

- `Project URL`
- `anon public key`
- `service_role key`

Catatan:

- `anon key` dipakai frontend
- `service_role key` dipakai worker
- jangan taruh `service_role key` ke frontend

## 2. Jalankan schema database

Buka `SQL Editor` di Supabase, lalu jalankan isi file berikut:

- [20260603_000001_initial_schema.sql](C:\Users\Evan Abieza\Documents\SUGIONO\jobhunter-ai\supabase\migrations\20260603_000001_initial_schema.sql)

Schema ini akan membuat:

- `profiles`
- `cvs`
- `job_search_profiles`
- `jobs`
- `applications`
- storage bucket `cv-uploads`
- RLS policies dasar

## 3. Isi env frontend

Edit file berikut:

- [frontend/.env.local](C:\Users\Evan Abieza\Documents\SUGIONO\jobhunter-ai\frontend\.env.local)

Isi:

```env
NEXT_PUBLIC_SUPABASE_URL=https://YOUR_PROJECT_REF.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=YOUR_ANON_KEY
```

## 4. Isi env worker

Edit file berikut:

- [worker/.env](C:\Users\Evan Abieza\Documents\SUGIONO\jobhunter-ai\worker\.env)

Isi:

```env
SUPABASE_URL=https://YOUR_PROJECT_REF.supabase.co
SUPABASE_SERVICE_ROLE_KEY=YOUR_SERVICE_ROLE_KEY
WORKER_PLATFORM=mock
WORKER_DRY_RUN=false
SEEK_KEYWORDS=backend developer,laravel developer
SEEK_LOCATION=Australia
SEEK_MAX_RESULTS=12
```

## 5. Jalankan frontend

Di folder `frontend`:

```cmd
npm run dev -- --port 3000 --webpack
```

Lalu buka:

```text
http://localhost:3000
```

## 6. Seed jobs mock ke Supabase

Di folder `worker`:

```cmd
npm run seed:mock
```

Kalau env worker sudah benar dan `WORKER_DRY_RUN=false`, data sample akan masuk ke tabel `jobs`.

## 7. Cek flow di dashboard

Sesudah langkah di atas, kamu bisa tes:

1. register atau login
2. isi profile
3. upload CV
4. simpan job search profile
5. lihat jobs feed hasil mock seed
6. save job ke tracker
7. buat cover letter draft
8. tandai `ready_to_apply`

## 8. Setelah mock berhasil

Untuk mulai test scraper nyata:

Di [worker/.env](C:\Users\Evan Abieza\Documents\SUGIONO\jobhunter-ai\worker\.env) ubah:

```env
WORKER_PLATFORM=seek
WORKER_DRY_RUN=true
```

Lalu jalankan:

```cmd
npm run scrape:seek
```

Kalau hasil dry run sudah oke, baru ubah:

```env
WORKER_DRY_RUN=false
```

## 9. Troubleshooting singkat

Kalau dashboard belum connect:

- pastikan `frontend/.env.local` sudah diisi
- restart `npm run dev`

Kalau worker belum insert:

- pastikan `worker/.env` sudah diisi
- pastikan `WORKER_DRY_RUN=false`
- pastikan schema SQL sudah dijalankan

Kalau preview dev error rename `.next`:

```cmd
taskkill /F /IM node.exe
rmdir /s /q .next
npm run dev -- --port 3000 --webpack
```
