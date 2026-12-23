import pentestReportPdf from "@/imports/Pentest_Report_PTVulnapp_LeonardJonathanSaputra.pdf";
import miniSocReportPdf from "@/imports/Dokumentasi_Mini_Lab_SOC_LeonardJonathanSaputra.pdf";
import miniSocDiagram from "@/imports/MiniSocArchitecture.webp";
import honeypotPreview from "@/imports/GambarHoneyPot.webp";
import churchWebsitePreview from "@/imports/ChurchWebsite.webp";
import taskManagerPreview from "@/imports/ManajemenTugasKuliah.webp";
import etiketCepatPreview from "@/imports/EtiketCepat.webp";
import vibeLatchPreview from "@/imports/VibeLatch.webp";
import invenioPortalImg from "@/imports/invenio/01_Portal_Publik_Katalog.webp";
import invenioDashboardImg from "@/imports/invenio/02a_Admin_Kantor_Dashboard.webp";
import invenioApprovalImg from "@/imports/invenio/02b_Admin_Kantor_Approval.webp";
import invenioWarehouseImg from "@/imports/invenio/03_Admin_Gudang_Serah_Terima.webp";
import invenioAnalyticsImg from "@/imports/invenio/04_Laporan_Analitik_CSV.webp";
import awsCloudFoundationsWebp from "@/imports/certificates/cloudfoundations.webp";
import ccnaIntroductionWebp from "@/imports/certificates/CCNA.webp";
import databaseDesignWebp from "@/imports/certificates/database-design-english.webp";
import itEssentialsWebp from "@/imports/certificates/ITessen.webp";
import industrialIotEnergyWebp from "@/imports/certificates/industrial-iot-energy.webp";
import redHatWebp from "@/imports/certificates/redhat.webp";
import operatingSystemWebp from "@/imports/certificates/Sistemoperasi.webp";
import sifLogo from "@/imports/LogoSIF26.svg";
import type {
  BlogPost,
  CapabilityGroup,
  Credential,
  CredentialCategory,
  Language,
  LocalizedList,
  LocalizedText,
  ProjectCaseStudy,
  ProjectCategory,
  RepoHighlight,
} from "../types";

export const siteConfig = {
  name: "Leonard Jonathan Saputra",
  brand: "Yon",
  domain: "https://www.leonnrealm.my.id",
  roleTitle: {
    id: "Full-Stack Web Developer & Security-Focused Engineer",
    en: "Full-Stack Web Developer & Security-Focused Engineer",
  } satisfies LocalizedText,
  location: {
    id: "Surakarta, Indonesia (UTC+7)",
    en: "Surakarta, Indonesia (UTC+7)",
  } satisfies LocalizedText,
  sidebarBio: {
    id: "Membangun aplikasi web full-stack siap produksi dan infrastruktur keamanan praktis dari Surakarta, Indonesia.",
    en: "Building production-ready full-stack web applications and practical security infrastructure from Surakarta, Indonesia.",
  } satisfies LocalizedText,
  aboutParagraphs: {
    id: [
      "Saya Leonard Jonathan Saputra, mahasiswa D3 Teknik Informatika Universitas Sebelas Maret (UNS) dengan ketertarikan utama pada Cloud Security Engineering dan pengembangan sistem yang aman sejak tahap arsitektur.",
      "Di sisi rekayasa perangkat lunak, saya membangun aplikasi web full-stack menggunakan ekosistem Laravel (Inertia.js + React) maupun Next.js/Node.js dengan PostgreSQL. Di sisi keamanan, saya menerapkan pendekatan ofensif dan defensif secara langsung: mengoperasikan Hybrid Mini SOC (Grafana Loki, CrowdSec IPS, Tailscale ACL) di Proxmox VE dan VPS publik, mengembangkan deception honeypot berbasis Node.js, serta melakukan grey-box web penetration testing yang disertai rekomendasi perbaikan teknis untuk tim developer.",
    ],
    en: [
      "I am Leonard Jonathan Saputra, an Informatics Engineering student at Universitas Sebelas Maret (UNS) with a primary focus on Cloud Security Engineering and secure-by-design system architecture.",
      "On the software engineering side, I build full-stack web applications across both the Laravel (Inertia.js + React) and Next.js/Node.js ecosystems with PostgreSQL. On the security side, I apply offensive and defensive practices directly: operating a Hybrid Mini SOC (Grafana Loki, CrowdSec IPS, Tailscale ACL) across Proxmox VE and public VPS environments, developing Node.js deception honeypots, and conducting grey-box web penetration tests with actionable remediation for development teams.",
    ],
  } satisfies LocalizedList,
  email: "leonardjhth091@gmail.com",
  github: "https://github.com/lelyonn",
  githubHandle: "@lelyonn",
  linkedin: "https://www.linkedin.com/in/leonard-jonathan-s-a7a113324/",
  linkedinHandle: "leonard-jonathan-s",
  // Letakkan PDF CV ramah-ATS di public/CV_Leonard_Jonathan_Saputra.pdf lalu ubah resumeAvailable ke true
  resumeHref: "/CV_Leonard_Jonathan_Saputra.pdf",
  resumeAvailable: true,
};

export const uiCopy: Record<
  Language,
  {
    nav: {
      about: string;
      projects: string;
      credentials: string;
      writing: string;
    };
    navShort: {
      about: string;
      projects: string;
      credentials: string;
      writing: string;
    };
    backShort: string;
    showAllProjects: string;
    showLessProjects: string;
    copyEmail: string;
    emailCopied: string;
    downloadCv: string;
    comingSoon: string;
    all: string;
    resetFilter: string;
    noProjectsMatch: string;
    noCertificatesMatch: string;
    filterProjectsAria: string;
    filterCredentialsAria: string;
    caseStudy: string;
    code: string;
    live: string;
    pdf: string;
    preview: string;
    openFull: string;
    closePreview: string;
    seeAllCertificates: string;
    credentialsSubtitle: string;
    certificatesPageTitle: string;
    certificatesPageSubtitle: string;
    coreTechnicalStack: string;
    publicGithubRepos: string;
    readWriteup: string;
    fullPdfReport: string;
    backToPortfolio: string;
    backToCredentials: string;
    openLiveApp: string;
    apiProduction: string;
    viewSourceGithub: string;
    privateRepoNote: string;
    readPdfReport: string;
    educationHeading: string;
    closeGallery: string;
    prevImage: string;
    nextImage: string;
    demoAccessLabel: string;
    docStatusLabel: string;
    caseStudySections: {
      problem: string;
      architecture: string;
      security: string;
      tradeoffs: string;
      outcomes: string;
      stackLayers: string;
      verificationMetrics: string;
      gallery: string;
      benchmarks: string;
      modules: string;
    };
    stackTableHeaders: {
      layer: string;
      tech: string;
      host: string;
    };
    tableHeaders: {
      node: string;
      service: string;
      role: string;
      cpu: string;
      memory: string;
    };
    architectureBadge: string;
    docTitleSuffix: string;
  }
> = {
  id: {
    nav: {
      about: "Tentang",
      projects: "Proyek",
      credentials: "Sertifikat & Stack",
      writing: "Tulisan",
    },
    navShort: {
      about: "Tentang",
      projects: "Proyek",
      credentials: "Sertifikat",
      writing: "Tulisan",
    },
    backShort: "Kembali",
    showAllProjects: "Lihat semua proyek",
    showLessProjects: "Tampilkan lebih sedikit",
    copyEmail: "Salin email",
    emailCopied: "Email disalin",
    downloadCv: "Unduh CV",
    comingSoon: "Segera tersedia",
    all: "Semua",
    resetFilter: "Reset filter",
    noProjectsMatch: "Tidak ada proyek yang sesuai filter.",
    noCertificatesMatch: "Tidak ada sertifikat pada kategori ini.",
    filterProjectsAria: "Filter proyek berdasarkan kategori",
    filterCredentialsAria: "Filter sertifikat berdasarkan kategori",
    caseStudy: "Studi kasus",
    code: "Kode",
    live: "Live",
    pdf: "PDF",
    preview: "Pratinjau",
    openFull: "Buka penuh",
    closePreview: "Tutup pratinjau sertifikat",
    seeAllCertificates: "Lihat semua sertifikat",
    credentialsSubtitle: "3 sertifikat utama di bawah ini dipilih sebagai highlight. Klik untuk pratinjau atau buka halaman lengkap.",
    certificatesPageTitle: "Seluruh Sertifikat & Kredensial",
    certificatesPageSubtitle: "Daftar lengkap sertifikat terverifikasi di bidang Cloud, Jaringan, Keamanan, dan Sistem.",
    coreTechnicalStack: "Stack Teknis Utama",
    publicGithubRepos: "Repositori GitHub Publik",
    readWriteup: "Baca writeup",
    fullPdfReport: "Laporan PDF Lengkap",
    backToPortfolio: "Kembali ke portofolio",
    backToCredentials: "Kembali ke portofolio",
    openLiveApp: "Buka Aplikasi Live",
    apiProduction: "API Produksi",
    viewSourceGithub: "Lihat Kode di GitHub",
    privateRepoNote: "Repositori privat (tersedia saat wawancara)",
    readPdfReport: "Baca Laporan PDF",
    educationHeading: "Pendidikan",
    closeGallery: "Tutup galeri",
    prevImage: "Gambar sebelumnya",
    nextImage: "Gambar berikutnya",
    demoAccessLabel: "Akses Demo:",
    docStatusLabel: "Status Dokumentasi:",
    caseStudySections: {
      problem: "01 · Masalah & Konteks",
      architecture: "02 · Arsitektur Sistem & Alur",
      security: "03 · Keamanan & Hardening",
      tradeoffs: "04 · Pertimbangan Rekayasa",
      outcomes: "05 · Hasil Terverifikasi",
      stackLayers: "Arsitektur Cloud 3-Tier",
      verificationMetrics: "Metrik Verifikasi & Pengujian Terukur",
      gallery: "Tangkapan Layar Antarmuka Produksi",
      benchmarks: "Benchmark Resource Terverifikasi (< 4 GB RAM/Node)",
      modules: "Rancangan Praktikum Akademik (5 Modul)",
    },
    stackTableHeaders: {
      layer: "Lapisan",
      tech: "Teknologi",
      host: "Platform Hosting",
    },
    tableHeaders: {
      node: "Node",
      service: "Layanan",
      role: "Peran",
      cpu: "CPU",
      memory: "Memori / Batas",
    },
    architectureBadge: "Arsitektur",
    docTitleSuffix: "Portofolio Full-Stack Web & Cybersecurity",
  },
  en: {
    nav: {
      about: "About",
      projects: "Projects",
      credentials: "Credentials & Stack",
      writing: "Writing",
    },
    navShort: {
      about: "About",
      projects: "Projects",
      credentials: "Credentials",
      writing: "Writing",
    },
    backShort: "Back",
    showAllProjects: "See all projects",
    showLessProjects: "Show fewer projects",
    copyEmail: "Copy email",
    emailCopied: "Email copied",
    downloadCv: "Download CV",
    comingSoon: "Coming soon",
    all: "All",
    resetFilter: "Reset filter",
    noProjectsMatch: "No projects match the selected filter.",
    noCertificatesMatch: "No certificates match the selected category.",
    filterProjectsAria: "Filter projects by track",
    filterCredentialsAria: "Filter credentials by category",
    caseStudy: "Case study",
    code: "Code",
    live: "Live",
    pdf: "PDF",
    preview: "Preview",
    openFull: "Open full",
    closePreview: "Close certificate preview",
    seeAllCertificates: "See all certificates",
    credentialsSubtitle: "3 highlighted credentials shown below. Preview any certificate or open the full archive.",
    certificatesPageTitle: "All Certificates & Credentials",
    certificatesPageSubtitle: "Complete verified credentials across Cloud, Networking, Security, and Systems.",
    coreTechnicalStack: "Core Technical Stack",
    publicGithubRepos: "Public GitHub Repositories",
    readWriteup: "Read writeup",
    fullPdfReport: "Full PDF Report",
    backToPortfolio: "Back to portfolio",
    backToCredentials: "Back to portfolio",
    openLiveApp: "Open Live Application",
    apiProduction: "Production API",
    viewSourceGithub: "View Source on GitHub",
    privateRepoNote: "Private repository (available on request)",
    readPdfReport: "Read PDF Report",
    educationHeading: "Education",
    closeGallery: "Close gallery",
    prevImage: "Previous image",
    nextImage: "Next image",
    demoAccessLabel: "Demo Access:",
    docStatusLabel: "Documentation Status:",
    caseStudySections: {
      problem: "01 · Problem & Context",
      architecture: "02 · System Architecture & Flow",
      security: "03 · Security & Hardening",
      tradeoffs: "04 · Engineering Trade-offs",
      outcomes: "05 · Verified Outcomes",
      stackLayers: "3-Tier Cloud Architecture",
      verificationMetrics: "Verified Testing & Delivery Metrics",
      gallery: "Production Interface Gallery",
      benchmarks: "Verified Resource Benchmarks (< 4 GB RAM/Node)",
      modules: "Academic Practicum Blueprint (5 Modules)",
    },
    stackTableHeaders: {
      layer: "Layer",
      tech: "Technology",
      host: "Hosting Platform",
    },
    tableHeaders: {
      node: "Node",
      service: "Service",
      role: "Role",
      cpu: "CPU",
      memory: "Memory / Limit",
    },
    architectureBadge: "Architecture",
    docTitleSuffix: "Full-Stack Web & Cybersecurity Portfolio",
  },
};

export const proofMetrics: {
  label: LocalizedText;
  value: LocalizedText;
  detail: LocalizedText;
}[] = [
  {
    label: { id: "Pengembangan Full-Stack", en: "Full-Stack Delivery" },
    value: { id: "8 Proyek Terverifikasi", en: "8 Verified Projects" },
    detail: {
      id: "VibeLatch (84 tests) · INVENIO (85/85 Postman) · SIF 2026 (~500 peserta) · EtiketCepat (34 tests)",
      en: "VibeLatch (84 tests) · INVENIO (85/85 Postman) · SIF 2026 (~500 registrants) · EtiketCepat (34 tests)",
    },
  },
  {
    label: { id: "Hybrid Mini SOC", en: "Hybrid Mini SOC" },
    value: { id: "< 950 MiB RAM / Node", en: "< 950 MiB RAM / Node" },
    detail: {
      id: "Loki + Grafana + CrowdSec + Tailscale ACL di Proxmox VE & VPS Publik",
      en: "Loki + Grafana + CrowdSec + Tailscale ACL across Proxmox VE & Public VPS",
    },
  },
  {
    label: { id: "Kompetisi Pentest", en: "Pentest Competition" },
    value: { id: "10 Temuan Diaudit", en: "10 Findings Audited" },
    detail: {
      id: "Writeup Cyber Academy Batch 2 pada PT Vulnapp lengkap dengan CVSS & remediasi",
      en: "Cyber Academy Batch 2 writeup on PT Vulnapp with CVSS risk rating & remediation",
    },
  },
  {
    label: { id: "Fondasi Terverifikasi", en: "Verified Foundations" },
    value: { id: "AWS · CCNA · Red Hat", en: "AWS · CCNA · Red Hat" },
    detail: {
      id: "Fondasi cloud, jaringan, administrasi Linux & basis data relasional",
      en: "Cloud, networking, Linux administration & relational database fundamentals",
    },
  },
];

export const coreCapabilities: CapabilityGroup[] = [
  {
    index: "01",
    title: { id: "Full-Stack Web Engineering", en: "Full-Stack Web Engineering" },
    focus: { id: "Jalur Utama Pengiriman", en: "Primary Delivery Track" },
    description: {
      id: "Pengembangan aplikasi web end-to-end mulai dari skema basis data dan validasi hingga UI responsif dan deployment.",
      en: "End-to-end web application development from database schema and validation to responsive UI and deployment.",
    },
    items: ["Laravel", "React", "Next.js", "Inertia.js", "TypeScript", "Tailwind CSS", "Node.js"],
    proofLink: {
      label: { id: "Lihat studi kasus web", en: "View web case studies" },
      page: "projects",
    },
  },
  {
    index: "02",
    title: { id: "Backend, API & Basis Data Relasional", en: "Backend, APIs & Relational Data" },
    focus: { id: "Integritas Sistem & Data", en: "Systems & Data Integrity" },
    description: {
      id: "Alur backend terstruktur, normalisasi skema, validasi input, serta integrasi API pihak ketiga.",
      en: "Structured backend workflows, schema normalization, input validation, and third-party API integrations.",
    },
    items: ["PostgreSQL", "MySQL", "Express", "Zod Validation", "REST APIs", "Google Sheets API", "Transactional Email"],
  },
  {
    index: "03",
    title: { id: "AppSec & Penetration Testing", en: "AppSec & Penetration Testing" },
    focus: { id: "Verifikasi Ofensif", en: "Offensive Verification" },
    description: {
      id: "Menemukan, memvalidasi, dan mendokumentasikan celah keamanan web beserta langkah perbaikan yang dapat langsung diterapkan developer.",
      en: "Finding, validating, and documenting web vulnerabilities with actionable fixes for developers.",
    },
    items: ["OWASP Top 10", "Burp Suite", "SQLi & IDOR Analysis", "Auth & Session Review", "CVSS Scoring", "Technical Reporting"],
    proofLink: {
      label: { id: "Baca writeup PT Vulnapp", en: "Read PT Vulnapp writeup" },
      page: "blog",
      slug: "cyber-academy-penetration-testing-challenge",
    },
  },
  {
    index: "04",
    title: { id: "SOC, Linux & Infrastruktur Cloud", en: "SOC, Linux & Cloud Infrastructure" },
    focus: { id: "Operasi Defensif", en: "Defensive Operations" },
    description: {
      id: "Pipeline telemetri ringan, respons IPS aktif, isolasi jaringan, dan deployment container yang diperkeras.",
      en: "Lightweight telemetry pipelines, active IPS response, network isolation, and hardened container deployments.",
    },
    items: ["Grafana Loki & Promtail", "CrowdSec IPS", "Tailscale ACL", "iptables / UFW", "Docker Hardening", "Red Hat Linux", "AWS Foundations"],
    proofLink: {
      label: { id: "Lihat studi kasus Mini SOC", en: "Inspect Mini SOC case study" },
      page: "projects",
      slug: "homelab-mini-soc-hybrid",
    },
  },
];

export const projectCategories: ProjectCategory[] = [
  "Full-Stack Web",
  "Cyber Security",
  "Client & Archive",
];

export const projectCategoryLabels: Record<ProjectCategory, LocalizedText> = {
  "Full-Stack Web": { id: "Full-Stack Web", en: "Full-Stack Web" },
  "Cyber Security": { id: "Cyber Security", en: "Cyber Security" },
  "Client & Archive": { id: "Klien & Arsip", en: "Client & Archive" },
};

export const credentialCategoryLabels: Record<CredentialCategory, LocalizedText> = {
  "Cloud & Systems": { id: "Cloud & Sistem", en: "Cloud & Systems" },
  "Networking & Security": { id: "Jaringan & Keamanan", en: "Networking & Security" },
  "Data & Fundamentals": { id: "Data & Fundamental", en: "Data & Fundamentals" },
};

export const projects: ProjectCaseStudy[] = [
  {
    slug: "vibelatch",
    n: "01",
    title: {
      id: "VibeLatch — Pre-Launch Security Checker & MCP Server",
      en: "VibeLatch — Pre-Launch Security Checker & MCP Server",
    },
    category: "Cyber Security",
    featured: true,
    role: {
      id: "Solo Developer & Security Engineer",
      en: "Solo Developer & Security Engineer",
    },
    year: "2026",
    blurb: {
      id: "Security checker pre-launch berbasis URL produksi, auditor eksposur terverifikasi pemilik, monitor regresi keamanan, dan stateless MCP server untuk mendeteksi kebocoran secret frontend, header lemah, serta aturan Supabase/Firebase terbuka sebelum rilis.",
      en: "A live-URL pre-launch security checker, owner-verified exposure auditor, continuous regression monitor, and stateless MCP server that catches leaked frontend secrets, weak headers, and open Supabase/Firebase rules before launch.",
    },
    problem: {
      id: "Static code scanner hanya memeriksa repositori lokal sehingga melewatkan kebocoran variabel build-time (NEXT_PUBLIC_, VITE_) yang dimasukkan di dashboard hosting, header respons edge, flag cookie live, miskonfigurasi CORS, serta database BaaS terbuka (Supabase RLS / Firebase RTDB).",
      en: "Static code scanners inspect local repositories, missing build-time environment leaks (NEXT_PUBLIC_, VITE_ keys entered in hosting dashboards), edge response headers, live cookie flags, CORS misconfigurations, and exposed BaaS databases (Supabase RLS / Firebase RTDB).",
    },
    architecture: {
      id: [
        "Alur 2-layer etis: Layer 1 (gratis, tanpa login) melakukan inspeksi pasif read-only atas TLS/HTTPS, HTTP security headers (CSP, HSTS, X-Frame-Options, nosniff, Referrer-Policy, Permissions-Policy), flag cookie (mengecualikan CSRF double-submit dari false positive HttpOnly), refleksi CORS pasif, DNS SPF/DMARC, dan bundle JS same-origin untuk 16+ pola secret (Stripe, OpenAI, Anthropic, Resend, Groq, Perplexity, SendGrid, Polar, AWS, GitHub, Slack, URI DB berkredensial, PEM private key, Supabase service_role JWT).",
        "Layer 2 (berbayar: $5 Launch Pass / $9/bln Monitor) dikunci ketat di balik verifikasi kepemilikan domain (DNS TXT, meta tag HTML, atau /.well-known/vibelatch-verify.txt) untuk audit read-only /.env, /.git/HEAD, source map (.js.map), OpenAPI/Swagger, GraphQL introspection, endpoint debug (/phpinfo.php, /_ignition/health-check), backup SQL (/backup.sql), eksposur baris Supabase RLS (?select=*&limit=1, isi baris langsung dibuang), bucket publik Supabase Storage, Firebase RTDB shallow read, Next.js _buildManifest.js, dan subdomain pasif crt.sh.",
        "Monitoring & integrasi editor: cek uptime tiap 10 menit, scan regresi harian dengan Scan Diff + alert Email/Discord/Slack, Trust Certificate publik (/trust/{badgeSlug}) & SVG badge (fail-closed 404 jika belum terverifikasi/berbayar), serta stateless MCP Server (POST /api/mcp, JSON-RPC 2.0) dengan token Bearer vl_... (192-bit CSPRNG, hash SHA-256) yang menyediakan scan_url, list_projects, dan get_project_findings untuk Cursor, Claude Code, dan Windsurf.",
        "Infrastruktur produksi: Laravel 13 (PHP 8.3+, Eloquent, Blade SSR), Tailwind CSS v4 + Vite 8 + Vanilla JS, PostgreSQL (Heroku Essential-0) di Heroku Basic Dyno, Cloudflare (Full Strict SSL, Email Routing, Redirect Rules), Resend SMTP (Tokyo), dan Polar.sh MoR (USD).",
      ],
      en: [
        "Ethical 2-layer scan model: Layer 1 (free, no login) runs strictly read-only inspection of TLS/HTTPS enforcement & cert expiry, HTTP security headers (CSP, HSTS, X-Frame-Options, nosniff, Referrer-Policy, Permissions-Policy), cookie flags (excluding double-submit CSRF cookies from HttpOnly false positives), passive CORS origin reflection, DNS SPF/DMARC hygiene, and same-origin JS bundles for 16+ secret patterns (Stripe, OpenAI, Anthropic, Resend, Groq, Perplexity, SendGrid, Polar, AWS, GitHub, Slack, credentialed DB URIs, PEM private keys, Supabase service_role JWTs).",
        "Layer 2 (paid: $5 Launch Pass / $9/mo Monitor) is gated behind cryptographic domain ownership verification (DNS TXT, HTML meta tag, or /.well-known/vibelatch-verify.txt) for read-only checks on /.env variants, /.git/HEAD, .js.map source maps, OpenAPI/Swagger, GraphQL introspection, debug endpoints (/phpinfo.php, /_ignition/health-check), /backup.sql, Supabase RLS live row exposure (?select=*&limit=1, row contents immediately discarded), public Supabase Storage buckets, Firebase RTDB shallow reads, Next.js _buildManifest.js routes, and passive crt.sh subdomain discovery.",
        "Monitoring & MCP integration: 10-minute uptime checks, daily regression scans with Scan Diff + Email/Discord/Slack alerts, public Trust Certificate (/trust/{badgeSlug}) & live SVG Trust Badge (fail-closed 404 for unverified/unpaid domains), plus stateless MCP Server (POST /api/mcp, JSON-RPC 2.0) using vl_... Bearer tokens (192-bit CSPRNG, stored as SHA-256 hashes) exposing scan_url, list_projects, and get_project_findings inside Cursor, Claude Code, and Windsurf.",
        "Production stack: Laravel 13 (PHP 8.3+, Eloquent, Blade SSR), Tailwind CSS v4 + Vite 8 + Vanilla JS, PostgreSQL (Heroku Essential-0) on Heroku Basic Dyno, Cloudflare (Full Strict SSL, Email Routing, Redirect Rules), Resend SMTP (Tokyo), and Polar.sh MoR (USD).",
      ],
    },
    securityHighlights: {
      id: [
        "Anti-SSRF Engine: cURL dengan DNS pinning (CURLOPT_RESOLVE), validasi hostname RFC 1123 (memblokir bypass IPv4 oktal/heksadesimal/singkat seperti 0177.0.0.1 dan 127.1), pemeriksaan IPv4/IPv6 Global Unicast (memblokir NAT64, 6to4, Teredo, link-local, metadata 169.254.169.254), CURLOPT_FOLLOWLOCATION => false dengan validasi redirect manual, pembersihan header sensitif lintas origin, serta batas body 2 MB.",
        "Kontrol Akses & Privasi (CWE-639): route model binding via badge_slug acak, laporan Layer 2 privat fail-closed (403 bagi non-pemilik, cascade delete dalam DB::transaction()), proteksi kuota/TOCTOU dengan lockForUpdate(), redaksi secret langsung di memori sebelum disimpan, serta opt-out anti-sabotase mencakup subdomain.",
        "CSP Ketat & Anti-XSS: nonce CSP kriptografis per request (script-src 'self' 'nonce-...'), nol inline event handler, badge SVG ter-sandbox (Content-Security-Policy: default-src 'none'; sandbox), escaping JSON_HEX_* untuk JSON-LD, dan rendering DOM textContent yang aman.",
        "Keamanan Billing Polar.sh & Autentikasi: Checkout Sessions API sisi server, pemetaan product_id otoritatif, verifikasi webhook HMAC-SHA256 (hash_equals, window 300s), batas payload 512 KB (413), anti-replay idempoten webhook-id, rate limit ganda (email|IP & per akun), guard DoS bcrypt (max:128), serta verifikasi ubah email 2 langkah (hash SHA-256, GET preview + POST confirm).",
      ],
      en: [
        "Anti-SSRF Engine: DNS-pinned cURL (CURLOPT_RESOLVE), strict RFC 1123 hostname validation (blocking octal/hex/short IPv4 bypasses like 0177.0.0.1 and 127.1), strict IPv4/IPv6 Global Unicast checks (blocking NAT64, 6to4, Teredo, link-local, and metadata 169.254.169.254), CURLOPT_FOLLOWLOCATION => false with manual hop validation, cross-origin sensitive header stripping, and 2 MB body cap.",
        "Broken Access Control & Privacy (CWE-639): random badge_slug route model binding, fail-closed private Layer 2 reports (403 for non-owners, cascading deletion inside DB::transaction()), lockForUpdate() quota/TOCTOU guards, in-memory secret redaction before persistence, and anti-sabotage opt-out covering subdomains.",
        "Strict CSP & XSS Prevention: per-request cryptographic CSP nonce (script-src 'self' 'nonce-...'), zero inline event handlers, sandboxed SVG badges (Content-Security-Policy: default-src 'none'; sandbox), JSON_HEX_* escaping for JSON-LD, and safe textContent DOM rendering on client tools.",
        "Billing & Auth Hardening: server-side Polar Checkout Sessions API, authoritative product_id mapping, HMAC-SHA256 webhook verification (hash_equals, 300s window), 512 KB payload cap (413), idempotent webhook-id claim/release replay defense, dual rate limiting (email|IP and per account), bcrypt DoS guard (max:128), and 2-step email change verification (SHA-256 token hash, GET preview + POST confirm).",
      ],
    },
    tradeoffs: {
      id: [
        "Menggunakan Blade SSR + Tailwind v4 + Vanilla JS tanpa framework SPA berat agar halaman cepat dimuat, permukaan serangan JS minimal, dan kebijakan CSP nonce ketat per request mudah diterapkan.",
        "Merancang mesin pemindaian 100% deterministik (0 biaya token LLM sisi server) sambil menyediakan prompt perbaikan siap salin dan server MCP stateless agar analisis tetap cepat, hemat biaya, dan dapat diaudit.",
      ],
      en: [
        "Chose Laravel Blade SSR + Tailwind v4 + Vanilla JS over a heavy SPA framework to keep initial payloads small, minimize client-side attack surface, and enforce per-request CSP nonces cleanly.",
        "Kept the scanning engine fully deterministic (0 server-side LLM token cost) while emitting copy-paste fix prompts and exposing a stateless MCP server so audits stay predictable, fast, and auditable.",
      ],
    },
    outcomes: {
      id: [
        "Dirilis live di produksi pada https://vibelatch.app dengan sistem pembayaran global USD (Polar.sh MoR), 42 panduan perbaikan keamanan, dan 3 micro-tool client-side gratis (CSP & Security Headers Generator, .env Leak Checker, Supabase RLS SQL Policy Generator).",
        "Terverifikasi melalui 84 automated PHPUnit tests (901 assertions) mencakup bypass SSRF, IDOR, paywall, manipulasi/replay webhook, redaksi secret, discovery Layer 2, keamanan akun, dan isolasi MCP.",
      ],
      en: [
        "Live in production at https://vibelatch.app with global USD billing (Polar.sh MoR), 42 security fix guides, and 3 free client-side micro-tools (CSP & Security Headers Generator, .env Leak Checker, Supabase RLS SQL Policy Generator).",
        "Verified by 84 passing PHPUnit tests (901 assertions) covering SSRF bypasses, IDOR, paywalls, webhook tampering/replays, secret redaction, Layer 2 discovery, account security, and MCP isolation.",
      ],
    },
    tags: ["Laravel 13", "AppSec", "OWASP Top 10", "MCP Server", "Polar.sh", "Cloudflare"],
    image: vibeLatchPreview,
    imageFit: "cover",
    visualSummary: {
      id: [
        "User / Cursor MCP -> Cloudflare (Full Strict SSL) -> Laravel 13 (CSP Nonce, Billing)",
        "SSRF-Guarded Scanner (DNS Pinning, 2 MB cap) -> Redaksi Secret di Memori",
        "Layer 1 Pasif Gratis + Layer 2 Terverifikasi Pemilik · 84 Tests (901 Assertions)",
      ],
      en: [
        "User / Cursor MCP -> Cloudflare (Full Strict SSL) -> Laravel 13 (CSP Nonce, Billing)",
        "SSRF-Guarded Scanner (DNS Pinning, 2 MB cap) -> In-Memory Secret Redaction",
        "Free Passive Layer 1 + Verified Layer 2 Audit · 84 Tests (901 Assertions)",
      ],
    },
    credit: { id: "Solo-Built AppSec SaaS · Live Production", en: "Solo-Built AppSec SaaS · Live Production" },
    github: null,
    live: "https://vibelatch.app",
    stackLayers: [
      {
        layer: { id: "Backend & SSR", en: "Backend & SSR" },
        tech: "Laravel 13 (PHP 8.3+), Eloquent ORM, Blade SSR",
        host: "Heroku Basic Dyno",
      },
      {
        layer: { id: "Frontend", en: "Frontend" },
        tech: "Tailwind CSS v4, Vite 8, Vanilla JavaScript",
        host: "Heroku / Cloudflare",
      },
      {
        layer: { id: "Database & Mail", en: "Database & Mail" },
        tech: "PostgreSQL (Essential-0) / SQLite (testing), Redis, Resend SMTP (Tokyo)",
        host: "Heroku · Cloudflare Full Strict SSL",
      },
      {
        layer: { id: "Billing & MCP", en: "Billing & MCP" },
        tech: "Polar.sh MoR (HMAC-SHA256 Webhooks), Stateless MCP (POST /api/mcp)",
        host: "Global USD · JSON-RPC 2.0",
      },
    ],
    verificationMetrics: [
      {
        metric: { id: "Automated Security Tests (PHPUnit)", en: "Automated Security Tests (PHPUnit)" },
        result: { id: "84 tests passed (901 assertions)", en: "84 tests passed (901 assertions)" },
      },
      {
        metric: { id: "Secret Leak Patterns", en: "Secret Leak Patterns" },
        result: { id: "16+ pola terdeteksi & diredaksi di memori", en: "16+ patterns detected & redacted in memory" },
      },
      {
        metric: { id: "Model Audit & AI Editor MCP", en: "Scan Model & AI Editor MCP" },
        result: { id: "2-layer etis + 3 MCP tools (scan_url, list_projects, get_project_findings)", en: "2-layer ethical model + 3 MCP tools (scan_url, list_projects, get_project_findings)" },
      },
      {
        metric: { id: "Panduan, Micro-Tools & Biaya LLM", en: "Guides, Micro-Tools & LLM Cost" },
        result: { id: "42 fix guides · 3 micro-tools · 0 biaya token LLM server", en: "42 fix guides · 3 micro-tools · 0 server-side LLM token cost" },
      },
    ],
  },
  {
    slug: "invenio-broadcast-inventory-system",
    n: "02",
    title: {
      id: "INVENIO — Sistem Inventaris & Sirkulasi Peralatan Broadcast TV",
      en: "INVENIO — Broadcast TV Equipment Inventory & Circulation System",
    },
    category: "Full-Stack Web",
    featured: true,
    role: {
      id: "Project Manager, Cloud Deployment & Security/NFR Verification (Tim 5 Orang)",
      en: "Project Manager, Cloud Deployment & Security/NFR Verification (5-Person Team)",
    },
    year: "Nov–Des 2026 (5 Minggu)",
    blurb: {
      id: "Sistem digitalisasi inventaris dan peminjaman peralatan siaran TV berbasis web dengan pemisahan peran 3 tingkat, proteksi race condition tingkat database (lockForUpdate), arsitektur cloud 3-tier (Vercel + Railway + Supabase), dan pencetakan surat resmi A4 otomatis.",
      en: "Web-based broadcast TV equipment inventory and loan circulation system featuring 3-tier RBAC, database-level race condition protection (lockForUpdate), separated 3-tier cloud deployment (Vercel + Railway + Supabase), and automated A4 official document printing.",
    },
    problem: {
      id: "Peminjaman peralatan produksi broadcast TV (kamera, lensa, audio, lighting) yang dicatat secara manual rentan terhadap selisih stok, benturan jadwal peminjaman unit terakhir (double-booking), lambatnya penerbitan surat izin keluar gudang, serta tidak adanya pemisahan wewenang antara peminjam, admin kantor, dan petugas gudang.",
      en: "Manually tracked broadcast TV production equipment loans (cameras, lenses, audio, lighting) are prone to stock discrepancies, double-booking of the last available unit, slow gate-pass issuance, and missing separation of duties between borrowers, office admins, and warehouse staff.",
    },
    architecture: {
      id: [
        "Kru TV (Guest / Tanpa Login): memeriksa ketersediaan stok & lokasi rak secara real-time, mengajukan peminjaman multi-alat, dan mencetak Dokumen 1 (Surat Permohonan Peminjaman A4) tanpa memotong stok fisik terlebih dahulu.",
        "Admin Kantor (Authenticated - Sanctum): memantau ringkasan dashboard, mengelola master barang/kategori (kode otomatis INV-{KODE}-{0001}), meninjau pengajuan (Setujui/Tolak dengan alasan), serta menerbitkan Dokumen 2 (Surat Persetujuan & Perintah Pengeluaran Gudang A4).",
        "Petugas Gudang (Authenticated - Sanctum): melakukan serah terima fisik di loket yang memotong stok_tersedia secara atomik dengan log mutasi, serta memverifikasi pengembalian alat (baik_lengkap memulihkan stok, atau rusak_hilang mengalihkan unit ke status perbaikan).",
        "Arsitektur cloud terpisah 3-tier: SPA Vue 3 (Vite v8.3.8, Bootstrap 5, Axios) di Vercel, REST API Laravel 13 (PHP 8.4, Blade Print @page A4) di Railway Docker, dan PostgreSQL 17 (8 tabel relasional) di Supabase Session Pooler.",
      ],
      en: [
        "TV Crew (Guest / No Login): inspects real-time stock and rack locations, submits multi-item loan requests, and prints Document 1 (A4 Loan Request Form) without prematurely deducting physical stock.",
        "Office Admin (Authenticated - Sanctum): monitors dashboard summaries, manages item/category masters (auto-coded INV-{CODE}-{0001}), reviews submissions (Approve/Reject with reasons), and issues Document 2 (A4 Approval & Warehouse Release Order).",
        "Warehouse Officer (Authenticated - Sanctum): executes physical handovers that atomically deduct available stock with mutation logs, and verifies returns (good_complete restores stock; damaged_lost moves the unit to maintenance).",
        "Separated 3-tier cloud architecture: Vue 3 SPA (Vite v8.3.8, Bootstrap 5, Axios) on Vercel, Laravel 13 REST API (PHP 8.4, Blade Print @page A4) on Railway Docker, and PostgreSQL 17 (8 relational tables) on Supabase Session Pooler.",
      ],
    },
    securityHighlights: {
      id: [
        "Proteksi Concurrency & Race Condition (lockForUpdate): serah terima & pengembalian dibungkus DB::transaction dengan penguncian baris berurutan menaik; uji Promise.all 2 request simultan pada stok 1/1 menghasilkan tepat 1x HTTP 200 OK dan 1x HTTP 422 dengan stok akhir akurat 0/1.",
        "Integritas Data Tingkat Database: FOREIGN KEY ON DELETE RESTRICT mencegah penghapusan master barang/kategori yang masih berelasi (DELETE /items/131 mengembalikan HTTP 409 Conflict), sedangkan PostgreSQL CHECK constraint & Form Request memblokir rentang tanggal terbalik (HTTP 422).",
        "Autentikasi, RBAC & Secret Hygiene: Laravel Sanctum Bearer Token (expiry 1 hari / 30 hari Ingat Saya), bcrypt (BCRYPT_ROUNDS=12), proteksi timing attack (dummy hash verification), rate limiter throttle:login, middleware role:admin & role:admin,petugas (akses ilegal ditolak HTTP 403 Forbidden), serta pembersihan Backend/.env.local dari indeks Git (git rm --cached) sebelum rilis.",
        "Efisiensi Query & Streaming Export: dashboard dan analitik memakai agregasi SQL + SQL JOIN terindeks untuk mencegah N+1 query, serta ekspor CSV ber-UTF-8 BOM menggunakan streaming chunk 200 baris per batch.",
      ],
      en: [
        "Concurrency & Race Condition Protection (lockForUpdate): handovers and returns are wrapped in DB::transaction with ascending row-level locks; Promise.all testing of 2 simultaneous requests on 1/1 stock produced exactly one HTTP 200 OK and one HTTP 422, leaving 0/1 stock.",
        "Database-Level Data Integrity: FOREIGN KEY ON DELETE RESTRICT prevents deleting referenced items/categories (DELETE /items/131 returns HTTP 409 Conflict), while PostgreSQL CHECK constraints and Form Requests reject inverted date ranges (HTTP 422).",
        "Authentication, RBAC & Secret Hygiene: Laravel Sanctum Bearer Token (1-day / 30-day Remember Me expiry), bcrypt (BCRYPT_ROUNDS=12), timing-attack mitigation (dummy hash check), throttle:login rate limiter, role:admin & role:admin,petugas middleware (unauthorized access returns HTTP 403 Forbidden), and Backend/.env.local removal from Git index (git rm --cached) prior to release.",
        "Query Efficiency & Streaming Export: dashboard and analytics endpoints use SQL aggregations and indexed multi-table JOINs to eliminate N+1 queries, plus UTF-8 BOM CSV exports streamed in 200-row chunks.",
      ],
    },
    tradeoffs: {
      id: [
        "Membuka portal pengajuan Kru TV tanpa login (Guest) mempercepat alur di lapangan sekaligus mengurangi beban manajemen akun kru, sementara kontrol otorisasi dan pemotongan stok fisik dikunci ketat pada akun Admin Kantor dan Petugas Gudang.",
        "Memisahkan Front-End (Vercel), Back-End API (Railway Docker), dan Database (Supabase Session Pooler) memungkinkan tiap lapisan di-deploy, diskalakan, dan diverifikasi secara independen dengan pengujian integrasi Postman 43 request.",
      ],
      en: [
        "Keeping the TV Crew submission portal login-free (Guest) accelerates field requests and removes account overhead, while strict authorization and physical stock mutations remain locked behind Office Admin and Warehouse Officer accounts.",
        "Separating Front-End (Vercel), Back-End API (Railway Docker), and Database (Supabase Session Pooler) enables independent deployment and verification via a 43-request Postman production test suite.",
      ],
    },
    outcomes: {
      id: [
        "Seluruh 29/29 tiket Atlassian Jira selesai tepat waktu (100% on-time delivery dalam 35 hari kalender) oleh tim 5 orang (PM, UI/UX, Front-End, Back-End/DB, QA).",
        "Teruji bersih di produksi Railway & Vercel: 10/10 PHPUnit feature test (55 assertions), 43/43 Postman request (85/85 assertions, rata-rata 276 ms), 14/14 UAT skenario (0 open defect), 6/6 uji concurrency/integritas RNF-03, dan Vite build 107 modul dalam 569 ms.",
      ],
      en: [
        "Completed 29/29 Atlassian Jira tickets on schedule (100% on-time delivery within 35 calendar days) leading a 5-person team (PM, UI/UX, Front-End, Back-End/DB, QA).",
        "Verified in production across Railway & Vercel: 10/10 PHPUnit feature tests (55 assertions), 43 Postman requests (85/85 assertions, 276 ms average), 14/14 UAT scenarios (0 open defects), 6/6 RNF-03 concurrency/integrity checks, and 107-module Vite build in 569 ms.",
      ],
    },
    tags: ["Laravel 13", "Vue 3", "PostgreSQL 17", "Sanctum RBAC", "lockForUpdate", "Railway · Vercel · Supabase"],
    image: invenioPortalImg,
    imageFit: "cover",
    credit: { id: "Aplikasi Produksi 3-Tier", en: "3-Tier Production App" },
    github: null,
    live: "https://invenio-project.vercel.app/",
    apiUrl: "https://invenio-project-akhir-production.up.railway.app/api/v1",
    stackLayers: [
      {
        layer: { id: "Front-End SPA", en: "Front-End SPA" },
        tech: "Vue 3, Vite (v8.3.8), Bootstrap 5, Axios",
        host: "Vercel",
      },
      {
        layer: { id: "Back-End REST API", en: "Back-End REST API" },
        tech: "Laravel 13 (PHP 8.4), Sanctum, Blade Print @page A4",
        host: "Railway (Docker)",
      },
      {
        layer: { id: "Database", en: "Database" },
        tech: "PostgreSQL 17 (8 Tabel Relasional, CHECK & FK RESTRICT)",
        host: "Supabase (Session Pooler)",
      },
      {
        layer: { id: "Manajemen & QA", en: "Management & QA" },
        tech: "Atlassian Jira (29 tiket), Git/GitHub, PHPUnit, Postman",
        host: "Cloud / CI-CD",
      },
    ],
    verificationMetrics: [
      {
        metric: { id: "PHPUnit Feature Test (TvStationLoanWorkflowTest)", en: "PHPUnit Feature Test (TvStationLoanWorkflowTest)" },
        result: { id: "10/10 test passed (55 assertions, 2.23 detik)", en: "10/10 tests passed (55 assertions, 2.23s)" },
      },
      {
        metric: { id: "Postman Collection Runner (Production Railway)", en: "Postman Collection Runner (Production Railway)" },
        result: { id: "43 requests, 85/85 assertions PASS (rata-rata 276 ms)", en: "43 requests, 85/85 assertions PASS (avg 276 ms)" },
      },
      {
        metric: { id: "User Acceptance Testing (UAT)", en: "User Acceptance Testing (UAT)" },
        result: { id: "14/14 skenario PASS (0 open defect pasca-rilis)", en: "14/14 scenarios PASS (0 post-release open defects)" },
      },
      {
        metric: { id: "Uji Concurrency & Integritas (RNF-03)", en: "Concurrency & Integrity Suite (RNF-03)" },
        result: { id: "6/6 skenario PASS (200/422 race, 409 FK conflict, 422 date check)", en: "6/6 scenarios PASS (200/422 race, 409 FK conflict, 422 date check)" },
      },
      {
        metric: { id: "Production Build (Vite)", en: "Production Build (Vite)" },
        result: { id: "107 modul terkompilasi dalam 569 ms (0 error)", en: "107 modules compiled in 569 ms (0 errors)" },
      },
      {
        metric: { id: "Delivery Management (Jira)", en: "Delivery Management (Jira)" },
        result: { id: "29/29 tiket selesai (100% on-time dalam 35 hari kalender)", en: "29/29 tickets completed (100% on-time in 35 calendar days)" },
      },
    ],
    gallery: [
      {
        src: invenioPortalImg,
        caption: {
          id: "1. Portal Publik Katalog Alat (Guest) dengan filter kategori & pencarian real-time.",
          en: "1. Public Equipment Catalog Portal (Guest) with category filtering & real-time search.",
        },
      },
      {
        src: invenioDashboardImg,
        caption: {
          id: "2. Dashboard Ringkasan Inventaris & Aktivitas Terbaru Admin Kantor.",
          en: "2. Office Admin Inventory Summary & Recent Activity Dashboard.",
        },
      },
      {
        src: invenioApprovalImg,
        caption: {
          id: "3. Panel Otorisasi Pengajuan Peminjaman Admin Kantor.",
          en: "3. Office Admin Loan Authorization & Approval Panel.",
        },
      },
      {
        src: invenioWarehouseImg,
        caption: {
          id: "4. Panel Loket Gudang untuk Serah Terima Atomik & Verifikasi Pengembalian.",
          en: "4. Warehouse Counter Panel for Atomic Handover & Return Verification.",
        },
      },
      {
        src: invenioAnalyticsImg,
        caption: {
          id: "5. Halaman Laporan Analitik Distribusi Aset, Tren Bulanan & Ekspor CSV.",
          en: "5. Asset Distribution Analytics, Monthly Trends & CSV Export Page.",
        },
      },
    ],
  },
  {
    slug: "etiket-cepat",
    n: "03",
    title: {
      id: "EtiketCepat — PWA Etiket Obat Thermal 48mm Offline-First",
      en: "EtiketCepat — Offline-First Thermal Pharmacy Label PWA",
    },
    category: "Full-Stack Web",
    featured: true,
    role: {
      id: "Lead Developer & Application Security Engineer",
      en: "Lead Developer & Application Security Engineer",
    },
    year: "2026",
    blurb: {
      id: "Aplikasi web progresif (PWA) offline-first untuk merancang dan mencetak etiket obat farmasi langsung ke printer thermal saku 48mm (Phomemo T02 / AIMO) melalui Web Bluetooth dan Web Serial tanpa aplikasi tambahan atau ketergantungan server.",
      en: "An offline-first Progressive Web App (PWA) for designing and printing pharmacy medication labels directly to 48mm thermal printers (Phomemo T02 / AIMO) over Web Bluetooth and Web Serial, featuring multi-medicine layouts, Excel batch import, and PIN-protected Cloudflare D1 team sync.",
    },
    problem: {
      id: "Penyiapan etiket obat di lapangan atau riset farmasi sering terkendala ketergantungan pada aplikasi vendor printer maupun driver PC khusus, koneksi internet yang tidak stabil di lokasi pelayanan/riset, kebutuhan cetak massal dari spreadsheet pasien dengan pemisahan standar Obat Dalam dan Obat Luar, serta risiko privasi data pasien (PHI) jika disimpan sembarangan di server pihak ketiga.",
      en: "Preparing medication labels in field clinics or pharmacy research often suffers from reliance on proprietary vendor printer apps or PC drivers, unstable internet connectivity, batch printing needs from patient spreadsheets requiring Internal vs External Medication separation, and patient privacy (PHI) risks from unnecessary third-party server storage.",
    },
    architecture: {
      id: [
        "Zero-Driver Browser Printing: HTML5 Canvas dirender menjadi bitmap monokrom 1-bit (luminance < threshold) lalu dibungkus ke paket byte ESC/POS Raster (GS v 0, 384px / 48mm @ 203 DPI) dan dikirim bertahap (staggered chunking 20–256 bytes, otomatis 20 bytes untuk iOS/Bluefy) via Web Bluetooth (BLE) atau Web Serial COM Port.",
        "Mesin Render Label & Mode Multi-Obat: mendukung mode Obat Dalam (latar putih) dan Obat Luar (banner inversi hitam pekat 'OBAT LUAR - TIDAK BOLEH DITELAN' dengan deteksi otomatis salep/tetes/krim), Auto Multi-Column Landscape hingga 6–8 obat per pasien, pratinjau 1-bit real-time, Pause/Resume ganti roll, jeda pendinginan printhead tiap 10 stiker, serta fallback Unduh PNG Strip (pecah otomatis per 40 stiker / maks 20.000 px).",
        "Alur Kerja Cepat Farmasi & Riset: penyimpanan 100% offline-first di IndexedDB (idb-keyval) + Workbox precaching, chip preset & template aturan pakai dinamis (+ Simpan, + Tambah inline, Atur), impor massal .xlsx/.xls/.csv (SheetJS xlsx 0.20.3 dimuat lazy), kalibrasi koordinat/threshold + upload PNG bingkai kustom, serta Research Logbook CSV + Privacy Purge permanen.",
        "Kolaborasi Tim Opsional: sinkronisasi lintas perangkat melalui Cloudflare Pages Functions (/api/sync) + Cloudflare D1 berproteksi PIN, atau berbagi katalog tanpa server melalui URL fragment terenkode (#sync=).",
      ],
      en: [
        "Zero-Driver Browser Printing: converts HTML5 Canvas output into 1-bit monochrome bitmaps (luminance < threshold), wraps them into ESC/POS Raster (GS v 0, 384px / 48mm @ 203 DPI) byte packets, and transmits via staggered chunking (20–256 bytes, auto 20 bytes for iOS/Bluefy) over Web Bluetooth (BLE) or Web Serial COM Port.",
        "Canvas Label Engine & Multi-Medicine Layouts: supports Internal Medication (white background) and External Medication (high-contrast inverted 'OBAT LUAR - TIDAK BOLEH DITELAN' banner with auto-detection for ointments/drops/creams), Auto Multi-Column Landscape for 6–8 items per patient, live 1-bit binarization preview, Pause/Resume paper roll swap, automatic printhead cooldown every 10 labels, and Download PNG Strip fallback (auto-split every 40 labels / max 20,000 px).",
        "Offline-First Pharmacy & Research Workflow: stores medication masters, usage templates, print logbook, and printer calibration locally in IndexedDB (idb-keyval) with Workbox precaching, dynamic 1-tap dosage chips, lazy-loaded SheetJS (xlsx 0.20.3) batch Excel/CSV import, X/Y & threshold calibration with custom PNG frames, plus permanent Privacy Purge.",
        "Optional Team Sync: cross-device collaboration backed by Cloudflare Pages Functions (/api/sync) + Cloudflare D1 with PIN protection, plus serverless catalog sharing via URL fragment (#sync=).",
      ],
    },
    securityHighlights: {
      id: [
        "Edge Sync Hardening (/api/sync di Cloudflare Pages Functions): proteksi PIN berbasis Web Crypto PBKDF2 (SHA-256, 100.000 iterasi) & perbandingan constant-time, validasi skema ketat, batas body 512 KB, rate limiting per IP, header Cache-Control: no-store, serta optimistic locking (expectedVersion -> 409 VERSION_CONFLICT).",
        "Zero-Click Sync Protection: tautan #sync= menggunakan URL fragment agar tidak terekam log server dan selalu menampilkan modal konfirmasi pratinjau sebelum menimpa data lokal.",
        "Anti-CSV Formula Injection (CWE-1236) & Validasi Upload: seluruh ekspor CSV logbook dan master obat memakai parser RFC 4180 + netralisasi awalan (=, +, -, @, \\t, \\r); upload bingkai memeriksa PNG magic bytes (89 50 4E 47 0D 0A 1A 0A, maks 2 MB) dan restore JSON divalidasi runtime schema sanitizer.",
        "HTTP Security Headers (public/_headers & CSP build-time): default-src 'self', object-src 'none', frame-ancestors 'none', X-Content-Type-Options: nosniff, Referrer-Policy: no-referrer, dan Permissions-Policy khusus Bluetooth/Serial.",
      ],
      en: [
        "Edge Sync Hardening (/api/sync on Cloudflare Pages Functions): optional room PIN using Web Crypto PBKDF2 (SHA-256, 100,000 iterations) with constant-time comparison, strict room/schema validation, 512 KB body limit, per-IP rate limiting, Cache-Control: no-store, and optimistic locking (expectedVersion -> 409 VERSION_CONFLICT).",
        "Zero-Click Sync Protection: #sync= links keep payloads strictly inside the URL fragment (never sent to server logs) and display a preview confirmation modal before overwriting local IndexedDB state.",
        "Anti-CSV Formula Injection (CWE-1236) & File Validation: all logbook/template CSV exports use RFC 4180 quoting plus neutralization of leading (=, +, -, @, \\t, \\r); PNG uploads verify binary magic bytes (89 50 4E 47 0D 0A 1A 0A, max 2 MB) and JSON restores pass through a runtime schema sanitizer.",
        "HTTP Security Headers (public/_headers & build-time CSP): default-src 'self', object-src 'none', frame-ancestors 'none', X-Content-Type-Options: nosniff, Referrer-Policy: no-referrer, and scoped Permissions-Policy for Bluetooth/Serial.",
      ],
    },
    tradeoffs: {
      id: [
        "Memilih browser-native Web Bluetooth / Web Serial + ESC/POS raster dibanding aplikasi Android/Desktop natif agar staf farmasi cukup membuka satu tautan PWA di HP maupun laptop tanpa instalasi driver vendor.",
        "Memuat modul SheetJS xlsx@0.20.3 secara dynamic import hanya saat fitur impor Excel dibuka, memangkas bundle JS utama menjadi ~316 kB (dengan chunk xlsx terpisah ~500 kB).",
      ],
      en: [
        "Chose browser-native Web Bluetooth / Web Serial + ESC/POS raster printing over a native mobile/desktop app so pharmacy operators can run everything from a single offline-capable PWA URL with zero vendor driver setup.",
        "Lazy-loaded SheetJS (xlsx@0.20.3) via dynamic import only when batch Excel import is opened, keeping the main JS bundle around ~316 kB (separate ~500 kB xlsx chunk).",
      ],
    },
    outcomes: {
      id: [
        "Dirilis ke produksi pada Cloudflare Pages (https://etiket-cepat.pages.dev/) dengan repositori privat dan 34 automated tests (unit/integration & security regression tests).",
        "Menghasilkan cetak thermal 48mm zero-driver sekaligus menyediakan fallback ekspor PNG strip digital untuk pengujian atau pencetakan tanpa perangkat keras fisik.",
      ],
      en: [
        "Shipped to production on Cloudflare Pages (https://etiket-cepat.pages.dev/) from a private repository, backed by 34 automated tests (unit/integration & security regression tests).",
        "Delivers zero-driver 48mm thermal printing while providing digital PNG strip export for hardware-free testing and printing.",
      ],
    },
    tags: ["React 18", "Vite", "Tailwind CSS", "PWA", "IndexedDB", "HTML5 Canvas", "Web Bluetooth", "ESC/POS", "Cloudflare Pages & D1"],
    image: etiketCepatPreview,
    imageFit: "cover",
    visualSummary: {
      id: [
        "Offline-first PWA: IndexedDB + Workbox precaching",
        "ESC/POS Raster 384px (203 DPI) via Web Bluetooth & Serial",
        "Cloudflare D1 PBKDF2 Sync · CWE-1236 · CSP & PNG Magic Bytes",
      ],
      en: [
        "Offline-first PWA: IndexedDB + Workbox precaching",
        "ESC/POS Raster 384px (203 DPI) via Web Bluetooth & Serial",
        "Cloudflare D1 PBKDF2 Sync · CWE-1236 · CSP & PNG Magic Bytes",
      ],
    },
    credit: { id: "PWA Produksi · Repo Privat (Cloudflare Pages)", en: "Production PWA · Private Repo (Cloudflare Pages)" },
    github: null,
    live: "https://etiket-cepat.pages.dev/",
    demoNote: {
      id: "Cara Uji Coba Demo (Tanpa Printer Fisik): Isi formulir obat, cek Live Preview 1-Bit Monokrom, kelola Master Obat, kalibrasi tata letak, impor Excel/CSV, hingga unduh hasil cetak digital lewat Unduh PNG Strip. Cetak langsung via Bluetooth (BLE) / COM Port ditujukan untuk printer thermal 48mm (Phomemo T02 / AIMO) di Chrome/Edge desktop, Chrome Android, atau Bluefy iOS.",
      en: "How to Test the Demo (No Physical Printer Needed): Fill out the medication form, inspect the 1-Bit Monochrome Live Preview, manage the Medicine Master, calibrate layout coordinates, import Excel/CSV files, and export digital labels via Download PNG Strip. Direct Bluetooth (BLE) / COM Port printing targets 48mm thermal printers (Phomemo T02 / AIMO) on desktop Chrome/Edge, Android Chrome, or iOS Bluefy.",
    },
    verificationMetrics: [
      {
        metric: { id: "Automated Test Suite", en: "Automated Test Suite" },
        result: { id: "34 automated tests (unit/integration & security regression)", en: "34 automated tests (unit/integration & security regression)" },
      },
      {
        metric: { id: "Optimasi Bundle (Dynamic Import)", en: "Bundle Optimization (Dynamic Import)" },
        result: { id: "Bundle utama ~316 kB; chunk xlsx@0.20.3 (~500 kB) dimuat on-demand", en: "Main bundle ~316 kB; xlsx@0.20.3 (~500 kB) chunk lazy-loaded on demand" },
      },
      {
        metric: { id: "Kriptografi & Sync Hardening", en: "Cryptography & Sync Hardening" },
        result: { id: "PBKDF2 SHA-256 (100.000 iterasi) + constant-time + 409 VERSION_CONFLICT", en: "PBKDF2 SHA-256 (100,000 iterations) + constant-time + 409 VERSION_CONFLICT" },
      },
      {
        metric: { id: "Validasi Upload & Ekspor CSV", en: "Upload & CSV Export Hardening" },
        result: { id: "PNG Magic Bytes (max 2 MB) + Anti-CSV Formula Injection (CWE-1236)", en: "PNG Magic Bytes (max 2 MB) + Anti-CSV Formula Injection (CWE-1236)" },
      },
    ],
  },
  {
    slug: "academic-task-management-system",
    n: "04",
    title: {
      id: "Sistem Manajemen Tugas Akademik",
      en: "Academic Task Management System",
    },
    category: "Full-Stack Web",
    featured: true,
    role: { id: "Full-Stack Developer", en: "Full-Stack Developer" },
    year: "2026",
    blurb: {
      id: "Platform produktivitas akademik full-stack dengan Laravel, Inertia.js, React, dan PostgreSQL untuk melacak tugas mata kuliah, beban SKS, dan alur Kanban, lengkap dengan Guest Demo interaktif.",
      en: "Full-stack academic productivity platform built with Laravel, Inertia.js, React, and PostgreSQL for tracking course assignments, SKS credit loads, and Kanban workflows, including an interactive Guest Demo.",
    },
    problem: {
      id: "Mahasiswa yang mengambil banyak mata kuliah dengan bobot SKS berbeda sering mengandalkan spreadsheet terpisah atau daftar tugas biasa yang tidak menghubungkan tenggat waktu dengan beban SKS.",
      en: "University students juggling multiple courses and SKS weights often rely on scattered spreadsheets or generic to-do lists that do not connect assignment deadlines with course credit load.",
    },
    architecture: {
      id: [
        "Arsitektur monolith-modern menggunakan controller Laravel yang terhubung ke React melalui Inertia.js tanpa duplikasi boilerplate REST API terpisah.",
        "Skema relasional PostgreSQL untuk memodelkan pengguna, mata kuliah, bobot SKS, status tugas, dan tenggat waktu.",
        "Papan Kanban interaktif di frontend dengan pembaruan state responsif serta jalur masuk Guest Demo yang langsung dapat diuji.",
      ],
      en: [
        "Monolith-modern architecture using Laravel backend controllers coupled with React via Inertia.js (no separate REST boilerplate drift).",
        "PostgreSQL relational schema modeling users, courses, SKS credit weights, task statuses, and deadline states.",
        "Interactive Kanban board on the frontend with responsive state updates and an accessible Guest Demo entry point.",
      ],
    },
    securityHighlights: {
      id: [
        "Otorisasi sisi server yang membatasi akses tugas dan mata kuliah sesuai pengguna terautentikasi atau sesi guest terisolasi.",
        "Proteksi CSRF dan validasi form request ditangani langsung di lapisan Laravel sebelum disimpan ke basis data.",
      ],
      en: [
        "Server-side authorization scoping tasks and courses to the authenticated user or isolated guest session.",
        "CSRF protection and validated form requests handled cleanly at the Laravel layer before database persistence.",
      ],
    },
    tradeoffs: {
      id: [
        "Memilih Laravel + Inertia.js dibanding SPA + API terpisah agar routing type-safe dari server lebih cepat dirilis sambil mempertahankan interaktivitas drag-and-drop React.",
        "Menyediakan mode Guest Demo bawaan agar perekrut dan penguji dapat langsung meninjau alur kerja inti tanpa mendaftar akun.",
      ],
      en: [
        "Chose Laravel + Inertia.js over a decoupled SPA + API to ship type-safe, server-driven routing faster while keeping React interactivity for Kanban drag-and-drop.",
        "Provided a built-in Guest Demo mode so recruiters and evaluators can inspect core workflows immediately without registering an account.",
      ],
    },
    outcomes: {
      id: [
        "Berhasil dirilis live dan dapat langsung diuji publik melalui akses Guest Demo.",
        "Menyatukan pemantauan SKS, visibilitas tenggat waktu, dan pelacakan tugas Kanban dalam satu ruang kerja responsif.",
      ],
      en: [
        "Deployed live and publicly testable with built-in Guest Demo access.",
        "Unified SKS monitoring, deadline visibility, and Kanban task tracking in a single responsive workspace.",
      ],
    },
    tags: ["Laravel", "React", "Inertia.js", "PostgreSQL", "Tailwind CSS"],
    image: taskManagerPreview,
    imageFit: "cover",
    credit: { id: "Aplikasi Live dengan Guest Demo", en: "Live app with Guest Demo" },
    github: "https://github.com/lelyonn/ManajemenTugasKuliah",
    live: "https://manajemen-tugas-kuliah-nu.vercel.app",
    demoNote: {
      id: "Guest Demo tersedia langsung di dalam aplikasi live (tidak perlu mendaftar manual).",
      en: "Guest Demo is available directly inside the live application (no manual signup required).",
    },
  },
  {
    slug: "homelab-mini-soc-hybrid",
    n: "05",
    title: {
      id: "Homelab Mini SOC (Arsitektur Hybrid)",
      en: "Homelab Mini SOC (Hybrid Architecture)",
    },
    category: "Cyber Security",
    featured: true,
    role: { id: "Security Infrastructure & SOC Engineer", en: "Security Infrastructure & SOC Engineer" },
    year: "2026",
    blurb: {
      id: "SOC hybrid hemat resource di Proxmox VE dan VPS publik (< 4 GB RAM/node), menggabungkan Tailscale Zero-Trust ACL, pipeline log Grafana Loki + Rsyslog, CrowdSec IPS di DOCKER-USER, dan jebakan deception.",
      en: "Resource-constrained hybrid SOC built across Proxmox VE and a public VPS (< 4 GB RAM/node), combining Tailscale Zero-Trust ACLs, Grafana Loki + Rsyslog log pipeline, CrowdSec IPS on DOCKER-USER, and deception traps.",
    },
    problem: {
      id: "Stack SIEM enterprise standar (ELK atau Wazuh) melampaui batas RAM < 4 GB per node, sementara container Docker yang terekspos publik kerap melewati aturan UFW host melalui Docker NAT kecuali ditahan secara eksplisit di chain iptables DOCKER-USER.",
      en: "Standard enterprise SIEM stacks (ELK or Wazuh) exceed < 4 GB RAM limits per node, while public-facing Docker containers routinely bypass host UFW rules via Docker NAT unless explicitly enforced in the iptables DOCKER-USER chain.",
    },
    architecture: {
      id: [
        "Topologi hybrid 2-node: VM SIEM Kampus di Proxmox VE (4 CPU, 3.8 GiB RAM, Ubuntu 24.04 LTS) + VPS Sensor/Target Publik (2 CPU, 3.6 GiB RAM) dengan drop-in systemd wait-tailscale.conf serta container hardened (mem_limit, cpus, pids_limit, no-new-privileges).",
        "Overlay Zero-Trust melalui Tailscale Mesh VPN dengan ACL berbasis tag yang hanya mengizinkan tag:sensor -> tag:siem port 3100/tcp serta memblokir akses SSH dan Grafana lintas node.",
        "Pipeline telemetri LGTM ringan: Docker syslog driver (udp://127.0.0.1:514, RFC 5424) -> Rsyslog splitter (/etc/rsyslog.d/30-mini-soc.conf) -> Promtail 3.6.8 (127.0.0.1:1514) -> Grafana Loki 3.7.10 (retensi 336h) -> Grafana 13.3.2 (3 rule alert dievaluasi tiap 1m ke Telegram Bot).",
        "Lapisan IPS aktif dengan CrowdSec v1.8.2 + crowdsec-firewall-bouncer-iptables v0.0.38 yang menerapkan pemblokiran di chain INPUT dan DOCKER-USER dengan whitelist Tailscale CGNAT.",
      ],
      en: [
        "Hybrid 2-node topology: Proxmox VE Campus SIEM VM (4 CPU, 3.8 GiB RAM, Ubuntu 24.04 LTS) + Public Sensor/Target VPS (2 CPU, 3.6 GiB RAM) with wait-tailscale.conf systemd drop-in and hardened containers (mem_limit, cpus, pids_limit, no-new-privileges).",
        "Zero-Trust overlay via Tailscale Mesh VPN with tag-based ACLs allowing only tag:sensor -> tag:siem port 3100/tcp while denying cross-node SSH and Grafana exposure.",
        "Lightweight LGTM telemetry pipeline: Docker syslog driver (udp://127.0.0.1:514, RFC 5424) -> Rsyslog splitter (/etc/rsyslog.d/30-mini-soc.conf) -> Promtail 3.6.8 (127.0.0.1:1514) -> Grafana Loki 3.7.10 (336h retention) -> Grafana 13.3.2 (3 alert rules evaluated every 1m to Telegram Bot).",
        "Active IPS layer with CrowdSec v1.8.2 + crowdsec-firewall-bouncer-iptables v0.0.38 enforcing bans across both INPUT and DOCKER-USER chains with Tailscale CGNAT whitelisting.",
      ],
    },
    securityHighlights: {
      id: [
        "Menghilangkan mount /var/run/docker.sock pada Promtail 3.6.8 (yang tidak memiliki dukungan libsystemd/journald) dengan meneruskan stdout container lewat Rsyslog RFC 5424 syslog UDP.",
        "Mengatasi konflik rewrite JSON multi-baris fs.writeFileSync() untuk CrowdSec dengan membuat stream append-only di /var/log/mini-soc/web-honeypot.log beserta logrotate.",
        "Menutup celah bypass UFW akibat Docker NAT menggunakan aturan bouncer firewall CrowdSec di chain iptables DOCKER-USER serta mengikat OWASP Juice Shop ke profil Compose on-demand khusus Tailscale.",
      ],
      en: [
        "Eliminated /var/run/docker.sock exposure on Promtail 3.6.8 (which lacks libsystemd/journald) by routing container stdout through Rsyslog RFC 5424 syslog UDP.",
        "Resolved fs.writeFileSync() multi-line JSON rewrite conflict for CrowdSec by introducing an append-only stream at /var/log/mini-soc/web-honeypot.log with logrotate.",
        "Closed the Docker NAT UFW-bypass gap using CrowdSec firewall bouncer rules in the iptables DOCKER-USER chain and bound OWASP Juice Shop to an on-demand Tailscale-only Compose profile.",
      ],
    },
    tradeoffs: {
      id: [
        "Memilih Grafana Loki + Promtail + CrowdSec dibanding Wazuh/ELK agar konsumsi memori tetap jauh di bawah 4 GB RAM per node.",
        "Menggunakan profil Docker Compose on-demand untuk target rentan (OWASP Juice Shop) guna meminimalkan durasi paparan di VPS publik.",
      ],
      en: [
        "Selected Grafana Loki + Promtail + CrowdSec over Wazuh/ELK specifically to keep memory footprint well below 4 GB RAM per node.",
        "Used on-demand Docker Compose profiles for intentionally vulnerable targets (OWASP Juice Shop) to minimize continuous exposure window on the public VPS.",
      ],
    },
    outcomes: {
      id: [
        "Pemakaian resource rendah terverifikasi lewat docker stats & free -h: 942 MiB / 3.8 GiB di node SIEM dan 949 MiB / 3.6 GiB di node Sensor.",
        "Teruji menghadapi serangan nyata: auto-ban SSH brute force pada INPUT, auto-ban probe honeypot custom pada DOCKER-USER, deteksi LogQL SQLi auth bypass (' OR 1=1--) di Juice Shop, serta isolasi port Zero-Trust (3100 terbuka, 22 & 3000 terblokir).",
        "Disusun sebagai rancangan praktikum 5 modul untuk mata kuliah Sistem Keamanan Data di D3 Teknik Informatika UNS.",
      ],
      en: [
        "Verified low footprint via docker stats & free -h: 942 MiB / 3.8 GiB on SIEM node and 949 MiB / 3.6 GiB on Sensor node.",
        "Validated real-world SSH brute force auto-ban on INPUT, custom honeypot probe auto-ban on DOCKER-USER, SQLi auth bypass (' OR 1=1--) LogQL detection on Juice Shop, and Zero-Trust port isolation (3100 open, 22 & 3000 blocked).",
        "Proposed as a 5-module hands-on practicum blueprint for the Sistem Keamanan Data course at D3 Informatics Engineering UNS.",
      ],
    },
    tags: ["Grafana Loki", "CrowdSec IPS", "Tailscale ACL", "Proxmox VE", "Docker Hardening", "iptables"],
    image: miniSocDiagram,
    imageFit: "contain",
    imageBg: "light",
    visualSummary: {
      id: [
        "Sensor VPS (949 MiB RAM) -> Rsyslog RFC 5424 -> Promtail -> Tailscale ACL (3100/tcp)",
        "SIEM Proxmox VM (942 MiB RAM) -> Loki 3.7 (336h) -> Alert Grafana 13.3 -> Telegram Bot",
        "CrowdSec v1.8.2 + iptables Bouncer -> Auto-Ban INPUT & DOCKER-USER",
      ],
      en: [
        "Sensor VPS (949 MiB RAM) -> Rsyslog RFC 5424 -> Promtail -> Tailscale ACL (3100/tcp only)",
        "SIEM Proxmox VM (942 MiB RAM) -> Loki 3.7 (336h) -> Grafana 13.3 Alerts -> Telegram Bot",
        "CrowdSec v1.8.2 + iptables Bouncer -> INPUT & DOCKER-USER Auto-Ban",
      ],
    },
    credit: { id: "Arsitektur Hybrid · PDF 14 Halaman", en: "Hybrid Architecture · 14-Page PDF" },
    github: null,
    live: null,
    reportHref: miniSocReportPdf,
    benchmarks: [
      {
        node: "VM Kampus",
        service: "mini-soc-loki-1",
        role: { id: "Agregator & Penyimpanan Log", en: "Log Aggregator & Storage" },
        cpu: "17.22%",
        memory: "107.7 MiB / 1024 MiB (10.52%)",
      },
      {
        node: "VM Kampus",
        service: "mini-soc-grafana-1",
        role: { id: "Dashboard, LogQL & Alerting", en: "Dashboard, LogQL & Alerting" },
        cpu: "5.87%",
        memory: "306.2 MiB / 768 MiB (39.87%)",
      },
      {
        node: "VPS Pribadi",
        service: "web-honeypot",
        role: { id: "Fake Admin Honeypot (Port 80)", en: "Fake Admin Honeypot (Port 80)" },
        cpu: "0.00%",
        memory: "32.35 MiB / 256 MiB (12.64%)",
      },
      {
        node: "VPS Pribadi",
        service: "promtail-sensor",
        role: { id: "Pengirim Log (Tanpa docker.sock)", en: "Log Shipper (No docker.sock)" },
        cpu: "0.47%",
        memory: "23 MiB / 256 MiB (8.98%)",
      },
      {
        node: "VPS Pribadi",
        service: "juice-shop",
        role: { id: "Target Web (On-Demand)", en: "Web Target (On-Demand)" },
        cpu: "0.41%",
        memory: "110.7 MiB / 512 MiB (21.63%)",
      },
      {
        node: "VPS + SIEM",
        service: "Host + Rsyslog + CrowdSec",
        role: { id: "Total Footprint per Node", en: "Total Node Footprint" },
        cpu: "Low",
        memory: "Sensor: 949 MiB / 3.6 GiB · SIEM: 942 MiB / 3.8 GiB",
      },
    ],
    modules: [
      {
        module: "Modul 1",
        topic: { id: "Keamanan Jaringan & Zero Trust ACL", en: "Network Security & Zero Trust ACL" },
        activity: {
          id: "Konfigurasi Tailscale mesh VPN, isolasi tag:sensor vs tag:siem, dan aturan JSON ACL.",
          en: "Configure Tailscale mesh VPN, tag:sensor vs tag:siem isolation, and ACL JSON rules.",
        },
        verification: {
          id: "Uji isolasi nc -zv (port 3100 terbuka, port 22 & 3000 ditolak).",
          en: "nc -zv isolation test (port 3100 open, ports 22 & 3000 denied).",
        },
      },
      {
        module: "Modul 2",
        topic: { id: "Keamanan Container & Least Privilege", en: "Container Security & Least Privilege" },
        activity: {
          id: "Hapus /var/run/docker.sock, terapkan no-new-privileges, bind IP privat, dan syslog UDP.",
          en: "Remove /var/run/docker.sock, enforce no-new-privileges, private IP bind, and syslog UDP.",
        },
        verification: {
          id: "Cek mount via docker inspect & binding port via ss -tulpn.",
          en: "docker inspect mounts & ss -tulpn port binding check.",
        },
      },
      {
        module: "Modul 3",
        topic: { id: "Simulasi Serangan Web & Pemetaan Ancaman", en: "Web Attack Simulation & Threat Mapping" },
        activity: {
          id: "Simulasi brute force kredensial di Fake Admin Honeypot dan SQLi di OWASP Juice Shop.",
          en: "Simulate credential brute force on Fake Admin Honeypot and SQLi on OWASP Juice Shop.",
        },
        verification: {
          id: "Telemetri MITRE ATT&CK T1110 & indikator payload SQLi.",
          en: "MITRE ATT&CK T1110 telemetry & SQLi payload indicators.",
        },
      },
      {
        module: "Modul 4",
        topic: { id: "Centralized Logging, LogQL & Alerting", en: "Centralized Logging, LogQL & Alerting" },
        activity: {
          id: "Korelasi log SSH, honeypot, dan container di Grafana Explore dengan rule alert Telegram.",
          en: "Correlate SSH, honeypot, and container logs in Grafana Explore with Telegram alert rules.",
        },
        verification: {
          id: "Query LogQL & bukti notifikasi firing/resolved real-time di Telegram.",
          en: "LogQL queries & real-time Telegram firing/resolved proof.",
        },
      },
      {
        module: "Modul 5",
        topic: { id: "Intrusion Prevention & Active Response", en: "Intrusion Prevention & Active Response" },
        activity: {
          id: "Bangun parser/skenario CrowdSec custom dan tutup celah Docker NAT vs UFW.",
          en: "Build custom CrowdSec parser/scenario and close the Docker NAT vs UFW gap.",
        },
        verification: {
          id: "Bukti auto-ban pada cscli decisions list & chain iptables DOCKER-USER.",
          en: "cscli decisions list & iptables DOCKER-USER auto-ban proof.",
        },
      },
    ],
  },
  {
    slug: "sif-2026-e-ticketing-platform",
    n: "06",
    title: {
      id: "Backend E-Ticketing & Registrasi SIF 2026",
      en: "SIF 2026 E-Ticketing & Registration Backend",
    },
    category: "Full-Stack Web",
    featured: true,
    role: { id: "Backend Engineer (Panitia Acara)", en: "Backend Engineer (Event Committee)" },
    year: "2026",
    blurb: {
      id: "Backend registrasi seminar dan e-ticketing otomatis untuk Smart IT Festival 2026 (~500 peserta terdaftar), menangani validasi multi-sesi, kode tiket unik, sinkronisasi Google Sheets, dan email transaksional.",
      en: "Production seminar registration and automated e-ticketing backend for Smart IT Festival 2026 (~500 registered participants), handling multi-session validation, unique ticket generation, Google Sheets sync, and transactional email delivery.",
    },
    problem: {
      id: "Seminar nasional berskala kampus membutuhkan registrasi lintas sesi yang andal tanpa kode tiket ganda, data tidak valid, atau penyalinan spreadsheet manual oleh panitia.",
      en: "Campus-scale national seminars require reliable registration across multiple sessions without duplicate ticket codes, malformed submissions, or manual spreadsheet copying by the committee.",
    },
    architecture: {
      id: [
        "Route handler backend Next.js + TypeScript yang memvalidasi payload registrasi multi-sesi dengan skema Zod yang ketat.",
        "Generator kode tiket unik otomatis yang dipasangkan dengan pengiriman email transaksional untuk konfirmasi instan peserta.",
        "Pipeline sinkronisasi langsung yang mencatat pendaftar terverifikasi ke Google Sheets untuk operasional check-in panitia secara real-time.",
      ],
      en: [
        "Next.js + TypeScript backend route handlers validating incoming multi-session registration payloads with strict Zod schemas.",
        "Automated unique ticket code generator paired with transactional email dispatching for immediate participant confirmation.",
        "Live synchronization pipeline pushing verified registrant records into Google Sheets for real-time committee check-in operations.",
      ],
    },
    securityHighlights: {
      id: [
        "Validasi input tingkat skema via Zod untuk menolak payload registrasi yang dimanipulasi atau tidak lengkap sebelum diproses.",
        "Pengecekan keunikan di sisi server serta pengelolaan kredensial API yang terkontrol untuk Google Sheets dan mail transport.",
      ],
      en: [
        "Schema-level input validation via Zod rejecting tampered or incomplete registration payloads before persistence.",
        "Server-side uniqueness checks and controlled API credential handling for Google Sheets and mail transport.",
      ],
    },
    tradeoffs: {
      id: [
        "Mengintegrasikan Google Sheets API sebagai datastore operasional alih-alih membangun dashboard CRUD admin terpisah agar panitia non-teknis dapat langsung memverifikasi check-in.",
      ],
      en: [
        "Integrated Google Sheets API as the operational datastore instead of building a separate admin CRUD dashboard so non-technical committee staff could verify check-ins immediately.",
      ],
    },
    outcomes: {
      id: [
        "Dirilis dan dioperasikan langsung untuk Smart IT Festival 2026 (Emailkomp UNS), memproses ~500 peserta terdaftar yang tersinkronisasi ke spreadsheet check-in panitia.",
        "Menghilangkan pembuatan tiket manual dan input ulang data peserta di seluruh sesi seminar multi-hari.",
      ],
      en: [
        "Deployed and operated live for Smart IT Festival 2026 (Emailkomp UNS), processing ~500 registered participants synced to the committee check-in spreadsheet.",
        "Eliminated manual ticket generation and participant data entry across multi-day seminar sessions.",
      ],
    },
    tags: ["Next.js", "TypeScript", "Zod", "Google Sheets API", "Transactional Email"],
    image: sifLogo,
    imageFit: "contain",
    credit: { id: "Platform Acara Produksi", en: "Production Event Platform" },
    github: null,
    live: "https://e-ticketing-sif-2026.vercel.app/",
  },
  {
    slug: "deception-honeypot-intelligence-platform",
    n: "07",
    title: {
      id: "Platform Intelijen Deception Honeypot",
      en: "Deception Honeypot Intelligence Platform",
    },
    category: "Cyber Security",
    featured: true,
    role: { id: "Penulis Tool Keamanan", en: "Security Tool Author" },
    year: "2026",
    blurb: {
      id: "Honeypot login admin tiruan berbasis Node.js yang merekam percobaan login tidak sah, memetakan fingerprint pelaku, mengelompokkan sesi serangan, memperkaya metadata IP, dan menyusun laporan insiden terstruktur.",
      en: "Lightweight Node.js deceptive admin-login honeypot that captures unauthorized login attempts, fingerprints actors, groups attack sessions, enriches IP metadata, and generates structured incident reports.",
    },
    problem: {
      id: "Log akses web standar hanya mencatat request HTTP mentah tanpa membedakan credential stuffing otomatis dari enumerasi terarah, sehingga proses triage menjadi bising.",
      en: "Standard web access logs record raw HTTP hits without distinguishing automated credential stuffing from targeted enumeration, making triage noisy.",
    },
    architecture: {
      id: [
        "Permukaan login umpan berbasis Node.js yang meniru portal admin untuk menarik scanner otomatis dan serangan brute-force.",
        "Mesin korelasi sesi dan fingerprinting pelaku yang mengelompokkan probe berulang berdasarkan IP, pola user-agent, dan payload kredensial.",
        "Pipeline pengayaan metadata IP yang menghasilkan ringkasan insiden terstruktur untuk peninjauan ancaman dan penyetelan aturan SOC.",
      ],
      en: [
        "Node.js decoy login surface mimicking an administrative portal to attract automated scanners and brute-force attempts.",
        "Session correlation and actor fingerprinting engine grouping repeated probes by IP, user-agent patterns, and credential payloads.",
        "IP metadata enrichment pipeline generating structured incident summaries suitable for threat review and SOC rule tuning.",
      ],
    },
    securityHighlights: {
      id: [
        "Tidak ada fungsionalitas administratif nyata di balik endpoint umpan; dibangun murni untuk menangkap telemetri serangan.",
        "Diintegrasikan langsung sebagai sensor web pada node Hybrid Mini SOC dengan pemetaan ke MITRE ATT&CK T1110.",
      ],
      en: [
        "Zero real administrative functionality exposed behind the decoy endpoint; built strictly for telemetry capture.",
        "Later integrated directly into the Hybrid Mini SOC sensor node mapped to MITRE ATT&CK T1110.",
      ],
    },
    tradeoffs: {
      id: [
        "Dibangun dengan Node.js yang ringan dibanding stack Cowrie/medium-interaction penuh agar mudah dijalankan di VPS berukuran kecil.",
      ],
      en: [
        "Built in lightweight Node.js rather than a full Cowrie/medium-interaction stack to keep deployment portable across small VPS instances.",
      ],
    },
    outcomes: {
      id: [
        "Repositori open-source dipublikasikan di GitHub.",
        "Digunakan aktif sebagai sensor deception web di dalam arsitektur Hybrid Mini SOC.",
      ],
      en: [
        "Open-source repository published on GitHub.",
        "Actively reused as the web deception sensor inside the Hybrid Mini SOC architecture.",
      ],
    },
    tags: ["Node.js", "Threat Intelligence", "Deception", "MITRE T1110", "Incident Response"],
    image: honeypotPreview,
    imageFit: "cover",
    credit: { id: "Repo GitHub Open-Source", en: "Open-source GitHub repo" },
    github: "https://github.com/lelyonn/fake-admin-login-honeypot",
    live: null,
  },
  {
    slug: "church-profile-website",
    n: "08",
    title: {
      id: "Website Profil Gereja",
      en: "Church Profile Website",
    },
    category: "Client & Archive",
    featured: false,
    role: { id: "Frontend Developer", en: "Frontend Developer" },
    year: "2026",
    blurb: {
      id: "Website profil publik responsif untuk organisasi gereja lokal guna menyajikan jadwal ibadah, pelayanan, dan akses kontak secara rapi di perangkat mobile maupun desktop.",
      en: "Responsive public-facing profile website built for a local church organization to present worship schedules, ministries, and contact access cleanly across mobile and desktop devices.",
    },
    problem: {
      id: "Organisasi komunitas lokal membutuhkan kehadiran web publik yang mudah diakses dan ramah mobile untuk membagikan informasi ibadah serta detail kontak secara jelas.",
      en: "A local community organization needed an accessible, mobile-friendly public web presence to share service information and contact details clearly.",
    },
    architecture: {
      id: [
        "Frontend responsif yang di-deploy di Vercel dengan hierarki bagian yang jelas untuk identitas, program pelayanan, dan lokasi/kontak.",
      ],
      en: [
        "Clean responsive frontend deployed on Vercel with clear section hierarchy for identity, ministry programs, and location/contact details.",
      ],
    },
    securityHighlights: {
      id: [
        "Permukaan pengiriman statis dengan jejak serangan minimal dan deployment HTTPS penuh.",
      ],
      en: [
        "Static delivery surface with minimal attack footprint and strict HTTPS deployment.",
      ],
    },
    tradeoffs: {
      id: [
        "Arsitektur sengaja dibuat statis tanpa basis data CMS yang tidak diperlukan agar organisasi tidak terbebani biaya maupun perawatan.",
      ],
      en: [
        "Kept the architecture intentionally static without an unnecessary CMS database so the organization incurs zero maintenance overhead.",
      ],
    },
    outcomes: {
      id: [
        "Dirilis ke produksi dan dapat diakses publik.",
      ],
      en: [
        "Shipped live to production and publicly accessible.",
      ],
    },
    tags: ["Responsive Design", "Frontend", "Vercel"],
    image: churchWebsitePreview,
    imageFit: "cover",
    credit: { id: "Situs Klien Live", en: "Live Client Site" },
    github: null,
    live: "https://geisccc.my.id/",
  },
];

export const credentials: Credential[] = [
  {
    index: "01",
    title: "AWS Academy Cloud Foundations",
    issuer: "AWS Academy",
    year: "2026",
    category: "Cloud & Systems",
    featured: true,
    description: {
      id: "Konsep arsitektur cloud, layanan inti komputasi/penyimpanan/jaringan AWS, model tanggung jawab bersama keamanan IAM, serta dasar penetapan biaya.",
      en: "Cloud architecture concepts, core AWS compute/storage/networking services, IAM security shared responsibility, and pricing fundamentals.",
    },
    tags: ["AWS", "Cloud Security", "Architecture"],
    credentialType: { id: "Lencana kelulusan pelatihan", en: "Graduate training badge" },
    mediaHref: awsCloudFoundationsWebp,
  },
  {
    index: "02",
    title: "CCNA: Introduction to Networks",
    issuer: "Cisco Networking Academy",
    year: "2026",
    category: "Networking & Security",
    featured: true,
    description: {
      id: "Model OSI/TCP-IP, Ethernet, subnetting IPv4/IPv6, switching, routing dasar, serta diagnostik konektivitas tingkat paket.",
      en: "OSI/TCP-IP models, Ethernet, IPv4/IPv6 subnetting, switching, basic routing, and packet-level connectivity diagnostics.",
    },
    tags: ["Networking", "TCP/IP", "Cisco"],
    credentialType: { id: "Sertifikat kursus", en: "Course certificate" },
    mediaHref: ccnaIntroductionWebp,
  },
  {
    index: "03",
    title: "Industrial IoT and Control Systems in Energy",
    issuer: "Cisco Networking Academy · UNS",
    year: "2026",
    category: "Networking & Security",
    featured: false,
    description: {
      id: "Arsitektur Industrial IoT, telemetri OT/ICS, konektivitas sensor-ke-cloud, serta dasar keamanan operasional pada sistem kendali energi.",
      en: "Industrial IoT architectures, OT/ICS telemetry, sensor-to-cloud connectivity, and operational security fundamentals for energy control systems.",
    },
    tags: ["Industrial IoT", "ICS / OT", "Cisco"],
    credentialType: { id: "Sertifikat kursus", en: "Course certificate" },
    mediaHref: industrialIotEnergyWebp,
  },
  {
    index: "04",
    title: "Red Hat System Administration",
    issuer: "Red Hat Academy",
    year: "2025",
    category: "Cloud & Systems",
    featured: true,
    description: {
      id: "Operasi CLI Linux, izin pengguna/grup, layanan systemd, manajemen filesystem, dan alur kerja administrasi server.",
      en: "Linux CLI operations, user/group permissions, systemd services, filesystem management, and server administration workflows.",
    },
    tags: ["Linux", "Red Hat", "SysAdmin"],
    credentialType: { id: "Sertifikat kursus", en: "Course certificate" },
    mediaHref: redHatWebp,
  },
  {
    index: "05",
    title: "Database Design",
    issuer: "Oracle Academy",
    year: "2026",
    category: "Data & Fundamentals",
    featured: false,
    description: {
      id: "Pemodelan relasional, perancangan ERD, normalisasi, constraint integritas, dan perencanaan skema SQL terstruktur.",
      en: "Relational modeling, ERD design, normalization, constraints, and structured SQL schema planning.",
    },
    tags: ["SQL", "Data Modeling", "Oracle"],
    credentialType: { id: "Sertifikat penyelesaian", en: "Award of completion" },
    mediaHref: databaseDesignWebp,
  },
  {
    index: "06",
    title: "Operating Systems Fundamentals",
    issuer: "Universitas Sebelas Maret",
    year: "2025",
    category: "Cloud & Systems",
    featured: false,
    description: {
      id: "Manajemen proses, penjadwalan CPU, alokasi memori, konkurensi, dan internal filesystem.",
      en: "Process management, CPU scheduling, memory allocation, concurrency, and filesystem internals.",
    },
    tags: ["OS Internals", "Systems", "Academic"],
    credentialType: { id: "Sertifikat mata kuliah", en: "Course certificate" },
    mediaHref: operatingSystemWebp,
  },
  {
    index: "07",
    title: "IT Essentials",
    issuer: "Cisco Networking Academy",
    year: "2025",
    category: "Data & Fundamentals",
    featured: false,
    description: {
      id: "Diagnostik perangkat keras, konfigurasi sistem operasi, jaringan dasar, dan alur troubleshooting keamanan.",
      en: "Hardware diagnostics, OS configuration, foundational networking, and security troubleshooting workflows.",
    },
    tags: ["Systems", "Troubleshooting", "Cisco"],
    credentialType: { id: "Sertifikat kursus", en: "Course certificate" },
    mediaHref: itEssentialsWebp,
  },
];

export const education = {
  institution: {
    id: "Universitas Sebelas Maret (UNS) · Surakarta, Indonesia",
    en: "Sebelas Maret University (UNS) · Surakarta, Indonesia",
  } satisfies LocalizedText,
  degree: {
    id: "D3 Teknik Informatika · IPK 3.88 / 4.00",
    en: "Diploma III (Associate Degree) Informatics Engineering · GPA 3.88 / 4.00",
  } satisfies LocalizedText,
  period: {
    id: "Agu 2025 – Jul 2028 (Estimasi)",
    en: "Aug 2025 – Jul 2028 (Expected)",
  } satisfies LocalizedText,
};

export const leadershipSummary = {
  title: {
    id: "Pengalaman Organisasi & Kepemimpinan",
    en: "Leadership & Organizational Experience",
  } satisfies LocalizedText,
  points: {
    id: [
      "Staff PSDM Emailkomp UNS (Jan – Des 2026): mengoordinasikan 3 program inti pengembangan mahasiswa (Audiensi Mahasiswa D3 TI / AMD, Prodi's Time, dan Magang Emailkomp / J2ME).",
      "Ketua Panitia Audiensi Mahasiswa D3 Teknik Informatika, Emailkomp UNS (Mei – Jun 2026): memimpin 21 panitia menyurvei 118 mahasiswa aktif dan memfasilitasi forum dialog formal bersama 52 mahasiswa, 11 dosen, dan 2 pimpinan Sekolah Vokasi UNS.",
      "Smart IT Festival (SIF) 2026, Emailkomp UNS (Jun – Sep 2026): membangun backend registrasi & portal absensi terverifikasi GPS serta mengelola check-in langsung untuk ~500 peserta pada seminar nasional 2 hari bersama NVIDIA, ELS.ID, dan WordPress.com.",
    ],
    en: [
      "Human Resource Development (PSDM) Staff, Emailkomp UNS (Jan – Dec 2026): coordinated 3 core student development programs including Audiensi Mahasiswa D3 Teknik Informatika (AMD), Prodi's Time campus orientation, and Magang Emailkomp (J2ME).",
      "Head of Committee, Audiensi Mahasiswa D3 Teknik Informatika, Emailkomp UNS (May – Jun 2026): led a 21-member committee surveying 118 active students and facilitated formal academic dialogue attended by 52 students, 11 lecturers, and 2 Sekolah Vokasi UNS officials.",
      "Smart IT Festival (SIF) 2026, Emailkomp UNS (Jun – Sep 2026): engineered the registration backend & GPS-verified attendance portal and streamlined live check-in for ~500 attendees across a 2-day national seminar featuring NVIDIA, ELS.ID, and WordPress.com.",
    ],
  } satisfies LocalizedList,
};

export const blogPosts: BlogPost[] = [
  {
    slug: "hybrid-mini-soc-architecture",
    title: {
      id: "Membangun Hybrid Mini SOC di Bawah 1 GB RAM/Node Tanpa docker.sock",
      en: "Building a Hybrid Mini SOC Under 1 GB RAM/Node Without docker.sock",
    },
    date: "26-11-2026",
    category: "Research",
    excerpt: {
      id: "Merancang lab keamanan defensif dua node lintas Proxmox VE dan VPS publik dengan Tailscale Zero Trust ACL, Rsyslog RFC 5424, Grafana Loki, dan CrowdSec IPS di DOCKER-USER.",
      en: "Engineering a two-node defensive security lab across Proxmox VE and a public VPS using Tailscale Zero Trust ACLs, Rsyslog RFC 5424, Grafana Loki, and CrowdSec IPS on DOCKER-USER.",
    },
    readingTime: { id: "6 menit baca", en: "6 min" },
    tags: ["Mini SOC", "Grafana Loki", "CrowdSec", "Tailscale Zero Trust", "Docker Hardening"],
    content: {
      id: `Stack SIEM skala enterprise seperti ELK atau Wazuh penuh dengan cepat melampaui anggaran **4 GB RAM per node** pada perangkat keras mahasiswa atau homelab. Tulisan ini merangkum laporan arsitektur dan verifikasi 14 halaman untuk **Hybrid Mini SOC** yang dibagi antara VM monitoring di Proxmox VE kampus (4 CPU, 3.8 GiB RAM) dan node sensor VPS publik (2 CPU, 3.6 GiB RAM).

## Arsitektur & Batas Zero-Trust

- **Nol Port Masuk di Kampus:** VM monitoring tidak membuka port publik apa pun di router kampus. Seluruh trafik lintas node berjalan melalui tunnel mesh terenkripsi Tailscale yang diatur ACL berbasis tag (\`tag:sensor\` -> \`tag:siem:3100\` saja; akses SSH dan UI Grafana dari sensor ke SIEM ditolak).
- **Hardening Container:** Setiap layanan mengunci versi image secara eksplisit serta menerapkan \`mem_limit\`, \`cpus\`, \`pids_limit\`, dan \`no-new-privileges:true\`, dengan retensi Loki dibatasi \`336h\` (14 hari).
- **Target Rentan On-Demand:** OWASP Juice Shop dijalankan di bawah profil Compose terisolasi (\`["target"]\`) yang diikat ketat ke antarmuka privat Tailscale.

## Tiga Masalah Rekayasa yang Diselesaikan

1. **Menghilangkan \`/var/run/docker.sock\` pada Promtail 3.6.8:** Me-mount Docker socket di VPS publik membuka jalur eskalasi host jika kolektor log disusupi, sedangkan image resmi \`grafana/promtail:3.6.8\` tidak memiliki dukungan \`libsystemd/journald\`. Solusi: container mencatat log melalui driver \`syslog\` Docker (\`udp://127.0.0.1:514\`, RFC 5424) ke ruleset Rsyslog terisolasi (\`/etc/rsyslog.d/30-mini-soc.conf\`) yang meneruskannya ke Promtail di \`127.0.0.1:1514\`.
2. **Mencegah Konflik Rewrite JSON bagi CrowdSec:** Node.js Fake Admin Honeypot menulis ulang \`data/login-attempts.json\` menggunakan \`fs.writeFileSync()\`, sehingga tidak aman di-tail sebagai log. Rsyslog memisahkan stdout container menjadi stream append-only di \`/var/log/mini-soc/web-honeypot.log\` dengan logrotate agar parser custom (\`custom/honeypot-logs\`) dan skenario leaky-bucket (\`custom/honeypot-bruteforce\`) CrowdSec memproses event secara andal.
3. **Menutup Celah Bypass Docker NAT vs UFW:** Port container Docker yang terekspos melewati aturan UFW host melalui chain NAT Docker. Memasang \`crowdsec-firewall-bouncer-iptables\` v0.0.38 pada chain \`INPUT\` dan \`DOCKER-USER\` (dengan whitelist Tailscale CGNAT \`100.64.0.0/10\`) menegakkan pemblokiran IP real-time baik untuk SSH host maupun trafik HTTP container.

## Benchmark Resource Terverifikasi

| Node | Container / Layanan | Peran | CPU | Memori Terpakai / Batas |
| --- | --- | --- | --- | --- |
| VM Kampus | mini-soc-loki-1 | Agregator & Penyimpanan Log | 17.22% | 107.7 MiB / 1024 MiB (10.52%) |
| VM Kampus | mini-soc-grafana-1 | Dashboard, LogQL & Alerting | 5.87% | 306.2 MiB / 768 MiB (39.87%) |
| VPS Pribadi | web-honeypot | Fake Admin Honeypot (Port 80) | 0.00% | 32.35 MiB / 256 MiB (12.64%) |
| VPS Pribadi | promtail-sensor | Pengirim Log (Tanpa docker.sock) | 0.47% | 23 MiB / 256 MiB (8.98%) |
| VPS Pribadi | juice-shop | Target Web (On-Demand) | 0.41% | 110.7 MiB / 512 MiB (21.63%) |
| Kedua Node | Total OS + Stack | Terverifikasi via free -h | Low | Sensor: 949 MiB · SIEM: 942 MiB |

## Validasi & Pemanfaatan Akademik

- **Auto-Ban SSH Brute Force & Honeypot:** Terverifikasi melalui alert Telegram real-time (Grafana Unified Alerting) serta pemblokiran IP otomatis pada \`cscli decisions list\` dan \`iptables DOCKER-USER\`.
- **Deteksi SQL Injection:** Eksploitasi OWASP Juice Shop dengan payload \`' OR 1=1--\` memicu deteksi LogQL (\`{container="juice-shop"} |= "Solved"\`) tanpa akses Docker socket.
- **Rancangan Praktikum UNS:** Disusun menjadi 5 modul praktik langsung untuk mata kuliah *Sistem Keamanan Data* di D3 Teknik Informatika UNS.

Laporan implementasi lengkap 14 halaman beserta diagram topologi, konfigurasi tersanitasi, dan tangkapan layar verifikasi terminal terlampir dalam format PDF.`,
      en: `Enterprise SIEM stacks such as ELK or full Wazuh deployments quickly exceed a **4 GB RAM per node** budget on student or homelab hardware. This writeup summarizes the 14-page architecture and verification report for a **Hybrid Mini SOC** split between a campus Proxmox VE monitoring VM (4 CPU, 3.8 GiB RAM) and a public VPS sensor node (2 CPU, 3.6 GiB RAM).

## Architecture & Zero-Trust Boundaries

- **Zero Inbound Campus Ports:** The monitoring VM opens no public ports on the campus router. All cross-node traffic rides an encrypted Tailscale mesh tunnel governed by tag-based ACLs (\`tag:sensor\` -> \`tag:siem:3100\` only; SSH and Grafana UI from sensor to SIEM are denied).
- **Container Hardening:** Every service pins explicit image versions and enforces \`mem_limit\`, \`cpus\`, \`pids_limit\`, and \`no-new-privileges:true\`, with Loki retention capped at \`336h\` (14 days).
- **On-Demand Vulnerable Target:** OWASP Juice Shop runs under an isolated Compose profile (\`["target"]\`) bound strictly to the private Tailscale interface.

## Three Engineering Problems Solved

1. **Eliminating \`/var/run/docker.sock\` on Promtail 3.6.8:** Mounting the Docker socket on a public VPS creates a host escalation path if the log collector is compromised, and the official \`grafana/promtail:3.6.8\` image lacks \`libsystemd/journald\` support. Solution: containers log via Docker's \`syslog\` driver (\`udp://127.0.0.1:514\`, RFC 5424) into an isolated Rsyslog ruleset (\`/etc/rsyslog.d/30-mini-soc.conf\`) that forwards to Promtail on \`127.0.0.1:1514\`.
2. **Preventing JSON Rewrite Conflicts for CrowdSec:** The Node.js Fake Admin Honeypot rewrites \`data/login-attempts.json\` via \`fs.writeFileSync()\`, making it unsafe for log tailing. Rsyslog splits container stdout into an append-only stream at \`/var/log/mini-soc/web-honeypot.log\` with logrotate so CrowdSec's custom parser (\`custom/honeypot-logs\`) and leaky-bucket scenario (\`custom/honeypot-bruteforce\`) process events reliably.
3. **Closing the Docker NAT vs UFW Bypass:** Exposed Docker container ports bypass host UFW rules via Docker's NAT chain. Deploying \`crowdsec-firewall-bouncer-iptables\` v0.0.38 on both \`INPUT\` and \`DOCKER-USER\` (with Tailscale CGNAT \`100.64.0.0/10\` whitelisted) enforces real-time IP bans for both host SSH and container HTTP traffic.

## Verified Resource Benchmarks

| Node | Container / Service | Role | CPU | Memory Usage / Limit |
| --- | --- | --- | --- | --- |
| VM Kampus | mini-soc-loki-1 | Log Aggregator & Storage | 17.22% | 107.7 MiB / 1024 MiB (10.52%) |
| VM Kampus | mini-soc-grafana-1 | Dashboard, LogQL & Alerting | 5.87% | 306.2 MiB / 768 MiB (39.87%) |
| VPS Pribadi | web-honeypot | Fake Admin Honeypot (Port 80) | 0.00% | 32.35 MiB / 256 MiB (12.64%) |
| VPS Pribadi | promtail-sensor | Log Shipper (No docker.sock) | 0.47% | 23 MiB / 256 MiB (8.98%) |
| VPS Pribadi | juice-shop | Web Target (On-Demand) | 0.41% | 110.7 MiB / 512 MiB (21.63%) |
| Both Nodes | Total OS + Stack | Verified via free -h | Low | Sensor: 949 MiB · SIEM: 942 MiB |

## Validation & Academic Utilization

- **SSH Brute Force & Honeypot Auto-Ban:** Verified real-time Telegram alerts (Grafana Unified Alerting) and automated IP bans in \`cscli decisions list\` and \`iptables DOCKER-USER\`.
- **SQL Injection Detection:** Exploiting OWASP Juice Shop with \`' OR 1=1--\` triggered LogQL detection (\`{container="juice-shop"} |= "Solved"\`) without Docker socket access.
- **UNS Practicum Blueprint:** Structured into 5 hands-on modules for the *Sistem Keamanan Data* course at D3 Informatics Engineering UNS.

The full 14-page implementation report with topology diagrams, sanitized configs, and terminal verification screenshots is attached in PDF format.`,
    },
    proofHref: miniSocReportPdf,
  },
  {
    slug: "cyber-academy-penetration-testing-challenge",
    title: {
      id: "Writeup Kerentanan Web: Kompetisi Pentest PT Vulnapp Cyber Academy",
      en: "Web Vulnerability Writeup: Cyber Academy's PT Vulnapp Challenge",
    },
    date: "17-04-2026",
    category: "Pentest Writeup",
    eventBadge: {
      id: "Kompetisi Pentest Cyber Academy · Batch 2 (2026)",
      en: "Cyber Academy Pentest Competition · Batch 2 (2026)",
    },
    excerpt: {
      id: "Writeup kompetisi penetration testing pada PT Vulnapp yang mencakup 10 temuan di SQL injection, unrestricted file upload, IDOR, penilaian CVSS, dan langkah remediasi.",
      en: "Competition penetration testing writeup on PT Vulnapp covering 10 findings across SQL injection, unrestricted file upload, IDOR, CVSS scoring, and remediation.",
    },
    readingTime: { id: "4 menit baca", en: "4 min" },
    tags: ["Web AppSec", "Pentest", "OWASP Top 10", "Competition Writeup"],
    content: {
      id: `Writeup ini mendokumentasikan hasil pengujian saya pada **Kompetisi Penetration Testing Cyber Academy (Batch 2 · 2026)** dengan target **PT Vulnapp**, sebuah aplikasi portal lowongan kerja yang disediakan sebagai studi kasus kompetisi.

Pengujian dilakukan pada 17-18 April 2026 menggunakan pendekatan grey-box untuk mengidentifikasi, memvalidasi, dan mendokumentasikan kelemahan keamanan yang berdampak pada kerahasiaan, integritas, dan ketersediaan aplikasi.

## Ruang Lingkup (Scope)

Pengujian berfokus pada aplikasi web utama di area permukaan serangan kritis berikut:

- Authentication bypass dan risiko pengambilalihan akun
- SQL Injection (auth, error-based, dan time-based blind)
- Sensitive data exposure dan kebocoran informasi
- Penanganan unrestricted file upload
- Kontrol akses (IDOR) dan manajemen sesi
- Konfigurasi header keamanan HTTP

## Metodologi

1. Reconnaissance dan pemetaan rute aplikasi
2. Analisis parameter serta intersepsi request HTTP (Burp Suite)
3. Controlled fuzzing dan eksploitasi proof-of-concept
4. Penilaian risiko menggunakan skor CVSS
5. Dokumentasi teknis dan perencanaan remediasi bagi developer

## Ringkasan Temuan Kerentanan

| No | Temuan | Tingkat Keparahan | Status |
| --- | --- | --- | --- |
| 1 | SQL Injection - Login Bypass | Critical | Open |
| 2 | SQL Injection - Error Based | Critical | Open |
| 3 | Time-Based Blind SQL Injection - Search Job | Critical | Open |
| 4 | Sensitive Data Exposure | Critical | Open |
| 5 | Unrestricted File Upload - Stored Arbitrary File | High | Open |
| 6 | Insecure Direct Object Reference - Job Enumeration | High | Open |
| 7 | Insecure Session Termination | Medium | Open |
| 8 | Weak Password Policy | Medium | Open |
| 9 | Missing Security Headers | Medium | Open |
| 10 | Information Disclosure - Nginx Version | Low | Open |

## Poin Utama & Fokus Remediasi

- Ganti query basis data berbasis penggabungan string dengan parameterized queries / prepared statements pada endpoint login maupun pencarian lowongan.
- Terapkan validasi tipe file di sisi server (inspeksi magic-byte, allowlist ekstensi, dan penyimpanan non-executable di luar webroot).
- Terapkan pemeriksaan otorisasi tingkat objek secara ketat pada resource lowongan serta invalidasi token sesi di sisi server saat logout.

Laporan teknis lengkap berisi bukti request/response dan langkah remediasi tersedia pada PDF terlampir.`,
      en: `This writeup documents my submission for the **Cyber Academy Penetration Testing Competition (Batch 2 · 2026)**, targeting **PT Vulnapp**, a vulnerable job portal web application provided for the challenge.

The assessment was conducted on 17-18 April 2026 using a grey-box testing approach to identify, validate, and document security weaknesses impacting application confidentiality, integrity, and availability.

## Scope

The assessment focused on the primary web application across critical attack surfaces:

- Authentication bypass and account takeover risk
- SQL Injection (auth, error-based, and time-based blind)
- Sensitive data exposure and information disclosure
- Unrestricted file upload handling
- Access control (IDOR) and session management
- HTTP security header configuration

## Methodology

1. Reconnaissance and application route mapping
2. Parameter analysis and HTTP request interception (Burp Suite)
3. Controlled fuzzing and proof-of-concept exploitation
4. Risk assessment using CVSS scoring
5. Technical documentation and developer remediation planning

## Vulnerability Summary

| No | Finding | Severity | Status |
| --- | --- | --- | --- |
| 1 | SQL Injection - Login Bypass | Critical | Open |
| 2 | SQL Injection - Error Based | Critical | Open |
| 3 | Time-Based Blind SQL Injection - Search Job | Critical | Open |
| 4 | Sensitive Data Exposure | Critical | Open |
| 5 | Unrestricted File Upload - Stored Arbitrary File | High | Open |
| 6 | Insecure Direct Object Reference - Job Enumeration | High | Open |
| 7 | Insecure Session Termination | Medium | Open |
| 8 | Weak Password Policy | Medium | Open |
| 9 | Missing Security Headers | Medium | Open |
| 10 | Information Disclosure - Nginx Version | Low | Open |

## Key Takeaways & Remediation Focus

- Replace string-concatenated database queries with parameterized queries / prepared statements across login and job search endpoints.
- Enforce server-side file type validation (magic-byte inspection, extension allowlists, non-executable storage outside webroot).
- Apply strict object-level authorization checks on job resources and invalidate server-side session tokens on logout.

The complete technical report with full request/response evidence and remediation steps is available in the attached PDF.`,
    },
    proofHref: pentestReportPdf,
  },
];

export const githubRepos: RepoHighlight[] = [
  {
    name: "ManajemenTugasKuliah",
    href: "https://github.com/lelyonn/ManajemenTugasKuliah",
    stack: "Laravel / Inertia / React",
    summary: {
      id: "Sistem tugas akademik berbasis Kanban dengan pelacakan SKS dan Guest Demo langsung.",
      en: "Kanban-based academic task system with SKS tracking and live Guest Demo.",
    },
  },
  {
    name: "fake-admin-login-honeypot",
    href: "https://github.com/lelyonn/fake-admin-login-honeypot",
    stack: "Node.js / Security",
    summary: {
      id: "Permukaan login admin umpan untuk merekam fingerprint penyerang, korelasi sesi, dan telemetri MITRE T1110.",
      en: "Decoy admin login surface capturing attacker fingerprints, session correlation, and MITRE T1110 telemetry.",
    },
  },
];

export const categoryColors: Record<BlogPost["category"], string> = {
  "Pentest Writeup": "#1D4ED8",
  "CTF Writeup": "#1D4ED8",
  "Bug Bounty": "#0F766E",
  Research: "#1D4ED8",
  Engineering: "#0369A1",
};
