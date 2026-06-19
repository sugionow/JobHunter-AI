export type Language = "id" | "en";

export const languageLabels: Record<Language, string> = {
  id: "Bahasa Indonesia",
  en: "English",
};

export const translations = {
  en: {
    metaTitle: "JobHunter AI",
    metaDescription: "Dashboard MVP for job scraping and semi auto apply workflows.",
    common: {
      appName: "JobHunter AI",
      language: "Language",
      indonesian: "Indonesia",
      english: "English",
      notAvailable: "N/A",
      unknownJob: "Unknown job",
      unknownRole: "Unknown role",
      unknownCompany: "Unknown company",
      loading: "Loading...",
    },
    landing: {
      proofStats: [
        { value: "1 workspace", label: "for jobs, drafts, and prep" },
        { value: "4 steps", label: "from discovery to final submit" },
        { value: "Semi-auto", label: "manual final click by design" },
      ],
      featureCards: [
        {
          title: "Track every role in one pipeline",
          description:
            "Save jobs into a structured workspace, move them across stages, and keep the shortlist organized.",
        },
        {
          title: "Write faster with guided drafts",
          description:
            "Generate a cover letter baseline from the role and your profile, then tailor the final message before applying.",
        },
        {
          title: "Stay safe with manual handoff",
          description:
            "The product speeds up the prep work but still keeps the final apply action in human hands.",
        },
      ],
      workflow: [
        {
          step: "01",
          title: "Search profile",
          description:
            "Set keywords, locations, remote preference, and sponsorship filters.",
        },
        {
          step: "02",
          title: "Jobs feed",
          description:
            "Review scraper results in a clean workspace and save the strongest matches.",
        },
        {
          step: "03",
          title: "Application prep",
          description:
            "Draft a cover letter, choose a CV, and move each role into ready-to-apply.",
        },
        {
          step: "04",
          title: "Final submit",
          description:
            "Open the apply page and keep the last click manual for a safer workflow.",
        },
      ],
      previewRows: [
        {
          role: "Backend Developer",
          company: "Koala Cloud Labs",
          stage: "Reviewing",
          badge: "Remote",
        },
        {
          role: "Laravel Developer",
          company: "Tasman Product Studio",
          stage: "Ready to apply",
          badge: "Sponsorship",
        },
        {
          role: "Software Engineer",
          company: "Southern Cross Systems",
          stage: "Saved",
          badge: "Tracked",
        },
      ],
      workspacePanels: [
        {
          title: "Dashboard overview",
          copy: "High-level metrics, auth state, and quick status cards for the whole pipeline.",
        },
        {
          title: "Jobs workspace",
          copy: "A familiar admin-style table for filtering roles, opening apply URLs, and saving jobs into the tracker.",
        },
        {
          title: "Application prep",
          copy: "CV selection, draft editing, and readiness checklist before the final manual submit.",
        },
      ],
      tagline: "Job search workspace with semi-auto apply prep",
      navFeatures: "Features",
      navWorkflow: "Workflow",
      navWorkspace: "Workspace",
      openDashboard: "Open dashboard",
      heroBadge: "Search smarter. Apply safer.",
      heroTitle:
        "One product for finding roles, managing your shortlist, and preparing the last step before you apply.",
      heroDescription:
        "JobHunter AI helps you move from scraped jobs to ready-to-apply applications in a cleaner workflow. It combines a landing-page product experience with a practical admin-style workspace behind it.",
      startAuth: "Start with auth",
      previewWorkspace: "Preview workspace",
      productPreview: "Product preview",
      dashboardOverview: "Dashboard overview",
      liveWorkspaceStyle: "Live workspace style",
      jobsLoaded: "Jobs loaded",
      applications: "Applications",
      readyToApply: "Ready to apply",
      jobsAndPipeline: "Jobs and application pipeline",
      applyPrepReady: "Apply prep ready",
      coverLetterDraft: "Cover letter draft",
      coverLetterDraftCopy:
        "Generate a baseline from the job and your saved profile, then tailor before the final handoff.",
      cvSelection: "CV selection",
      cvSelectionCopy:
        "Keep a primary CV ready and attach the right file before you open the external apply page.",
      productFeature: "Product feature",
      workflowEyebrow: "Workflow",
      workflowTitle: "A clearer path from job discovery to ready-to-apply.",
      workflowDescription:
        "The product is designed to feel linear and controlled. You gather opportunities, review them in a workspace, prepare documents, and then hand off the final submission to yourself.",
      workspaceOverview: "Workspace overview",
      workspaceTitle: "The dashboard is where the real work happens.",
      whyApproach: "Why this approach",
      whyTitle: "Product-led landing page, practical admin-style workspace.",
      whyCopyOne:
        "The public landing page explains the value clearly, like a SaaS product. Behind it, the dashboard keeps the experience grounded in tables, forms, and pipeline actions that feel familiar.",
      whyCopyTwo:
        "That combination makes the app easier to trust: it looks like a product from the front and works like a real tool once the user gets inside.",
      openWorkspace: "Open workspace",
      connectAuth: "Connect auth",
    },
    authPage: {
      badge: "Supabase Auth Setup",
      eyebrow: "Authentication entry point",
      title: "Sign in to manage job searches, CV uploads, and semi auto apply.",
      description:
        "This starter page connects the frontend to Supabase Auth using the public URL and anon key from your environment variables. Once the project is linked, we can extend this into protected routes and real profile onboarding.",
      features: [
        "Email/password sign in",
        "Email-based account creation",
        "Redirect to the protected dashboard after login",
      ],
    },
    authPanel: {
      signIn: "Sign in",
      createAccount: "Create account",
      fullName: "Full name",
      fullNamePlaceholder: "Sugiono",
      email: "Email",
      emailPlaceholder: "you@example.com",
      password: "Password",
      passwordPlaceholder: "Minimum 6 characters",
      connecting: "Connecting...",
      defaultFeedback:
        "Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY in frontend/.env.local before testing auth.",
      successSignup:
        "Account created. Check your inbox if email confirmation is enabled in Supabase.",
      genericError: "Something went wrong while connecting to Supabase.",
    },
    dashboard: {
      navSections: [
        {
          label: "General",
          items: [
            { title: "Overview", detail: "Metrics and auth", glyph: "OV", active: true },
            { title: "Jobs", detail: "Feed and filters", glyph: "JB" },
            { title: "Applications", detail: "Pipeline tracking", glyph: "AP" },
          ],
        },
        {
          label: "Setup",
          items: [
            { title: "Profile", detail: "Candidate basics", glyph: "PF" },
            { title: "Search Profiles", detail: "Keywords and locations", glyph: "SP" },
            { title: "CV Library", detail: "Resume storage", glyph: "CV" },
          ],
        },
        {
          label: "Preparation",
          items: [
            { title: "Cover Letters", detail: "Draft workspace", glyph: "CL" },
            { title: "Apply Prep", detail: "Final checks", glyph: "PR" },
          ],
        },
      ],
      summaryStats: [
        { label: "Source coverage", value: "Seek + Mock", hint: "Worker pipeline active" },
        { label: "Apply model", value: "Semi-automatic", hint: "Human keeps last click" },
        { label: "Hiring market", value: "Australia", hint: "Primary target region" },
        { label: "Workspace style", value: "Admin-first", hint: "shadcn-inspired structure" },
      ],
      adminWorkspace: "Admin workspace",
      currentRollout: "Current rollout",
      rolloutFocus:
        "Focus on admin-grade workflow clarity before adding more automation.",
      rolloutItems: [
        "Worker writes jobs into Supabase",
        "Dashboard tracks roles end to end",
        "Final submit remains manual by design",
      ],
      breadcrumb: "Dashboard / Job pipeline",
      title: "Manage sourcing, tracking, and application prep in one place.",
      searchPlaceholder: "Search jobs, companies, or stages",
      authSettings: "Auth settings",
      runWorkflow: "Run workflow",
      authRequired: "Protected workspace",
      redirectingAuth: "Checking your session and redirecting to sign in.",
    },
    sessionOverview: {
      eyebrow: "Session overview",
      title: "Keep the core workspace status visible at a glance",
      badge: "Live metrics",
      metrics: [
        { label: "Jobs loaded", hint: "Rows available in jobs feed" },
        { label: "Search profiles", hint: "Saved targeting presets" },
        { label: "Tracked applications", hint: "Roles already in your pipeline" },
      ],
      authState: "Current auth state",
      signedInAs: "Signed in as",
      noSession: "No active browser session detected yet",
      defaultFeedback:
        "Use the auth page first, then return here to manage profiles, jobs, and applications in one workspace.",
      setupReference: "Setup reference: docs/SUPABASE_SETUP.md",
      signOut: "Sign out",
      signingOut: "Signing out...",
      missingEnv:
        "Missing Supabase environment variables. Fill frontend/.env.local first, then restart the dev server.",
      loadEnv:
        "Add values in frontend/.env.local, then follow docs/SUPABASE_SETUP.md to enable real dashboard data.",
    },
    profileSetup: {
      eyebrow: "Profile setup",
      title: "Save the basics your job search workflow needs",
      badge: "Table: profiles",
      fullName: "Full name",
      fullNamePlaceholder: "Sugiono",
      targetCountry: "Target country",
      targetCountryPlaceholder: "Australia",
      saveProfile: "Save profile",
      saving: "Saving...",
      saved: "Profile saved to Supabase.",
      missingEnv:
        "Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY to enable profile setup.",
      signInFirst: "Sign in first to initialize your profile.",
      signInAndConfigure: "Sign in and configure Supabase first.",
      defaultFeedback:
        "The first authenticated visit bootstraps a profiles row automatically using the Supabase user id.",
      snapshot: "Current profile snapshot",
      noName: "No full name saved yet",
      targetCountryValue: "Target country",
      notSet: "Not set",
    },
    searchProfile: {
      eyebrow: "Job search profile",
      title: "Save the keywords your scraper should care about",
      badge: "Last 5 profiles",
      defaults: {
        title: "Backend Developer",
        keywords: "backend developer, laravel developer",
        locations: "Australia, Remote",
        skills: "Laravel, PHP, React",
      },
      formTitle: "Title",
      keywords: "Keywords",
      preferredLocations: "Preferred locations",
      skills: "Skills",
      remoteOnly: "Remote only",
      visaSponsorship: "Visa sponsorship",
      keywordsPlaceholder: "backend developer, laravel developer",
      locationsPlaceholder: "Australia, Remote",
      skillsPlaceholder: "Laravel, PHP, React",
      saveSearchProfile: "Save search profile",
      saving: "Saving...",
      saved: "Search profile saved to Supabase.",
      missingEnv:
        "Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY to enable search profile storage.",
      missingEnvSubmit:
        "Missing Supabase environment variables. Add them in frontend/.env.local first.",
      signInFirst: "Sign in first to save job search profiles.",
      signInFirstSubmit: "Sign in first before saving search profiles.",
      defaultFeedback:
        "Once connected to a real Supabase project, this form writes directly to public.job_search_profiles.",
      empty: "No saved profiles yet.",
      keywordsLabel: "Keywords",
      locationsLabel: "Locations",
    },
    cvUpload: {
      eyebrow: "CV management",
      title: "Upload the resume files you want ready for semi auto apply",
      badge: "Bucket: cv-uploads",
      resumeFile: "Resume file",
      uploadCv: "Upload CV",
      uploading: "Uploading...",
      defaultFeedback:
        "Files are stored under the current user's folder in Supabase Storage and mirrored in public.cvs.",
      empty: "No CV uploaded yet.",
      primary: "Primary",
      primaryCv: "Primary CV",
      makePrimary: "Make primary",
      uploaded: "CV uploaded and saved to Supabase.",
      updated: "Primary CV updated.",
      unknownSize: "Unknown size",
      missingEnv:
        "Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY to enable CV uploads.",
      signInFirst: "Sign in first to upload and manage CV files.",
      missingEnvSubmit:
        "Missing Supabase environment variables. Add them in frontend/.env.local first.",
      signInBeforeUpload: "Sign in first before uploading a CV.",
      chooseFile: "Choose a CV file before uploading.",
      unsupportedFile: "Only PDF, DOC, and DOCX files are supported for now.",
    },
    jobsFeed: {
      eyebrow: "Jobs feed",
      title: "Review fresh listings in a familiar admin-style jobs table",
      badge: "Table: jobs",
      defaultFeedback:
        "This panel reads the newest jobs from public.jobs and is ready for worker ingestion.",
      missingEnv:
        "Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY to load scraped jobs from Supabase.",
      signInFirst: "Sign in first to save a job into the tracker.",
      alreadySaved: "This job is already saved in your tracker.",
      saved: "Job saved to application tracker.",
      searchLabel: "Search title or company",
      locationLabel: "Location keyword",
      searchPlaceholder: "Laravel Developer",
      locationPlaceholder: "Australia or Remote",
      remoteOnly: "Remote only",
      sponsorshipOnly: "Sponsorship only",
      showing: "Showing",
      of: "of",
      jobs: "jobs",
      reset: "Reset filters",
      empty:
        "No jobs loaded yet. Once the first scraper run writes into `public.jobs`, the newest roles will show here.",
      emptyFiltered:
        "No jobs match the current filters. Try clearing the location or turning off the strict filters.",
      role: "Role",
      company: "Company",
      location: "Location",
      compensation: "Compensation",
      flags: "Flags",
      scraped: "Scraped",
      actions: "Actions",
      notSpecified: "Not specified",
      notListed: "Not listed",
      remote: "Remote",
      sponsorship: "Sponsorship",
      standard: "Standard",
      openApplyUrl: "Open apply URL",
      tracked: "Tracked",
      saving: "Saving...",
      saveToTracker: "Save to tracker",
    },
    applications: {
      eyebrow: "Application tracker",
      title: "Manage saved roles in a structured pipeline table",
      badge: "Table: applications",
      defaultFeedback:
        "Use the jobs feed to save a role first, then manage its progress here.",
      empty: "No tracked applications yet.",
      role: "Role",
      company: "Company",
      platform: "Platform",
      status: "Status",
      applied: "Applied",
      actions: "Actions",
      notAppliedYet: "Not applied yet",
      locationNotSet: "Location not set",
      updated: "Application status updated.",
      missingEnv:
        "Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY to load application tracking.",
      signInFirst: "Sign in first to track saved and applied jobs.",
      signInAndConfigure: "Sign in and configure Supabase first.",
      openApplyUrl: "Open apply URL",
      statuses: {
        saved: "Saved",
        reviewing: "Reviewing",
        ready_to_apply: "Ready to apply",
        applied: "Applied",
        skipped: "Skipped",
      },
    },
    coverLetter: {
      eyebrow: "Cover letter draft",
      title: "Prepare a reusable draft before the semi auto apply handoff",
      badge: "Field: applications.cover_letter_text",
      defaultFeedback:
        "This starter generates a practical template from the selected job and your saved profile.",
      missingEnv:
        "Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY to enable cover letter drafts.",
      signInFirst: "Sign in first to prepare cover letter drafts.",
      regenerated: "Draft regenerated from the selected job and profile.",
      signInAndConfigure: "Choose an application and configure Supabase first.",
      saved: "Cover letter draft saved to the application tracker.",
      selectApplication: "Select application",
      chooseTracked: "Choose a tracked application",
      selectedRole: "Selected role",
      noSelection: "No application selected",
      chooseFromList: "Choose an application from the list",
      notesLabel: "Notes for tailoring",
      notesPlaceholder:
        "Mention projects, stack fit, relocation intent, or why this company stands out.",
      regenerate: "Regenerate template",
      saveDraft: "Save draft",
      saving: "Saving...",
      draftText: "Draft text",
      draftPlaceholder: "Your generated cover letter draft will appear here.",
      draftFallbackName: "Hiring Team",
      draftFallbackCountry: "your market",
      draft: {
        greeting: "Dear {company} Hiring Team,",
        intro:
          "I am excited to apply for the {role} opportunity at {company}. My current job search is focused on {targetCountry}, and I am especially interested in teams building reliable digital products with strong engineering ownership.",
        body:
          "I bring hands-on experience across backend development, product delivery, and cross-functional collaboration. I am particularly motivated by roles where I can contribute to implementation quality, improve systems over time, and support fast-moving teams with practical problem solving.",
        closing:
          "What attracts me to this opportunity is the chance to contribute to {company} while continuing to grow through real product challenges. I would welcome the opportunity to discuss how my background and working style could support your team.",
        thanks: "Thank you for your time and consideration.",
        regards: "Best regards,",
      },
    },
    applyPrep: {
      eyebrow: "Apply prep",
      title: "Finalize CV choice and review checks before the last submit click",
      badge: "Semi-auto handoff",
      defaultFeedback:
        "This panel prepares a tracked application for the manual final-submit stage.",
      missingEnv:
        "Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY to enable apply prep.",
      signInFirst: "Sign in first to prepare applications for manual submit.",
      chooseAndConfigure: "Choose an application and configure Supabase first.",
      chooseCv: "Select a CV before marking this application ready.",
      finishChecklist: "Finish the prep checklist before marking this ready.",
      markedReady: "Application marked ready for the final manual apply step.",
      selectApplication: "Select application",
      chooseReviewing: "Choose a reviewing application",
      primaryCv: "Primary CV for this apply",
      chooseCvOption: "Choose a CV",
      primarySuffix: "Primary",
      selectedRole: "Selected role",
      noSelection: "No application selected",
      chooseFromList: "Choose an application from the list",
      currentStatus: "Current status",
      readinessChecklist: "Readiness checklist",
      cvReady: "CV has been reviewed for this role",
      coverLetterReady: "Cover letter draft has been tailored",
      profileReviewed: "Profile and relocation details look correct",
      updating: "Updating...",
      markReady: "Mark ready to apply",
      openApplyPage: "Open apply page",
    },
  },
  id: {
    metaTitle: "JobHunter AI",
      metaDescription: "MVP dasbor untuk scraping lowongan dan alur semi-otomatis sebelum melamar.",
    common: {
      appName: "JobHunter AI",
      language: "Bahasa",
      indonesian: "Indonesia",
      english: "Inggris",
      notAvailable: "Tidak tersedia",
      unknownJob: "Lowongan tidak dikenal",
      unknownRole: "Posisi tidak dikenal",
      unknownCompany: "Perusahaan tidak dikenal",
      loading: "Memuat...",
    },
    landing: {
      proofStats: [
        { value: "1 workspace", label: "untuk lowongan, draft, dan persiapan" },
        { value: "4 langkah", label: "dari pencarian sampai submit akhir" },
        { value: "Semi-otomatis", label: "klik terakhir tetap manual" },
      ],
      featureCards: [
        {
          title: "Lacak setiap posisi dalam satu alur",
          description:
            "Simpan lowongan ke workspace yang rapi, pindahkan antar tahap, dan kelola shortlist dengan lebih gampang.",
        },
        {
          title: "Menulis lebih cepat dengan draft terpandu",
          description:
            "Buat draft surat lamaran dari posisi dan profilmu, lalu rapikan versi finalnya sebelum melamar.",
        },
        {
          title: "Tetap aman dengan handoff manual",
          description:
            "Produk ini bikin proses persiapan lebih cepat, tapi langkah melamar terakhir tetap di tangan kamu.",
        },
      ],
      workflow: [
        {
          step: "01",
          title: "Profil pencarian",
          description: "Atur kata kunci, lokasi, preferensi kerja jarak jauh, dan filter sponsor visa.",
        },
        {
          step: "02",
          title: "Feed lowongan",
          description:
            "Tinjau hasil scraper di workspace yang rapi dan simpan peluang terbaik.",
        },
        {
          step: "03",
          title: "Persiapan lamaran",
          description:
            "Buat draft surat lamaran, pilih CV, dan pindahkan tiap posisi ke status siap melamar.",
        },
        {
          step: "04",
          title: "Submit akhir",
          description:
            "Buka halaman lamaran dan biarkan klik terakhir tetap manual biar lebih aman.",
        },
      ],
      previewRows: [
        {
          role: "Backend Developer",
          company: "Koala Cloud Labs",
          stage: "Sedang ditinjau",
          badge: "Jarak jauh",
        },
        {
          role: "Laravel Developer",
          company: "Tasman Product Studio",
          stage: "Siap melamar",
          badge: "Sponsor visa",
        },
        {
          role: "Software Engineer",
          company: "Southern Cross Systems",
          stage: "Disimpan",
          badge: "Terlacak",
        },
      ],
      workspacePanels: [
        {
          title: "Ringkasan dashboard",
          copy: "Metrik utama, status login, dan kartu status cepat untuk seluruh pipeline.",
        },
        {
          title: "Workspace lowongan",
          copy: "Tabel bergaya admin yang familiar untuk memfilter posisi, membuka URL lamaran, dan menyimpan lowongan ke tracker.",
        },
        {
          title: "Persiapan lamaran",
          copy: "Pemilihan CV, edit draft, dan checklist kesiapan sebelum submit manual terakhir.",
        },
      ],
      tagline: "Workspace pencarian kerja dengan persiapan lamaran semi-otomatis",
      navFeatures: "Fitur",
      navWorkflow: "Alur",
      navWorkspace: "Workspace",
      openDashboard: "Buka Dashboard",
      heroBadge: "Cari lebih pintar. Lamar lebih aman.",
      heroTitle:
        "Satu produk untuk mencari posisi, mengelola shortlist, dan menyiapkan langkah terakhir sebelum kamu melamar.",
      heroDescription:
        "JobHunter AI membantumu bergerak dari hasil scraping lowongan ke lamaran yang siap dikirim dengan alur yang lebih rapi. Aplikasi ini menggabungkan pengalaman landing page ala produk dengan workspace praktis bergaya admin di baliknya.",
      startAuth: "Mulai dari Login",
      previewWorkspace: "Lihat Workspace",
      productPreview: "Pratinjau produk",
      dashboardOverview: "Ringkasan dashboard",
      liveWorkspaceStyle: "Tampilan workspace aktif",
      jobsLoaded: "Lowongan dimuat",
      applications: "Lamaran",
      readyToApply: "Siap melamar",
      jobsAndPipeline: "Lowongan dan pipeline lamaran",
      applyPrepReady: "Persiapan lamaran siap",
      coverLetterDraft: "Draft surat lamaran",
      coverLetterDraftCopy:
        "Buat draft awal dari lowongan dan profil tersimpanmu, lalu sesuaikan sebelum handoff terakhir.",
      cvSelection: "Pemilihan CV",
      cvSelectionCopy:
        "Siapkan CV utama dan lampirkan file yang tepat sebelum membuka halaman lamaran eksternal.",
      productFeature: "Fitur produk",
      workflowEyebrow: "Alur kerja",
      workflowTitle: "Alur yang lebih jelas dari menemukan lowongan sampai siap melamar.",
      workflowDescription:
        "Produk ini dirancang supaya terasa linear dan tetap terkontrol. Kamu mengumpulkan peluang, meninjaunya di workspace, menyiapkan dokumen, lalu kirim finalnya sendiri.",
      workspaceOverview: "Ringkasan workspace",
      workspaceTitle: "Dashboard adalah tempat pekerjaan utamanya berjalan.",
      whyApproach: "Kenapa pendekatan ini",
      whyTitle: "Landing page ala produk, workspace praktis bergaya admin.",
      whyCopyOne:
        "Landing page publik menjelaskan value dengan jelas seperti produk SaaS. Di baliknya, dashboard menjaga pengalaman tetap membumi lewat tabel, form, dan aksi pipeline yang terasa familiar.",
      whyCopyTwo:
        "Kombinasi itu membuat aplikasi lebih mudah dipercaya: tampil seperti produk dari depan dan bekerja seperti tool nyata saat pengguna masuk ke dalamnya.",
      openWorkspace: "Buka Workspace",
      connectAuth: "Hubungkan Login",
    },
    authPage: {
      badge: "Setup Login Supabase",
      eyebrow: "Titik masuk autentikasi",
      title: "Masuk untuk mengelola pencarian kerja, upload CV, dan lamaran semi-otomatis.",
      description:
        "Halaman awal ini menghubungkan frontend ke Supabase Auth menggunakan public URL dan anon key dari environment variable-mu. Setelah project terhubung, kita bisa lanjut ke protected route dan onboarding profil yang benar-benar kepakai.",
      features: [
        "Masuk dengan email/password",
        "Buat akun lewat email",
        "Masuk ke dashboard setelah login",
      ],
    },
    authPanel: {
      signIn: "Masuk",
      createAccount: "Buat akun",
      fullName: "Nama lengkap",
      fullNamePlaceholder: "Sugiono",
      email: "Email",
      emailPlaceholder: "you@example.com",
      password: "Kata sandi",
      passwordPlaceholder: "Minimal 6 karakter",
      connecting: "Menghubungkan...",
      defaultFeedback:
        "Atur NEXT_PUBLIC_SUPABASE_URL dan NEXT_PUBLIC_SUPABASE_ANON_KEY di frontend/.env.local sebelum mengetes auth.",
      successSignup:
        "Akun berhasil dibuat. Cek inbox jika konfirmasi email diaktifkan di Supabase.",
      genericError: "Terjadi masalah saat menghubungkan ke Supabase.",
    },
    dashboard: {
      navSections: [
        {
          label: "Umum",
          items: [
            { title: "Ringkasan", detail: "Metrik dan login", glyph: "OV", active: true },
            { title: "Lowongan", detail: "Feed dan filter", glyph: "JB" },
            { title: "Lamaran", detail: "Pelacakan pipeline", glyph: "AP" },
          ],
        },
        {
          label: "Setup",
          items: [
            { title: "Profil", detail: "Dasar kandidat", glyph: "PF" },
            { title: "Profil Pencarian", detail: "Kata kunci dan lokasi", glyph: "SP" },
            { title: "Perpustakaan CV", detail: "Penyimpanan resume", glyph: "CV" },
          ],
        },
        {
          label: "Persiapan",
          items: [
            { title: "Surat Lamaran", detail: "Draft workspace", glyph: "CL" },
            { title: "Persiapan Lamaran", detail: "Pengecekan akhir", glyph: "PR" },
          ],
        },
      ],
      summaryStats: [
        { label: "Cakupan sumber", value: "Seek + Mock", hint: "Pipeline worker aktif" },
        { label: "Model lamaran", value: "Semi-otomatis", hint: "Klik terakhir tetap manusia" },
        { label: "Pasar kerja", value: "Australia", hint: "Wilayah target utama" },
        { label: "Gaya ruang kerja", value: "Fokus admin", hint: "Struktur terinspirasi shadcn" },
      ],
      adminWorkspace: "Workspace admin",
      currentRollout: "Rollout saat ini",
      rolloutFocus:
        "Fokus dulu ke workflow bergaya admin yang jelas sebelum nambah otomatisasi lebih jauh.",
      rolloutItems: [
        "Worker menulis lowongan ke Supabase",
        "Dashboard melacak posisi dari awal sampai akhir",
        "Submit akhir tetap manual sesuai desain",
      ],
      breadcrumb: "Dashboard / Alur pekerjaan",
      title: "Kelola sourcing, tracking, dan persiapan lamaran dalam satu tempat.",
      searchPlaceholder: "Cari lowongan, perusahaan, atau tahap",
      authSettings: "Pengaturan login",
      runWorkflow: "Jalankan alur",
      authRequired: "Workspace terlindungi",
      redirectingAuth: "Sedang memeriksa sesi dan mengarahkan ke halaman masuk.",
    },
    sessionOverview: {
      eyebrow: "Ringkasan sesi",
      title: "Jaga status inti workspace tetap terlihat sekilas",
      badge: "Metrik live",
      metrics: [
        { label: "Lowongan dimuat", hint: "Baris yang tersedia di feed lowongan" },
        { label: "Profil pencarian", hint: "Preset target yang tersimpan" },
        { label: "Lamaran terlacak", hint: "Posisi yang sudah masuk pipeline-mu" },
      ],
      authState: "Status login saat ini",
      signedInAs: "Masuk sebagai",
      noSession: "Belum ada sesi browser aktif terdeteksi",
      defaultFeedback:
        "Pakai halaman login dulu, lalu balik ke sini buat mengelola profil, lowongan, dan lamaran dalam satu workspace.",
      setupReference: "Referensi setup: docs/SUPABASE_SETUP.md",
      signOut: "Keluar",
      signingOut: "Sedang keluar...",
      missingEnv:
        "Environment variable Supabase belum ada. Isi frontend/.env.local dulu, lalu restart dev server.",
      loadEnv:
        "Tambahkan value di frontend/.env.local, lalu ikuti docs/SUPABASE_SETUP.md untuk mengaktifkan data dashboard nyata.",
    },
    profileSetup: {
      eyebrow: "Setup profil",
      title: "Simpan data dasar yang dibutuhkan alur pencarian kerjamu",
      badge: "Tabel: profiles",
      fullName: "Nama lengkap",
      fullNamePlaceholder: "Sugiono",
      targetCountry: "Negara target",
      targetCountryPlaceholder: "Australia",
      saveProfile: "Simpan profil",
      saving: "Menyimpan...",
      saved: "Profil tersimpan ke Supabase.",
      missingEnv:
        "Atur NEXT_PUBLIC_SUPABASE_URL dan NEXT_PUBLIC_SUPABASE_ANON_KEY untuk mengaktifkan setup profil.",
      signInFirst: "Masuk dulu untuk menginisialisasi profilmu.",
      signInAndConfigure: "Masuk dan konfigurasikan Supabase terlebih dahulu.",
      defaultFeedback:
        "Kunjungan autentikasi pertama otomatis membuat baris profiles menggunakan user id Supabase.",
      snapshot: "Snapshot profil saat ini",
      noName: "Belum ada nama lengkap yang disimpan",
      targetCountryValue: "Negara target",
      notSet: "Belum diatur",
    },
    searchProfile: {
      eyebrow: "Profil pencarian kerja",
      title: "Simpan kata kunci yang perlu diprioritaskan scraper",
      badge: "5 profil terakhir",
      defaults: {
        title: "Pengembang Backend",
        keywords: "pengembang backend, pengembang laravel",
        locations: "Australia, Jarak jauh",
        skills: "Laravel, PHP, React",
      },
      formTitle: "Judul",
      keywords: "Kata kunci",
      preferredLocations: "Lokasi pilihan",
      skills: "Skill",
      remoteOnly: "Hanya jarak jauh",
      visaSponsorship: "Sponsor visa",
      keywordsPlaceholder: "pengembang backend, pengembang laravel",
      locationsPlaceholder: "Australia, Jarak jauh",
      skillsPlaceholder: "Laravel, PHP, React",
      saveSearchProfile: "Simpan profil pencarian",
      saving: "Menyimpan...",
      saved: "Profil pencarian tersimpan ke Supabase.",
      missingEnv:
        "Atur NEXT_PUBLIC_SUPABASE_URL dan NEXT_PUBLIC_SUPABASE_ANON_KEY untuk mengaktifkan penyimpanan profil pencarian.",
      missingEnvSubmit:
        "Environment variable Supabase belum ada. Tambahkan dulu di frontend/.env.local.",
      signInFirst: "Masuk dulu untuk menyimpan profil pencarian kerja.",
      signInFirstSubmit: "Masuk dulu sebelum menyimpan profil pencarian.",
      defaultFeedback:
        "Saat terhubung ke project Supabase sungguhan, form ini menulis langsung ke public.job_search_profiles.",
      empty: "Belum ada profil tersimpan.",
      keywordsLabel: "Kata kunci",
      locationsLabel: "Lokasi",
    },
    cvUpload: {
      eyebrow: "Manajemen CV",
      title: "Upload file resume yang ingin kamu siapkan untuk lamaran semi-otomatis",
      badge: "Bucket: cv-uploads",
      resumeFile: "File resume",
      uploadCv: "Upload CV",
      uploading: "Mengunggah...",
      defaultFeedback:
        "File disimpan di folder pengguna saat ini pada Supabase Storage dan dicerminkan ke public.cvs.",
      empty: "Belum ada CV yang diunggah.",
      primary: "Utama",
      primaryCv: "CV utama",
      makePrimary: "Jadikan utama",
      uploaded: "CV berhasil diunggah dan disimpan ke Supabase.",
      updated: "CV utama berhasil diperbarui.",
      unknownSize: "Ukuran tidak diketahui",
      missingEnv:
        "Atur NEXT_PUBLIC_SUPABASE_URL dan NEXT_PUBLIC_SUPABASE_ANON_KEY untuk mengaktifkan upload CV.",
      signInFirst: "Masuk dulu untuk mengunggah dan mengelola file CV.",
      missingEnvSubmit:
        "Environment variable Supabase belum ada. Tambahkan dulu di frontend/.env.local.",
      signInBeforeUpload: "Masuk dulu sebelum mengunggah CV.",
      chooseFile: "Pilih file CV sebelum mengunggah.",
      unsupportedFile: "Saat ini hanya file PDF, DOC, dan DOCX yang didukung.",
    },
    jobsFeed: {
      eyebrow: "Feed lowongan",
      title: "Tinjau lowongan terbaru dalam tabel bergaya admin yang familiar",
      badge: "Tabel: jobs",
      defaultFeedback:
        "Panel ini membaca lowongan terbaru dari public.jobs dan siap dipakai untuk ingestion worker.",
      missingEnv:
        "Atur NEXT_PUBLIC_SUPABASE_URL dan NEXT_PUBLIC_SUPABASE_ANON_KEY untuk memuat hasil scraping dari Supabase.",
      signInFirst: "Masuk dulu untuk menyimpan lowongan ke tracker.",
      alreadySaved: "Lowongan ini sudah tersimpan di tracker-mu.",
      saved: "Lowongan berhasil disimpan ke tracker lamaran.",
      searchLabel: "Cari judul atau perusahaan",
      locationLabel: "Kata kunci lokasi",
      searchPlaceholder: "Laravel Developer",
      locationPlaceholder: "Australia atau Jarak jauh",
      remoteOnly: "Hanya jarak jauh",
      sponsorshipOnly: "Hanya sponsor visa",
      showing: "Menampilkan",
      of: "dari",
      jobs: "lowongan",
      reset: "Atur ulang filter",
      empty:
        "Belum ada lowongan dimuat. Setelah scraper pertama menulis ke `public.jobs`, posisi terbaru akan muncul di sini.",
      emptyFiltered:
        "Tidak ada lowongan yang cocok dengan filter saat ini. Coba hapus filter lokasi atau matikan filter yang terlalu ketat.",
      role: "Posisi",
      company: "Perusahaan",
      location: "Lokasi",
      compensation: "Kompensasi",
      flags: "Label",
      scraped: "Di-scrape",
      actions: "Aksi",
      notSpecified: "Belum ditentukan",
      notListed: "Tidak dicantumkan",
      remote: "Jarak jauh",
      sponsorship: "Sponsor visa",
      standard: "Standar",
      openApplyUrl: "Buka URL lamaran",
      tracked: "Terlacak",
      saving: "Menyimpan...",
      saveToTracker: "Simpan ke tracker",
    },
    applications: {
      eyebrow: "Tracker lamaran",
      title: "Kelola posisi tersimpan dalam tabel pipeline yang terstruktur",
      badge: "Tabel: applications",
      defaultFeedback:
        "Gunakan feed lowongan untuk menyimpan posisi terlebih dahulu, lalu kelola progresnya di sini.",
      empty: "Belum ada lamaran yang terlacak.",
      role: "Posisi",
      company: "Perusahaan",
      platform: "Platform",
      status: "Status",
      applied: "Dilamar",
      actions: "Aksi",
      notAppliedYet: "Belum dilamar",
      locationNotSet: "Lokasi belum diatur",
      updated: "Status lamaran berhasil diperbarui.",
      missingEnv:
        "Atur NEXT_PUBLIC_SUPABASE_URL dan NEXT_PUBLIC_SUPABASE_ANON_KEY untuk memuat pelacakan lamaran.",
      signInFirst: "Masuk dulu untuk melacak lowongan tersimpan dan yang sudah dilamar.",
      signInAndConfigure: "Masuk dan konfigurasikan Supabase terlebih dahulu.",
      openApplyUrl: "Buka URL lamaran",
      statuses: {
        saved: "Disimpan",
        reviewing: "Sedang ditinjau",
        ready_to_apply: "Siap melamar",
        applied: "Sudah dilamar",
        skipped: "Dilewati",
      },
    },
    coverLetter: {
      eyebrow: "Draft surat lamaran",
      title: "Siapkan draft yang bisa dipakai ulang sebelum handoff lamaran semi-otomatis",
      badge: "Field: applications.cover_letter_text",
      defaultFeedback:
        "Starter ini membuat template praktis dari lowongan yang dipilih dan profil tersimpanmu.",
      missingEnv:
        "Atur NEXT_PUBLIC_SUPABASE_URL dan NEXT_PUBLIC_SUPABASE_ANON_KEY untuk mengaktifkan draft surat lamaran.",
      signInFirst: "Masuk dulu untuk menyiapkan draft surat lamaran.",
      regenerated: "Draft dibuat ulang dari lowongan dan profil yang dipilih.",
      signInAndConfigure: "Pilih lamaran dan konfigurasikan Supabase terlebih dahulu.",
      saved: "Draft surat lamaran tersimpan ke tracker lamaran.",
      selectApplication: "Pilih lamaran",
      chooseTracked: "Pilih lamaran yang sudah terlacak",
      selectedRole: "Posisi terpilih",
      noSelection: "Belum ada lamaran dipilih",
      chooseFromList: "Pilih lamaran dari daftar",
      notesLabel: "Catatan penyesuaian",
      notesPlaceholder:
        "Sebutkan proyek, kecocokan stack, niat relokasi, atau alasan perusahaan ini terasa menarik buatmu.",
      regenerate: "Buat ulang template",
      saveDraft: "Simpan draft",
      saving: "Menyimpan...",
      draftText: "Teks draft",
      draftPlaceholder: "Draft surat lamaran yang dihasilkan akan muncul di sini.",
      draftFallbackName: "Tim Rekrutmen",
      draftFallbackCountry: "pasar target Anda",
      draft: {
        greeting: "Yth. Tim Rekrutmen {company},",
        intro:
          "Saya antusias melamar posisi {role} di {company}. Fokus pencarian kerja saya saat ini adalah {targetCountry}, dan saya sangat tertarik pada tim yang membangun produk digital andal dengan ownership engineering yang kuat.",
        body:
          "Saya memiliki pengalaman langsung dalam pengembangan backend, delivery produk, dan kolaborasi lintas fungsi. Saya sangat termotivasi oleh peran yang memungkinkan saya berkontribusi pada kualitas implementasi, meningkatkan sistem seiring waktu, dan mendukung tim yang bergerak cepat dengan pemecahan masalah yang praktis.",
        closing:
          "Hal yang paling menarik dari kesempatan ini adalah peluang untuk berkontribusi di {company} sambil terus berkembang melalui tantangan produk yang nyata. Saya akan senang berdiskusi bagaimana latar belakang dan cara kerja saya dapat mendukung tim Anda.",
        thanks: "Terima kasih atas waktu dan perhatiannya.",
        regards: "Hormat saya,",
      },
    },
    applyPrep: {
      eyebrow: "Persiapan lamaran",
      title: "Finalisasi pilihan CV dan cek kesiapan sebelum klik submit terakhir",
      badge: "Handoff semi-otomatis",
      defaultFeedback:
        "Panel ini menyiapkan lamaran terlacak untuk tahap submit akhir yang masih manual.",
      missingEnv:
        "Atur NEXT_PUBLIC_SUPABASE_URL dan NEXT_PUBLIC_SUPABASE_ANON_KEY untuk mengaktifkan persiapan lamaran.",
      signInFirst: "Masuk dulu untuk menyiapkan lamaran sebelum submit manual.",
      chooseAndConfigure: "Pilih lamaran dan konfigurasikan Supabase terlebih dahulu.",
      chooseCv: "Pilih CV sebelum menandai lamaran ini siap.",
      finishChecklist: "Selesaikan checklist persiapan sebelum menandai siap.",
      markedReady: "Lamaran ditandai siap untuk langkah lamaran manual terakhir.",
      selectApplication: "Pilih lamaran",
      chooseReviewing: "Pilih lamaran yang sedang ditinjau",
      primaryCv: "CV utama untuk lamaran ini",
      chooseCvOption: "Pilih CV",
      primarySuffix: "Utama",
      selectedRole: "Posisi terpilih",
      noSelection: "Belum ada lamaran dipilih",
      chooseFromList: "Pilih lamaran dari daftar",
      currentStatus: "Status saat ini",
      readinessChecklist: "Checklist kesiapan",
      cvReady: "CV sudah ditinjau untuk posisi ini",
      coverLetterReady: "Draft surat lamaran sudah disesuaikan",
      profileReviewed: "Profil dan detail relokasi sudah benar",
      updating: "Memperbarui...",
      markReady: "Tandai siap melamar",
      openApplyPage: "Buka halaman lamaran",
    },
  },
} as const;

export function getTranslations(language: Language) {
  return translations[language];
}

export function resolveLanguage(input: string | null | undefined): Language {
  if (!input) {
    return "id";
  }

  const normalized = input.toLowerCase();

  if (normalized.startsWith("id")) {
    return "id";
  }

  if (normalized.startsWith("en")) {
    return "en";
  }

  return "id";
}
