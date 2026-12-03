import pentestReportPdf from "@/imports/Pentest_Report_PTVulnapp_LeonardJonathanSaputra.pdf";
import miniSocReportPdf from "@/imports/Dokumentasi_Mini_Lab_SOC_LeonardJonathanSaputra.pdf";
import miniSocDiagram from "@/imports/MiniSocArchitecture.webp";
import honeypotPreview from "@/imports/GambarHoneyPot.webp";
import churchWebsitePreview from "@/imports/ChurchWebsite.webp";
import taskManagerPreview from "@/imports/ManajemenTugasKuliah.webp";
import awsCloudFoundationsWebp from "@/imports/certificates/cloudfoundations.webp";
import ccnaIntroductionWebp from "@/imports/certificates/CCNA.webp";
import databaseDesignWebp from "@/imports/certificates/database-design-english.webp";
import itEssentialsWebp from "@/imports/certificates/ITessen.webp";
import redHatWebp from "@/imports/certificates/redhat.webp";
import operatingSystemWebp from "@/imports/certificates/Sistemoperasi.webp";
import sifLogo from "@/imports/LogoSIF26.svg";
import type {
  BlogPost,
  CapabilityGroup,
  Competition,
  Credential,
  ProjectCaseStudy,
  ProjectCategory,
  RepoHighlight,
} from "../types";

export const siteConfig = {
  name: "Leonard Jonathan Saputra",
  brand: "Yon",
  domain: "https://www.leonnrealm.my.id",
  roleTitle: "Full-Stack Web Developer & Security-Focused Engineer",
  availability: "Open for Full-Stack & Cybersecurity Internships / Junior Roles",
  location: "Surakarta, Indonesia (UTC+7)",
  email: "leonardjhth091@gmail.com",
  github: "https://github.com/lelyonn",
  githubHandle: "@lelyonn",
  linkedin: "https://www.linkedin.com/in/leonard-jonathan-s-a7a113324/",
  linkedinHandle: "leonard-jonathan-s",
  // Place ATS-friendly CV PDF in public/CV_Leonard_Jonathan_Saputra.pdf and set resumeAvailable to true
  resumeHref: "/CV_Leonard_Jonathan_Saputra.pdf",
  resumeAvailable: false,
};

export const proofMetrics = [
  {
    label: "Full-Stack Delivery",
    value: "Production Web Apps",
    detail: "Laravel, Inertia.js, React, Next.js & PostgreSQL shipped to live environments",
  },
  {
    label: "Hybrid Mini SOC",
    value: "< 950 MiB RAM / Node",
    detail: "Loki + Grafana + CrowdSec + Tailscale ACL across Proxmox VE & Public VPS",
  },
  {
    label: "Security Assessment",
    value: "10 Findings Audited",
    detail: "PT Vulnapp grey-box pentest with CVSS risk rating & remediation plan",
  },
  {
    label: "Verified Foundations",
    value: "AWS · CCNA · Red Hat",
    detail: "Cloud, networking, Linux administration & relational database fundamentals",
  },
];

export const coreCapabilities: CapabilityGroup[] = [
  {
    index: "01",
    title: "Full-Stack Web Engineering",
    focus: "Primary Delivery Track",
    description:
      "End-to-end web application development from database schema and validation to responsive UI and deployment.",
    items: ["Laravel", "React", "Next.js", "Inertia.js", "TypeScript", "Tailwind CSS", "Node.js"],
    proofLink: { label: "View web case studies", page: "projects" },
  },
  {
    index: "02",
    title: "Backend, APIs & Relational Data",
    focus: "Systems & Data Integrity",
    description:
      "Structured backend workflows, schema normalization, input validation, and third-party API integrations.",
    items: ["PostgreSQL", "MySQL", "Express", "Zod Validation", "REST APIs", "Google Sheets API", "Transactional Email"],
  },
  {
    index: "03",
    title: "AppSec & Penetration Testing",
    focus: "Offensive Verification",
    description:
      "Finding, validating, and documenting web vulnerabilities with actionable fixes for developers.",
    items: ["OWASP Top 10", "Burp Suite", "SQLi & IDOR Analysis", "Auth & Session Review", "CVSS Scoring", "Technical Reporting"],
    proofLink: { label: "Read PT Vulnapp writeup", page: "blog", slug: "cyber-academy-penetration-testing-challenge" },
  },
  {
    index: "04",
    title: "SOC, Linux & Cloud Infrastructure",
    focus: "Defensive Operations",
    description:
      "Lightweight telemetry pipelines, active IPS response, network isolation, and hardened container deployments.",
    items: ["Grafana Loki & Promtail", "CrowdSec IPS", "Tailscale ACL", "iptables / UFW", "Docker Hardening", "Red Hat Linux", "AWS Foundations"],
    proofLink: { label: "Inspect Mini SOC case study", page: "projects", slug: "homelab-mini-soc-hybrid" },
  },
];

export const projectCategories: ProjectCategory[] = [
  "Full-Stack Web",
  "Cyber Security",
  "Client & Archive",
];

export const projectCategoryColors: Record<ProjectCategory, string> = {
  "Full-Stack Web": "var(--accent)",
  "Cyber Security": "var(--accent)",
  "Client & Archive": "var(--muted-foreground)",
};

export const projects: ProjectCaseStudy[] = [
  {
    slug: "academic-task-management-system",
    n: "01",
    title: "Academic Task Management System",
    category: "Full-Stack Web",
    featured: true,
    role: "Full-Stack Developer",
    year: "2026",
    blurb:
      "Full-stack academic productivity platform built with Laravel, Inertia.js, React, and PostgreSQL for tracking course assignments, SKS credit loads, and Kanban workflows, including an interactive Guest Demo.",
    problem:
      "University students juggling multiple courses and SKS weights often rely on scattered spreadsheets or generic to-do lists that do not connect assignment deadlines with course credit load.",
    architecture: [
      "Monolith-modern architecture using Laravel backend controllers coupled with React via Inertia.js (no separate REST boilerplate drift).",
      "PostgreSQL relational schema modeling users, courses, SKS credit weights, task statuses, and deadline states.",
      "Interactive Kanban board on the frontend with responsive state updates and an accessible Guest Demo entry point.",
    ],
    securityHighlights: [
      "Server-side authorization scoping tasks and courses to the authenticated user or isolated guest session.",
      "CSRF protection and validated form requests handled cleanly at the Laravel layer before database persistence.",
    ],
    tradeoffs: [
      "Chose Laravel + Inertia.js over a decoupled SPA + API to ship type-safe, server-driven routing faster while keeping React interactivity for Kanban drag-and-drop.",
      "Provided a built-in Guest Demo mode so recruiters and evaluators can inspect core workflows immediately without registering an account.",
    ],
    outcomes: [
      "Deployed live and publicly testable with built-in Guest Demo access.",
      "Unified SKS monitoring, deadline visibility, and Kanban task tracking in a single responsive workspace.",
    ],
    tags: ["Laravel", "React", "Inertia.js", "PostgreSQL", "Tailwind CSS"],
    image: taskManagerPreview,
    imageFit: "cover",
    credit: "Live app with Guest Demo",
    github: null,
    live: "https://manajemen-tugas-kuliah-nu.vercel.app",
    demoNote: "Guest Demo is available directly inside the live application (no manual signup required).",
  },
  {
    slug: "homelab-mini-soc-hybrid",
    n: "02",
    title: "Homelab Mini SOC (Hybrid Architecture)",
    category: "Cyber Security",
    featured: true,
    role: "Security Infrastructure & SOC Engineer",
    year: "2026",
    blurb:
      "Resource-constrained hybrid SOC built across Proxmox VE and a public VPS (< 4 GB RAM/node), combining Tailscale Zero-Trust ACLs, Grafana Loki + Rsyslog log pipeline, CrowdSec IPS on DOCKER-USER, and deception traps.",
    problem:
      "Standard enterprise SIEM stacks (ELK or Wazuh) exceed < 4 GB RAM limits per node, while public-facing Docker containers routinely bypass host UFW rules via Docker NAT unless explicitly enforced in the iptables DOCKER-USER chain.",
    architecture: [
      "Hybrid 2-node topology: Proxmox VE Campus SIEM VM (4 CPU, 3.8 GiB RAM, Ubuntu 24.04 LTS) + Public Sensor/Target VPS (2 CPU, 3.6 GiB RAM) with wait-tailscale.conf systemd drop-in and hardened containers (mem_limit, cpus, pids_limit, no-new-privileges).",
      "Zero-Trust overlay via Tailscale Mesh VPN with tag-based ACLs allowing only tag:sensor -> tag:siem port 3100/tcp while denying cross-node SSH and Grafana exposure.",
      "Lightweight LGTM telemetry pipeline: Docker syslog driver (udp://127.0.0.1:514, RFC 5424) -> Rsyslog splitter (/etc/rsyslog.d/30-mini-soc.conf) -> Promtail 3.6.8 (127.0.0.1:1514) -> Grafana Loki 3.7.10 (336h retention) -> Grafana 13.3.2 (3 alert rules evaluated every 1m to Telegram Bot).",
      "Active IPS layer with CrowdSec v1.8.2 + crowdsec-firewall-bouncer-iptables v0.0.38 enforcing bans across both INPUT and DOCKER-USER chains with Tailscale CGNAT whitelisting.",
    ],
    securityHighlights: [
      "Eliminated /var/run/docker.sock exposure on Promtail 3.6.8 (which lacks libsystemd/journald) by routing container stdout through Rsyslog RFC 5424 syslog UDP.",
      "Resolved fs.writeFileSync() multi-line JSON rewrite conflict for CrowdSec by introducing an append-only stream at /var/log/mini-soc/web-honeypot.log with logrotate.",
      "Closed the Docker NAT UFW-bypass gap using CrowdSec firewall bouncer rules in the iptables DOCKER-USER chain and bound OWASP Juice Shop to an on-demand Tailscale-only Compose profile.",
    ],
    tradeoffs: [
      "Selected Grafana Loki + Promtail + CrowdSec over Wazuh/ELK specifically to keep memory footprint well below 4 GB RAM per node.",
      "Used on-demand Docker Compose profiles for intentionally vulnerable targets (OWASP Juice Shop) to minimize continuous exposure window on the public VPS.",
    ],
    outcomes: [
      "Verified low footprint via docker stats & free -h: 942 MiB / 3.8 GiB on SIEM node and 949 MiB / 3.6 GiB on Sensor node.",
      "Validated real-world SSH brute force auto-ban on INPUT, custom honeypot probe auto-ban on DOCKER-USER, SQLi auth bypass (' OR 1=1--) LogQL detection on Juice Shop, and Zero-Trust port isolation (3100 open, 22 & 3000 blocked).",
      "Proposed as a 5-module hands-on practicum blueprint for the Sistem Keamanan Data course at D3 Informatics Engineering UNS.",
    ],
    tags: ["Grafana Loki", "CrowdSec IPS", "Tailscale ACL", "Proxmox VE", "Docker Hardening", "iptables"],
    image: miniSocDiagram,
    imageFit: "contain",
    imageBg: "light",
    visualSummary: [
      "Sensor VPS (949 MiB RAM) -> Rsyslog RFC 5424 -> Promtail -> Tailscale ACL (3100/tcp only)",
      "SIEM Proxmox VM (942 MiB RAM) -> Loki 3.7 (336h) -> Grafana 13.3 Alerts -> Telegram Bot",
      "CrowdSec v1.8.2 + iptables Bouncer -> INPUT & DOCKER-USER Auto-Ban",
    ],
    credit: "Hybrid Architecture · 14-Page PDF",
    github: null,
    live: null,
    reportHref: miniSocReportPdf,
    benchmarks: [
      {
        node: "VM Kampus",
        service: "mini-soc-loki-1",
        role: "Log Aggregator & Storage",
        cpu: "17.22%",
        memory: "107.7 MiB / 1024 MiB (10.52%)",
      },
      {
        node: "VM Kampus",
        service: "mini-soc-grafana-1",
        role: "Dashboard, LogQL & Alerting",
        cpu: "5.87%",
        memory: "306.2 MiB / 768 MiB (39.87%)",
      },
      {
        node: "VPS Pribadi",
        service: "web-honeypot",
        role: "Fake Admin Honeypot (Port 80)",
        cpu: "0.00%",
        memory: "32.35 MiB / 256 MiB (12.64%)",
      },
      {
        node: "VPS Pribadi",
        service: "promtail-sensor",
        role: "Log Shipper (No docker.sock)",
        cpu: "0.47%",
        memory: "23 MiB / 256 MiB (8.98%)",
      },
      {
        node: "VPS Pribadi",
        service: "juice-shop",
        role: "Web Target (On-Demand)",
        cpu: "0.41%",
        memory: "110.7 MiB / 512 MiB (21.63%)",
      },
      {
        node: "VPS + SIEM",
        service: "Host + Rsyslog + CrowdSec",
        role: "Total Node Footprint",
        cpu: "Low",
        memory: "Sensor: 949 MiB / 3.6 GiB · SIEM: 942 MiB / 3.8 GiB",
      },
    ],
    modules: [
      {
        module: "Modul 1",
        topic: "Network Security & Zero Trust ACL",
        activity: "Configure Tailscale mesh VPN, tag:sensor vs tag:siem isolation, and ACL JSON rules.",
        verification: "nc -zv isolation test (port 3100 open, ports 22 & 3000 denied).",
      },
      {
        module: "Modul 2",
        topic: "Container Security & Least Privilege",
        activity: "Remove /var/run/docker.sock, enforce no-new-privileges, private IP bind, and syslog UDP.",
        verification: "docker inspect mounts & ss -tulpn port binding check.",
      },
      {
        module: "Modul 3",
        topic: "Web Attack Simulation & Threat Mapping",
        activity: "Simulate credential brute force on Fake Admin Honeypot and SQLi on OWASP Juice Shop.",
        verification: "MITRE ATT&CK T1110 telemetry & SQLi payload indicators.",
      },
      {
        module: "Modul 4",
        topic: "Centralized Logging, LogQL & Alerting",
        activity: "Correlate SSH, honeypot, and container logs in Grafana Explore with Telegram alert rules.",
        verification: "LogQL queries & real-time Telegram firing/resolved proof.",
      },
      {
        module: "Modul 5",
        topic: "Intrusion Prevention & Active Response",
        activity: "Build custom CrowdSec parser/scenario and close the Docker NAT vs UFW gap.",
        verification: "cscli decisions list & iptables DOCKER-USER auto-ban proof.",
      },
    ],
  },
  {
    slug: "sif-2026-e-ticketing-platform",
    n: "03",
    title: "SIF 2026 E-Ticketing & Registration Backend",
    category: "Full-Stack Web",
    featured: true,
    role: "Backend Engineer (Event Committee)",
    year: "2026",
    blurb:
      "Production seminar registration and automated e-ticketing backend for Smart IT Festival 2026, handling multi-session validation, unique ticket generation, Google Sheets sync, and transactional email delivery.",
    problem:
      "Campus-scale national seminars require reliable registration across multiple sessions without duplicate ticket codes, malformed submissions, or manual spreadsheet copying by the committee.",
    architecture: [
      "Next.js + TypeScript backend route handlers validating incoming multi-session registration payloads with strict Zod schemas.",
      "Automated unique ticket code generator paired with transactional email dispatching for immediate participant confirmation.",
      "Live synchronization pipeline pushing verified registrant records into Google Sheets for real-time committee check-in operations.",
    ],
    securityHighlights: [
      "Schema-level input validation via Zod rejecting tampered or incomplete registration payloads before persistence.",
      "Server-side uniqueness checks and controlled API credential handling for Google Sheets and mail transport.",
    ],
    tradeoffs: [
      "Integrated Google Sheets API as the operational datastore instead of building a separate admin CRUD dashboard so non-technical committee staff could verify check-ins immediately.",
    ],
    outcomes: [
      "Deployed and operated live for Smart IT Festival 2026 (Himasif UNS).",
      "Eliminated manual ticket generation and participant data entry across multi-day seminar sessions.",
    ],
    tags: ["Next.js", "TypeScript", "Zod", "Google Sheets API", "Transactional Email"],
    image: sifLogo,
    imageFit: "contain",
    credit: "Production Event Platform",
    github: null,
    live: "https://e-ticketing-sif-2026.vercel.app/",
  },
  {
    slug: "deception-honeypot-intelligence-platform",
    n: "04",
    title: "Deception Honeypot Intelligence Platform",
    category: "Cyber Security",
    featured: true,
    role: "Security Tool Author",
    year: "2026",
    blurb:
      "Lightweight Node.js deceptive admin-login honeypot that captures unauthorized login attempts, fingerprints actors, groups attack sessions, enriches IP metadata, and generates structured incident reports.",
    problem:
      "Standard web access logs record raw HTTP hits without distinguishing automated credential stuffing from targeted enumeration, making triage noisy.",
    architecture: [
      "Node.js decoy login surface mimicking an administrative portal to attract automated scanners and brute-force attempts.",
      "Session correlation and actor fingerprinting engine grouping repeated probes by IP, user-agent patterns, and credential payloads.",
      "IP metadata enrichment pipeline generating structured incident summaries suitable for threat review and SOC rule tuning.",
    ],
    securityHighlights: [
      "Zero real administrative functionality exposed behind the decoy endpoint; built strictly for telemetry capture.",
      "Later integrated directly into the Hybrid Mini SOC sensor node mapped to MITRE ATT&CK T1110.",
    ],
    tradeoffs: [
      "Built in lightweight Node.js rather than a full Cowrie/medium-interaction stack to keep deployment portable across small VPS instances.",
    ],
    outcomes: [
      "Open-source repository published on GitHub.",
      "Actively reused as the web deception sensor inside the Hybrid Mini SOC architecture.",
    ],
    tags: ["Node.js", "Threat Intelligence", "Deception", "MITRE T1110", "Incident Response"],
    image: honeypotPreview,
    imageFit: "cover",
    credit: "Open-source GitHub repo",
    github: "https://github.com/lelyonn/fake-admin-login-honeypot",
    live: null,
  },
  {
    slug: "pt-vulnapp-pentest-assessment",
    n: "05",
    title: "PT Vulnapp Grey-Box Penetration Test",
    category: "Cyber Security",
    featured: true,
    role: "Penetration Tester (Challenge Assessment)",
    year: "2026",
    blurb:
      "Structured grey-box web application assessment on PT Vulnapp uncovering 10 security findings (4 Critical, 2 High, 3 Medium, 1 Low) including SQLi login bypass, unrestricted file upload, and IDOR, delivered with CVSS scoring and remediation.",
    problem:
      "Evaluate an exposed job portal web application for exploitable flaws across authentication, database queries, access control, file handling, and session lifecycle.",
    architecture: [
      "5-phase engagement workflow: reconnaissance & mapping -> Burp Suite request interception -> parameter fuzzing & PoC exploitation -> CVSS risk scoring -> remediation reporting.",
      "Assessed login flows, job search endpoints, file upload handlers, job ID access controls, logout/session termination, and Nginx response headers.",
    ],
    securityHighlights: [
      "4 Critical findings: SQL Injection (Login Bypass, Error-Based, Time-Based Blind) and Sensitive Data Exposure.",
      "2 High findings: Unrestricted File Upload (arbitrary stored file) and IDOR (Job Enumeration).",
      "3 Medium & 1 Low findings: Insecure Session Termination, Weak Password Policy, Missing Security Headers, and Nginx Version Disclosure.",
    ],
    tradeoffs: [
      "Documented reproducible PoCs paired with concrete developer remediations (parameterized queries, strict MIME/extension allowlists, server-side object authorization) rather than exploit logs alone.",
    ],
    outcomes: [
      "Delivered a complete, client-ready technical penetration test report in PDF format.",
      "Published sanitized public summary and methodology writeup on this site.",
    ],
    tags: ["Web AppSec", "Burp Suite", "OWASP Top 10", "CVSS Scoring", "Pentest Report"],
    visualSummary: [
      "4 Critical: SQLi (Login Bypass, Error-Based, Time-Based Blind) & Sensitive Data Exposure",
      "2 High: Unrestricted File Upload & IDOR Job Enumeration",
      "3 Medium / 1 Low: Session Termination, Password Policy, Security Headers & Info Disclosure",
    ],
    credit: "Full PDF Report Attached",
    github: null,
    live: null,
    reportHref: pentestReportPdf,
  },
  {
    slug: "church-profile-website",
    n: "06",
    title: "Church Profile Website",
    category: "Client & Archive",
    featured: false,
    role: "Frontend Developer",
    year: "2026",
    blurb:
      "Responsive public-facing profile website built for a local church organization to present worship schedules, ministries, and contact access cleanly across mobile and desktop devices.",
    problem:
      "A local community organization needed an accessible, mobile-friendly public web presence to share service information and contact details clearly.",
    architecture: [
      "Clean responsive frontend deployed on Vercel with clear section hierarchy for identity, ministry programs, and location/contact details.",
    ],
    securityHighlights: [
      "Static delivery surface with minimal attack footprint and strict HTTPS deployment.",
    ],
    tradeoffs: [
      "Kept the architecture intentionally static without an unnecessary CMS database so the organization incurs zero maintenance overhead.",
    ],
    outcomes: [
      "Shipped live to production and publicly accessible.",
    ],
    tags: ["Responsive Design", "Frontend", "Vercel"],
    image: churchWebsitePreview,
    imageFit: "cover",
    credit: "Live Client Site",
    github: "https://github.com/lelyonn/ChurchWebsite",
    live: "https://geisccc.vercel.app/",
  },
];

export const footerLinks = [
  { label: "projects", page: "projects" as const },
  { label: "about", page: "about" as const },
  { label: "blog", page: "blog" as const },
];

export const competitions: Competition[] = [
  {
    index: "01",
    name: "Cyber Academy: Penetration Testing Challenge",
    batch: "Batch 2",
    year: "2026",
    category: "Penetration Testing",
    organizer: "Cyber Academy",
    description:
      "Completed a structured grey-box penetration testing challenge against PT Vulnapp, uncovering 10 vulnerabilities across SQL injection, file upload, access control, and session handling with CVSS scoring and remediation guidance.",
    highlights: [
      "Identified 4 Critical, 2 High, 3 Medium, and 1 Low vulnerability across the target job portal",
      "Documented reproducible PoCs with Burp Suite and CVSS risk ratings",
      "Delivered a complete technical penetration test report PDF",
    ],
    tags: ["Web AppSec", "Pentest", "Report Writing"],
    proofHref: pentestReportPdf,
    writeupSlug: "cyber-academy-penetration-testing-challenge",
  },
];

export const credentials: Credential[] = [
  {
    index: "01",
    title: "AWS Academy Cloud Foundations",
    issuer: "AWS Academy",
    year: "2026",
    category: "Cloud & Systems",
    description:
      "Cloud architecture concepts, core AWS compute/storage/networking services, IAM security shared responsibility, and pricing fundamentals.",
    tags: ["AWS", "Cloud Security", "Architecture"],
    credentialType: "Graduate training badge",
    mediaHref: awsCloudFoundationsWebp,
  },
  {
    index: "02",
    title: "CCNA: Introduction to Networks",
    issuer: "Cisco Networking Academy",
    year: "2026",
    category: "Networking & Security",
    description:
      "OSI/TCP-IP models, Ethernet, IPv4/IPv6 subnetting, switching, basic routing, and packet-level connectivity diagnostics.",
    tags: ["Networking", "TCP/IP", "Cisco"],
    credentialType: "Course certificate",
    mediaHref: ccnaIntroductionWebp,
  },
  {
    index: "03",
    title: "Red Hat System Administration",
    issuer: "Red Hat Academy",
    year: "2025",
    category: "Cloud & Systems",
    description:
      "Linux CLI operations, user/group permissions, systemd services, filesystem management, and server administration workflows.",
    tags: ["Linux", "Red Hat", "SysAdmin"],
    credentialType: "Course certificate",
    mediaHref: redHatWebp,
  },
  {
    index: "04",
    title: "Database Design",
    issuer: "Oracle Academy",
    year: "2026",
    category: "Data & Fundamentals",
    description:
      "Relational modeling, ERD design, normalization, constraints, and structured SQL schema planning.",
    tags: ["SQL", "Data Modeling", "Oracle"],
    credentialType: "Award of completion",
    mediaHref: databaseDesignWebp,
  },
  {
    index: "05",
    title: "Operating Systems Fundamentals",
    issuer: "Universitas Sebelas Maret",
    year: "2025",
    category: "Cloud & Systems",
    description:
      "Process management, CPU scheduling, memory allocation, concurrency, and filesystem internals.",
    tags: ["OS Internals", "Systems", "Academic"],
    credentialType: "Course certificate",
    mediaHref: operatingSystemWebp,
  },
  {
    index: "06",
    title: "IT Essentials",
    issuer: "Cisco Networking Academy",
    year: "2025",
    category: "Data & Fundamentals",
    description:
      "Hardware diagnostics, OS configuration, foundational networking, and security troubleshooting workflows.",
    tags: ["Systems", "Troubleshooting", "Cisco"],
    credentialType: "Course certificate",
    mediaHref: itEssentialsWebp,
  },
];

export const leadershipSummary = {
  title: "Communication, Organization & Technical Delivery",
  summary:
    "Alongside engineering and security labs, campus leadership and live event hosting sharpened how I explain complex risks and coordinate cross-functional execution.",
  points: [
    "Engineered the registration and automated e-ticketing backend as part of the Smart IT Festival 2026 (Himasif UNS) committee.",
    "Served as MC and presenter across student association programs, department events, and technical workshops, translating technical topics clearly for mixed audiences.",
    "Active collaborator in team-based software builds and live music performance settings that demand preparation, timing, and calm execution.",
  ],
};

export const blogPosts: BlogPost[] = [
  {
    slug: "hybrid-mini-soc-architecture",
    title: "Building a Hybrid Mini SOC Under 1 GB RAM/Node Without docker.sock",
    date: "26-11-2026",
    category: "Research",
    excerpt:
      "Engineering a two-node defensive security lab across Proxmox VE and a public VPS using Tailscale Zero Trust ACLs, Rsyslog RFC 5424, Grafana Loki, and CrowdSec IPS on DOCKER-USER.",
    readingTime: "6 min",
    tags: ["Mini SOC", "Grafana Loki", "CrowdSec", "Tailscale Zero Trust", "Docker Hardening"],
    content: `Enterprise SIEM stacks such as ELK or full Wazuh deployments quickly exceed a **4 GB RAM per node** budget on student or homelab hardware. This writeup summarizes the 14-page architecture and verification report for a **Hybrid Mini SOC** split between a campus Proxmox VE monitoring VM (4 CPU, 3.8 GiB RAM) and a public VPS sensor node (2 CPU, 3.6 GiB RAM).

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
    proofHref: miniSocReportPdf,
  },
  {
    slug: "cyber-academy-penetration-testing-challenge",
    title: "Web Vulnerability Writeup: Cyber Academy's PT Vulnapp Challenge",
    date: "17-04-2026",
    category: "CTF Writeup",
    excerpt:
      "A grey-box penetration testing writeup on PT Vulnapp covering 10 findings across SQL injection, unrestricted file upload, IDOR, CVSS scoring, and remediation.",
    readingTime: "4 min",
    tags: ["Web AppSec", "Pentest", "OWASP Top 10"],
    content: `This writeup summarizes my penetration testing report for **PT Vulnapp**, a vulnerable job portal web application assessed during the Cyber Academy Penetration Testing Challenge.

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
    proofHref: pentestReportPdf,
  },
];

export const githubRepos: RepoHighlight[] = [
  {
    name: "fake-admin-login-honeypot",
    href: "https://github.com/lelyonn/fake-admin-login-honeypot",
    stack: "Node.js / Security",
    summary: "Decoy admin login surface capturing attacker fingerprints, session correlation, and MITRE T1110 telemetry.",
  },
  {
    name: "ChurchWebsite",
    href: "https://github.com/lelyonn/ChurchWebsite",
    stack: "Frontend / Vercel",
    summary: "Responsive public-facing profile website built for a local community organization.",
  },
];

export const categoryColors: Record<BlogPost["category"], string> = {
  "CTF Writeup": "#7692ff",
  "Bug Bounty": "#7fa67a",
  Research: "#8a9fc8",
  Engineering: "#abd2fa",
};
