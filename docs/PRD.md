# PRD - JobHunter AI: Job Scraper & Semi Auto Apply Platform

## 1. Overview

JobHunter AI adalah platform untuk membantu user mencari lowongan kerja yang relevan, mengelola hasil scraping dari beberapa job board, dan mempercepat proses apply melalui semi auto apply.

Versi MVP difokuskan pada pendekatan yang aman dan realistis:

- Dashboard web di Vercel
- Database dan auth di Supabase
- Backend API terpisah
- Worker scraping dan auto apply terpisah
- Semi auto apply, bukan full auto submit

## 2. Product Goal

Membantu job seeker:

- menemukan lowongan lebih cepat dari beberapa platform
- memfilter lowongan sesuai target relokasi dan skill
- menghasilkan cover letter awal secara otomatis
- mempercepat apply tanpa terlalu berisiko terhadap pemblokiran platform

## 3. MVP Scope

MVP v1 mencakup:

- login dan register user
- upload dan simpan CV
- input keyword pekerjaan
- scraping lowongan dari platform target
- penyimpanan dan penayangan daftar lowongan
- filter lowongan
- generate draft cover letter
- semi auto apply

Tidak termasuk di MVP v1:

- mobile app
- full auto submit tanpa interaksi user
- scraping LinkedIn
- analytics kompleks
- multi-language UI lengkap

## 4. Target Users

- Job seeker Indonesia yang mencari kerja remote atau luar negeri
- Developer yang menargetkan role seperti:
  - Backend Developer
  - Laravel Developer
  - Software Engineer
  - Full Stack Developer

## 5. Recommended Tech Stack

### Frontend

- Next.js
- Tailwind CSS
- Deploy ke Vercel

### Database and Auth

- Supabase PostgreSQL
- Supabase Auth
- Supabase Storage untuk CV dan dokumen

### Backend API

Salah satu dari:

- Laravel
- Node.js

Catatan:

- Untuk MVP, Node.js lebih selaras jika worker scraping juga memakai TypeScript/JavaScript.
- Jika prioritas tim adalah kecepatan pengembangan CRUD/API dengan pola yang sudah familiar, Laravel tetap valid.

Status keputusan:

- Backend final belum dikunci
- Rekomendasi sementara: Node.js + TypeScript

### Worker

- Playwright
- Deploy ke VPS, Railway, atau Render

## 6. Why Worker Must Be Separate

Vercel cocok untuk dashboard web, tetapi tidak ideal untuk scraping berat atau browser automation jangka panjang.

Alasan utama:

- function timeout terbatas
- browser automation lebih stabil di long-running worker
- scraping lebih mudah dijadwalkan dan dipantau di environment terpisah

## 7. Initial Target Platforms

Platform prioritas untuk MVP:

- Seek Australia
- JobStreet
- Glints

Platform yang ditunda:

- LinkedIn

Alasan penundaan LinkedIn:

- proteksi automation lebih ketat
- risiko blokir lebih tinggi
- cocok dimasukkan setelah fondasi worker stabil

## 8. Core User Flow

1. User register atau login
2. User upload CV
3. User memasukkan keyword job target
4. Sistem menjalankan scraping berdasarkan keyword dan filter
5. Sistem menampilkan daftar job hasil scraping
6. User memfilter dan memilih lowongan
7. Sistem generate cover letter draft
8. Sistem membuka flow apply dan mengisi field otomatis
9. User meninjau lalu klik submit terakhir secara manual

## 9. Core Features

### 9.1 Authentication

- register
- login
- logout
- profile dasar user

### 9.2 CV Upload

- upload CV PDF/DOCX
- simpan file ke Supabase Storage
- simpan metadata CV di database

### 9.3 Job Search Input

User dapat memasukkan:

- keyword
- lokasi
- remote only
- visa sponsorship
- skill tags

Contoh keyword:

- Backend Developer
- Laravel Developer
- Software Engineer

### 9.4 Job Scraping

Data minimal yang disimpan:

- title
- company
- location
- salary
- platform
- apply_url
- job_type
- remote_flag
- sponsorship_flag
- scraped_at

### 9.5 Job Filtering

Filter awal:

- remote
- Australia
- visa sponsorship
- Laravel
- PHP
- React

### 9.6 Cover Letter Generation

Sistem membuat draft cover letter berdasarkan:

- CV user
- job title
- company
- deskripsi lowongan jika tersedia

Output MVP:

- teks draft yang bisa diedit user

### 9.7 Semi Auto Apply

Flow semi otomatis:

- sistem membuka halaman apply
- sistem mengisi field umum otomatis jika memungkinkan
- sistem upload CV bila flow memungkinkan
- user melakukan review akhir
- user menekan submit sendiri

Prinsip keamanan:

- hindari full auto submit
- user tetap memegang kontrol akhir
- kurangi risiko deteksi bot dan kesalahan apply

## 10. Non-Functional Requirements

- dashboard cepat dan ringan
- worker bisa retry job scraping yang gagal
- log error tersedia untuk backend dan worker
- data lowongan tidak duplikat
- file CV aman dan hanya bisa diakses user terkait

## 11. Proposed Project Structure

```text
jobhunter-ai/
├── frontend/
│   ├── app/
│   ├── components/
│   ├── lib/
│   └── package.json
│
├── backend/
│   ├── app/
│   ├── routes/
│   └── database/
│
├── worker/
│   ├── scrapers/
│   ├── auto-apply/
│   └── package.json
│
└── docs/
    └── PRD.md
```

## 12. Initial Database Entities

### users

- id
- full_name
- email
- created_at

### cvs

- id
- user_id
- file_url
- file_name
- created_at

### job_search_profiles

- id
- user_id
- keywords
- preferred_location
- remote_only
- visa_sponsorship
- skills
- created_at

### jobs

- id
- source_platform
- source_job_id
- title
- company
- location
- salary_text
- description
- apply_url
- remote_flag
- sponsorship_flag
- scraped_at

### applications

- id
- user_id
- job_id
- status
- cover_letter_text
- applied_at

## 13. API Modules

Backend MVP sebaiknya memiliki modul:

- auth
- profile
- CV management
- job search preferences
- jobs listing
- cover letter generation
- application tracking
- worker webhook atau job ingestion

## 14. Worker Modules

### Scrapers

- seek scraper
- jobstreet scraper
- glints scraper

### Auto Apply

- browser session manager
- form field mapper
- CV uploader
- final review handoff

## 15. Risks and Constraints

- struktur halaman job board bisa berubah sewaktu-waktu
- beberapa platform membatasi automation dan scraping
- auto apply tidak selalu seragam antar platform
- parsing CV dan upload dokumen bisa berbeda tiap situs

Mitigasi:

- mulai dari semi auto apply
- fokus ke platform yang relatif lebih realistis
- desain worker modular agar scraper mudah diperbarui

## 16. MVP Delivery Order

Urutan pengerjaan yang disarankan:

1. `docs/PRD.md`
2. scaffold project structure
3. frontend dashboard dasar
4. integrasi Supabase auth dan database
5. jobs table dan job listing UI
6. worker scraping untuk 1 platform dulu
7. cover letter draft generator
8. semi auto apply flow

## 17. Recommended Phase 1 Build Target

Fokus implementasi paling aman:

- frontend dashboard
- Supabase auth
- CV upload
- keyword input
- scraper untuk 1 platform dahulu, idealnya Seek Australia
- job listing + filter

Semi auto apply bisa masuk setelah listing pipeline stabil.

## 18. Success Criteria for MVP

MVP dianggap berhasil jika user bisa:

- login ke dashboard
- upload CV
- menyimpan preferensi keyword job
- melihat hasil scrape lowongan dari minimal 1 platform
- memfilter lowongan relevan
- membuka flow semi auto apply dengan review akhir manual

## 19. Open Decisions

Keputusan yang masih perlu dikunci:

- backend final: Laravel atau Node.js
- AI provider untuk cover letter generation
- hosting worker: VPS, Railway, atau Render
- apakah job scraping dijalankan via queue, cron, atau trigger manual

## 20. Next Step

Langkah setelah dokumen ini:

1. scaffold folder `frontend`, `backend`, dan `worker`
2. tentukan backend final
3. setup frontend Next.js
4. setup project Supabase
5. buat schema database awal
