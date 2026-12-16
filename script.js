/**
 * Ari Mahendra — Enterprise SaaS & Product Architect Portfolio Controller
 * Zero external runtime dependencies | Complete 100% EN/ID Bilingual Engine | Strict CSP
 */
(() => {
    'use strict';

    const root = document.documentElement;
    root.classList.add('js-ready');

    const ALLOWED_THEMES = new Set(['dark', 'light']);
    const ALLOWED_LANGS = new Set(['en', 'id']);
    const THEME_KEY = 'am-architect-theme';
    const LANG_KEY = 'am-architect-lang';
    const WA_PHONE = '6285263074753';

    const I18N = {
        en: {
            page_title: 'Ari Mahendra | Full-Stack Product Builder & Enterprise SaaS Architect',
            skip_link: 'Skip to main content',
            nav_about: 'About',
            nav_skills: 'Architecture',
            nav_projects: 'Systems',
            nav_services: 'Solutions',
            nav_experience: 'Track Record',
            nav_contact: 'Contact',
            nav_cta: 'WhatsApp',

            // Hero
            hero_status: 'Available for Engineering, SaaS & Mobile Architecture',
            hero_role_1: 'Full-Stack Product Builder &',
            hero_role_em: 'Enterprise',
            hero_role_2: 'SaaS Architect',
            hero_desc: 'Designing, engineering, and shipping production-grade software ecosystems from zero to one. Founder & Lead Architect of Kios Market (3 live apps on Google Play Store), enterprise cooperative financial SaaS platforms, and self-hosted autonomous AI infrastructure.',
            hero_cta_work: 'Explore Production Systems',
            hero_cta_cv: 'Download CV (PDF)',
            m_apps: 'Apps on Play Store',
            m_gcp: 'GCP Microservices',
            m_exp: 'Years Experience',
            m_prod: 'Production Verified',
            dossier_badge: 'VERIFIED',
            dossier_loc: 'Duri, Riau, ID • Remote / Hybrid Worldwide',

            // About
            ab_eyebrow: '01 / Engineering Philosophy',
            ab_h1: 'Bridging field discipline with',
            ab_hem: 'production',
            ab_h2: 'software craft.',
            ab_sub: 'How I translate operational complexity into resilient, zero-to-one software ecosystems.',
            ab_p1: 'I combine disciplined systems architecture with modern AI-Accelerated Engineering to design, build, and launch production-grade digital products validated in real commercial markets.',
            ab_p2: 'My engineering track spans the complete zero-to-one product lifecycle: architecting a unified Flutter Monorepo powering 3 distinct applications on the Google Play Store (Kios Market), orchestrating 40+ serverless microservices on Google Cloud Platform, and engineering double-entry Financial Integrity Engines hardened against double-spending.',
            ab_p3: 'Exceptional software is measured not by code volume, but by how reliably it eliminates real-world operational bottlenecks, protects financial ledger integrity, and sustains cloud cost efficiency.',
            ab_ops_title: 'Industrial Operations & Safety Foundation',
            ab_ops_desc: 'Backed by 6+ years in commercial fleet & oilfield logistics operations in Duri, Riau — holding an active Class BII Commercial Heavy Vehicle License (valid through 2031) and Pertamina HSSE Passport 2.0 safety certification.',
            ab_exec_badge: 'EXECUTIVE PROFILE',
            ab_exec_desc: 'Founder of Kios Market Ecosystem • Software & Cloud Systems Architect based in Duri, Riau, Indonesia.',
            pil_1_t: 'High-Velocity Execution',
            pil_1_d: 'Shipping from architectural blueprint to live production servers in days through structured AI agent orchestration and modular monorepo design.',
            pil_2_t: 'End-to-End Ownership',
            pil_2_d: 'Full-lifecycle execution across cross-platform mobile UI, relational/NoSQL schemas, serverless APIs, Play Console releases, and Zero-Trust networking.',
            pil_3_t: 'Financial & Transactional Integrity',
            pil_3_d: 'Battle-tested double-entry commission distribution, automated wallet ledger reconciliation, Role-Based Access Control (RBAC), and encrypted records.',

            // Skills
            sk_eyebrow: '02 / Stack & Capabilities',
            sk_h1: 'Production',
            sk_hem: 'technology',
            sk_h2: 'architecture.',
            sk_sub: 'Battle-tested technical foundations actively running across live mobile, SaaS, and cloud systems.',
            sk_c1_t: 'Mobile & Frontend',
            sk_1_2: 'Google Play Console Release',
            sk_1_5: 'HTML5, CSS3 & Modern JS',
            sk_c2_t: 'Backend & Serverless',
            sk_2_4: 'Python (Automation & CV)',
            sk_2_5: 'Event-Driven Microservices',
            sk_c3_t: 'Database & Real-Time',
            sk_3_4: 'MySQL Relational Schemas',
            sk_3_5: 'Double-Entry Ledgers',
            sk_c4_t: 'Cloud, AI & DevOps',
            sk_4_1: 'Autonomous AI & LLMs',
            b_core_1: 'Core',
            b_core_2: 'Core',
            b_core_3: 'Core',
            b_core_4: 'Core',
            b_core_5: 'Core',
            b_core_6: 'Core',
            b_live: 'Live',
            b_spec: 'Specialist',
            b_adv_1: 'Advanced',
            b_adv_2: 'Advanced',
            b_adv_3: 'Advanced',
            b_adv_4: 'Advanced',
            b_adv_5: 'Advanced',
            b_adv_6: 'Advanced',
            b_adv_7: 'Advanced',
            b_prof_1: 'Proficient',
            b_prof_2: 'Proficient',
            b_prof_3: 'Proficient',
            b_prof_4: 'Proficient',
            b_prof_5: 'Proficient',

            // Projects Bento
            pr_eyebrow: '03 / Verified Systems',
            pr_h1: 'Featured production software &',
            pr_hem: 'SaaS',
            pr_h2: 'ecosystems.',
            pr_sub: 'Every platform below is architected end-to-end, actively deployed, and publicly verifiable.',
            p1_live: '3 LIVE APPS ON GOOGLE PLAY STORE',
            p1_meta: 'SYS-01 • HYPERLOCAL SUPER APP',
            p1_title: 'Kios Market Ecosystem (Buyer, Merchant & Driver)',
            p1_desc: 'Hyperlocal on-demand marketplace and fast-delivery logistics platform operating in Duri, Riau. Engineered inside a unified Flutter Monorepo powering three distinct production apps. Backed by 40+ Serverless Microservices on Google Cloud Platform, sub-second live courier GPS telemetry via Firebase Realtime Database, and an atomic double-entry Financial Integrity Engine preventing double-spending and automating partner commission payouts.',
            p1_tag5: 'Double-Entry Ledger',
            p1_btn1: 'Buyer App',
            p1_btn2: 'Merchant App',
            p1_btn3: 'Driver App',
            topo_head: 'MONOREPO TOPOLOGY',
            topo_n1: 'Buyer',
            topo_n2: 'Merchant',
            topo_n3: 'Driver',
            topo_l1_k: 'API Layer',
            topo_l2_k: 'Telemetry',
            topo_l3_k: 'Core Guard',
            topo_l3_v: 'Double-Entry Financial Engine',

            p2_live: 'LIVE WEB SAAS',
            p2_meta: 'SYS-02 • ENTERPRISE FINANCIAL SAAS',
            p2_desc: 'Internal enterprise financial SaaS digitizing employee cooperative workflows: centralized member registries, savings ledgers, automated loan installment amortization calculators, and balance sheet reporting with Role-Based Access Control (RBAC).',
            p2_btn: 'Launch Live SaaS',

            p3_live: 'LIVE STREAMING',
            p3_meta: 'SYS-03 • ZERO-TRUST MEDIA & AI',
            p3_title: 'KiosMovie Streaming Platform',
            p3_desc: 'Globally distributed video streaming platform uniting a Cloudflare Pages Jamstack frontend, a Node.js backend hosted on Oracle Cloud VPS behind Cloudflare Tunnels (Zero Trust), and an automated LLM pipeline for video ingestion & synopsis generation.',
            p3_btn: 'Open kiosmovie.my.id',

            p4_live: 'PRODUCTION PWA',
            p4_meta: 'SYS-04 • RETAIL POINT OF SALE',
            p4_title: 'Smart Cloud POS & Retail Inventory',
            p4_desc: 'Offline-first Progressive Web App (PWA) with real-time Firebase cloud synchronization for rapid retail checkout, multi-category stock control, daily revenue reconciliation, and instant thermal receipt printing.',
            p4_tag3: 'Offline-Ready',
            p4_tag4: 'Thermal Receipt',

            p5_live: 'HYBRID CLOUD MESH',
            p5_meta: 'SYS-05 • AI INFRASTRUCTURE',
            p5_title: 'Autonomous AI Multi-Gateway Mesh',
            p5_desc: 'Self-hosted hybrid cloud mesh linking Oracle Cloud Infrastructure (OCI 12GB Linux), AWS Lightsail Singapore, and on-premise nodes over Tailscale Private Mesh VPN—powering autonomous LLM agents and zero-storage Telegram micro-gateways.',
            p5_tag1: 'Autonomous Agents',

            // Services
            sv_eyebrow: '04 / Enterprise Solutions',
            sv_h1: 'Software engineering &',
            sv_hem: 'SaaS',
            sv_h2: 'capabilities.',
            sv_sub: 'Partnering with companies, founders, and business operators to ship secure, production-ready digital systems.',
            sv1_idx: '01 / ENTERPRISE SAAS',
            sv1_t: 'Custom Enterprise SaaS & Business Systems',
            sv1_d: 'Engineering tailored operational platforms: employee cooperative financial ledgers, logistics ERP, POS & inventory suites, CRM, and multi-role executive dashboards.',
            sv1_c1: 'Multi-Tenant & Modular Architecture',
            sv1_c2: 'Double-Entry Financial Ledger Integrity',
            sv1_c3: 'Role-Based Access Control (RBAC)',
            sv2_idx: '02 / FLUTTER MOBILE',
            sv2_t: 'Cross-Platform Mobile Apps (Flutter)',
            sv2_d: 'High-performance Android & iOS application ecosystems built with unified Flutter Monorepo architecture—proven across multiple live Google Play Store releases.',
            sv2_c1: 'Unified Android & iOS Flutter Codebase',
            sv2_c2: 'Real-Time GPS & Order Dispatch Telemetry',
            sv2_c3: 'End-to-End Google Play Store Release',
            sv3_idx: '03 / AGENTIC AI',
            sv3_t: 'AI Integration & Autonomous Workflows',
            sv3_d: 'Embedding practical LLM intelligence into production operations: automated content ingestion pipelines, Telegram micro-gateways, and structured agentic automation.',
            sv3_c1: 'Autonomous AI Agent Orchestration',
            sv3_c2: 'Automated Media & Data Ingestion',
            sv3_c3: 'Custom Messaging & Bot Gateways',
            sv4_idx: '04 / CLOUD & SECURITY',
            sv4_t: 'Serverless Microservices & Zero-Trust Cloud',
            sv4_d: 'High-concurrency backend APIs on Google Cloud Functions, Zero-Trust server exposure via Cloudflare Tunnels, and cost-efficient Linux hybrid meshes.',
            sv4_c1: 'GCP Serverless Microservices',
            sv4_c2: 'Cloudflare Edge & Zero-Trust Tunnels',
            sv4_c3: 'OCI / AWS Linux & Tailscale Mesh VPN',

            // Experience
            ex_eyebrow: '05 / Engineering Track',
            ex_h1: 'Production experience &',
            ex_hem: 'milestones',
            ex_h2: '.',
            ex_sub: 'Chronological record of shipping multi-app ecosystems, enterprise SaaS, and distributed infrastructure.',
            ex1_yr: '2021 — PRESENT',
            ex1_role: 'Founder & Lead Product Architect',
            ex1_comp: 'Kios Market Ecosystem',
            ex1_desc: 'Spearheaded end-to-end architecture of a hyperlocal on-demand marketplace & delivery ecosystem. Engineered a unified Flutter Monorepo powering 3 live Google Play Store applications backed by 40+ GCP Cloud Functions and double-entry commission ledgers.',
            ex2_yr: '2024 — PRESENT',
            ex2_loc: 'Cloud Distributed',
            ex2_role: 'Full-Stack & Cloud Infrastructure Engineer',
            ex2_comp: 'KiosMovie Streaming & Hybrid AI Mesh',
            ex2_desc: 'Built a globally distributed streaming architecture uniting Cloudflare Pages, Node.js on Oracle Cloud VPS behind Zero-Trust Cloudflare Tunnels, and an automated LLM ingestion pipeline alongside Tailscale hybrid-cloud AI micro-gateways.',
            ex3_loc: 'Enterprise SaaS',
            ex3_role: 'Enterprise SaaS Architect',
            ex3_desc: 'Architected and deployed an internal web SaaS digitizing cooperative financial operations—implementing member savings ledgers, automated loan amortization schedules, and Role-Based Access Control (RBAC).',
            ex4_yr: '2017 — PRESENT',
            ex4_role: 'Commercial Fleet Operations & Self-Taught Systems Builder',
            ex4_comp: 'Industrial Logistics & Independent Software Engineering',
            ex4_desc: 'Over 6 years of high-discipline oilfield logistics and heavy commercial fleet operations (Class BII License & Pertamina HSSE Passport 2.0) paired with continuous full-stack software mastery and AI-accelerated zero-to-one product execution.',
            ex4_tag2: 'Operational Logistics',

            // Contact & Form
            ct_eyebrow: '06 / Initiate Dialogue',
            ct_h1: 'Start a project or',
            ct_hem: 'architectural',
            ct_h2: 'collaboration.',
            ct_sub: 'Open for enterprise SaaS engineering, Flutter mobile ecosystems, cloud architecture consulting, and global remote roles.',
            ct_c1_t: 'Direct WhatsApp',
            ct_c1_d: 'Fastest channel for project scoping, architecture discussions, or technical consulting.',
            ct_c2_t: 'Official Email',
            ct_c2_d: 'For formal project briefs, RFP documentation, or engineering role inquiries.',
            ct_c3_t: 'GitHub Organization',
            ct_c3_d: 'Inspect public repositories, architecture patterns, and production deployments.',
            ct_c4_t: 'LinkedIn Network',
            ct_c4_d: 'Connect for executive networking, SaaS partnerships, and global opportunities.',
            fm_badge: 'DIRECT WHATSAPP GATEWAY',
            fm_title: 'Send a Structured Project Brief',
            fm_sub: 'Complete the fields below. Your brief will be formatted cleanly and routed directly to my WhatsApp chat.',
            fm_l_name: 'YOUR NAME / COMPANY',
            fm_p_name: 'e.g. John Doe (Acme Corp)',
            fm_l_contact: 'WHATSAPP / EMAIL',
            fm_p_contact: 'e.g. john@company.com',
            fm_l_cat: 'SYSTEM / PROJECT REQUIREMENT',
            fm_opt_1: 'Custom Enterprise SaaS & Business Systems',
            fm_opt_2: 'Mobile App Development (Flutter Android / iOS)',
            fm_opt_3: 'AI Integration & Agentic Automation',
            fm_opt_4: 'Website & Cloud Infrastructure',
            fm_opt_5: 'Technical Consulting / Engineering Role',
            fm_l_msg: 'PROJECT BRIEF / MESSAGE',
            fm_p_msg: 'Briefly describe your project scope, target timeline, or architectural needs...',
            form_btn: "Send Directly to Ari Mahendra's WhatsApp",

            // Footer
            ft_cv: 'Resume PDF',
            ft_map: 'Sitemap',
            ft_copy: '© 2026 Ari Mahendra. All rights reserved.'
        },

        id: {
            page_title: 'Ari Mahendra | Full-Stack Product Builder & Arsitek Enterprise SaaS',
            skip_link: 'Lewati ke konten utama',
            nav_about: 'Profil',
            nav_skills: 'Arsitektur',
            nav_projects: 'Sistem Live',
            nav_services: 'Layanan',
            nav_experience: 'Jejak Karir',
            nav_contact: 'Kontak',
            nav_cta: 'WhatsApp',

            // Hero
            hero_status: 'Tersedia untuk Proyek SaaS, Website & Arsitektur Mobile',
            hero_role_1: 'Full-Stack Product Builder & Arsitek',
            hero_role_em: 'Enterprise',
            hero_role_2: 'SaaS',
            hero_desc: 'Merancang, membangun, dan meluncurkan ekosistem perangkat lunak kelas produksi dari nol hingga rilis pasar. Founder & Lead Architect Kios Market (3 aplikasi aktif di Google Play Store), platform SaaS keuangan koperasi, dan infrastruktur AI otonom mandiri.',
            hero_cta_work: 'Lihat Sistem Produksi',
            hero_cta_cv: 'Unduh CV (PDF)',
            m_apps: 'Aplikasi di Play Store',
            m_gcp: 'Microservices GCP',
            m_exp: 'Tahun Pengalaman',
            m_prod: 'Teruji di Produksi',
            dossier_badge: 'TERVERIFIKASI',
            dossier_loc: 'Duri, Riau, ID • Siap Remote / Hybrid Global',

            // About
            ab_eyebrow: '01 / Filosofi Rekayasa',
            ab_h1: 'Memadukan disiplin lapangan dengan rekayasa sistem',
            ab_hem: 'kelas produksi',
            ab_h2: 'yang tangguh.',
            ab_sub: 'Bagaimana saya menerjemahkan kompleksitas operasional bisnis menjadi ekosistem perangkat lunak yang andal.',
            ab_p1: 'Saya memadukan disiplin arsitektur sistem dengan rekayasa berbasis AI modern (AI-Accelerated Engineering) untuk merancang, membangun, dan meluncurkan produk digital siap pakai yang teruji langsung di pasar komersial nyata.',
            ab_p2: 'Rekam jejak teknis saya mencakup siklus penuh pengembangan produk dari nol: membangun Flutter Monorepo terpadu yang menggerakkan 3 aplikasi berbeda di Google Play Store (Kios Market), mengelola 40+ serverless microservices di Google Cloud Platform, serta merancang Mesin Integritas Keuangan (Double-Entry) yang tahan terhadap risiko transaksi ganda.',
            ab_p3: 'Perangkat lunak yang unggul tidak diukur dari banyaknya baris kode, melainkan dari seberapa andal sistem tersebut mengurai hambatan operasional lapangan, menjaga akurasi pembukuan keuangan, dan menghemat biaya infrastruktur cloud.',
            ab_ops_title: 'Fondasi Operasional Industri & Keselamatan Kerja',
            ab_ops_desc: 'Didukung pengalaman 6+ tahun di operasional armada niaga & logistik migas di Duri, Riau — memegang lisensi aktif SIM BII Umum (berlaku hingga 2031) serta sertifikasi keselamatan resmi Pertamina HSSE Passport 2.0.',
            ab_exec_badge: 'PROFIL EKSEKUTIF',
            ab_exec_desc: 'Founder Ekosistem Kios Market • Arsitek Sistem Perangkat Lunak & Cloud berbasis di Duri, Riau, Indonesia.',
            pil_1_t: 'Eksekusi Berkecepatan Tinggi',
            pil_1_d: 'Meluncurkan produk dari cetak biru arsitektur ke server produksi aktif dalam hitungan hari melalui orkestrasi agen AI terstruktur dan desain monorepo modular.',
            pil_2_t: 'Kepemilikan Teknis Menyeluruh (End-to-End)',
            pil_2_d: 'Penguasaan siklus penuh mulai dari antarmuka mobile lintas-platform, skema database SQL/NoSQL, API serverless, rilis Google Play Console, hingga jaringan Zero-Trust.',
            pil_3_t: 'Integritas Keuangan & Transaksi',
            pil_3_d: 'Teruji menangani distribusi komisi otomatis berbasis pembukuan ganda (double-entry), rekonsiliasi saldo dompet digital, kontrol akses berbasis peran (RBAC), dan enkripsi data.',

            // Skills
            sk_eyebrow: '02 / Teknologi & Kapabilitas',
            sk_h1: 'Arsitektur',
            sk_hem: 'teknologi',
            sk_h2: 'skala produksi.',
            sk_sub: 'Fondasi teknis yang telah teruji dan aktif berjalan menopang aplikasi mobile, SaaS, serta sistem cloud.',
            sk_c1_t: 'Mobile & Frontend',
            sk_1_2: 'Rilis Google Play Console',
            sk_1_5: 'HTML5, CSS3 & JS Modern',
            sk_c2_t: 'Backend & Serverless',
            sk_2_4: 'Python (Otomasi & OpenCV)',
            sk_2_5: 'Microservices Berbasis Event',
            sk_c3_t: 'Database & Real-Time',
            sk_3_4: 'Skema Relasional MySQL',
            sk_3_5: 'Buku Besar Akuntansi Ganda',
            sk_c4_t: 'Cloud, AI & DevOps',
            sk_4_1: 'Agen AI Otonom & LLM',
            b_core_1: 'Utama',
            b_core_2: 'Utama',
            b_core_3: 'Utama',
            b_core_4: 'Utama',
            b_core_5: 'Utama',
            b_core_6: 'Utama',
            b_live: 'Aktif',
            b_spec: 'Spesialis',
            b_adv_1: 'Mahir',
            b_adv_2: 'Mahir',
            b_adv_3: 'Mahir',
            b_adv_4: 'Mahir',
            b_adv_5: 'Mahir',
            b_adv_6: 'Mahir',
            b_adv_7: 'Mahir',
            b_prof_1: 'Teruji',
            b_prof_2: 'Teruji',
            b_prof_3: 'Teruji',
            b_prof_4: 'Teruji',
            b_prof_5: 'Teruji',

            // Projects Bento
            pr_eyebrow: '03 / Portofolio Terverifikasi',
            pr_h1: 'Perangkat lunak produksi & ekosistem',
            pr_hem: 'SaaS',
            pr_h2: 'unggulan.',
            pr_sub: 'Setiap platform di bawah ini dirancang secara menyeluruh, aktif berjalan di server produksi, dan dapat diverifikasi publik.',
            p1_live: '3 APLIKASI AKTIF DI GOOGLE PLAY STORE',
            p1_meta: 'SYS-01 • SUPER APP LOKAL',
            p1_title: 'Ekosistem Kios Market (Pembeli, Mitra Toko & Kurir)',
            p1_desc: 'Platform marketplace on-demand dan logistik pengantaran cepat yang beroperasi di Duri, Riau. Dibangun dalam satu arsitektur Flutter Monorepo terpadu yang menggerakkan tiga aplikasi produksi berbeda. Ditopang oleh 40+ Serverless Microservices di Google Cloud Platform, pelacakan GPS kurir real-time berlatensi rendah via Firebase Realtime Database, serta Mesin Integritas Keuangan double-entry yang mencegah saldo ganda dan mengotomatiskan pembagian komisi mitra.',
            p1_tag5: 'Buku Besar Double-Entry',
            p1_btn1: 'Aplikasi Pembeli',
            p1_btn2: 'Aplikasi Mitra Toko',
            p1_btn3: 'Aplikasi Kurir',
            topo_head: 'TOPOLOGI MONOREPO',
            topo_n1: 'Pembeli',
            topo_n2: 'Mitra Toko',
            topo_n3: 'Kurir',
            topo_l1_k: 'Lapisan API',
            topo_l2_k: 'Telemetri',
            topo_l3_k: 'Proteksi Inti',
            topo_l3_v: 'Mesin Keuangan Double-Entry',

            p2_live: 'WEB SAAS AKTIF',
            p2_meta: 'SYS-02 • SAAS KEUANGAN KOPERASI',
            p2_desc: 'Aplikasi web SaaS internal yang mendigitalisasi operasional keuangan koperasi karyawan: database anggota terpusat, buku besar simpanan, kalkulator amortisasi cicilan pinjaman otomatis, serta pelaporan neraca keuangan dengan kontrol akses berbasis peran (RBAC).',
            p2_btn: 'Buka Aplikasi SaaS',

            p3_live: 'STREAMING AKTIF',
            p3_meta: 'SYS-03 • MEDIA ZERO-TRUST & AI',
            p3_title: 'Platform Streaming KiosMovie',
            p3_desc: 'Platform streaming video terdistribusi global yang memadukan frontend Jamstack di Cloudflare Pages, backend Node.js pada VPS Oracle Cloud yang diamankan melalui Cloudflare Tunnels (Zero Trust), serta pipeline AI LLM otomatis untuk sinkronisasi konten dan pembuatan sinopsis berbahasa Indonesia.',
            p3_btn: 'Buka kiosmovie.my.id',

            p4_live: 'PWA PRODUKSI',
            p4_meta: 'SYS-04 • SISTEM KASIR RITEL',
            p4_title: 'Smart Cloud POS & Inventori Ritel',
            p4_desc: 'Aplikasi kasir Progressive Web App (PWA) yang tetap berjalan saat offline dengan sinkronisasi cloud Firebase real-time untuk transaksi penjualan cepat, manajemen stok multi-kategori, rekonsiliasi omzet harian, dan cetak struk termal instan.',
            p4_tag3: 'Siap Offline',
            p4_tag4: 'Struk Termal',

            p5_live: 'JARINGAN CLOUD HIBRIDA',
            p5_meta: 'SYS-05 • INFRASTRUKTUR AI',
            p5_title: 'Infrastruktur Agen AI Otonom & Mesh Cloud',
            p5_desc: 'Jaringan cloud hibrida mandiri yang menghubungkan Oracle Cloud Infrastructure (OCI Linux 12GB), AWS Lightsail Singapura, dan server lokal melalui Tailscale Private Mesh VPN—menjalankan agen LLM otonom serta micro-gateway Telegram pemrosesan citra tanpa penyimpanan (zero-storage).',
            p5_tag1: 'Agen AI Otonom',

            // Services
            sv_eyebrow: '04 / Solusi Bisnis & Enterprise',
            sv_h1: 'Layanan rekayasa perangkat lunak &',
            sv_hem: 'SaaS',
            sv_h2: 'kustom.',
            sv_sub: 'Bermitra dengan perusahaan, founder, dan pelaku usaha untuk meluncurkan sistem digital yang aman dan siap beroperasi.',
            sv1_idx: '01 / ENTERPRISE SAAS',
            sv1_t: 'Sistem Enterprise SaaS & Aplikasi Bisnis Kustom',
            sv1_d: 'Membangun platform operasional sesuai alur bisnis Anda: sistem keuangan koperasi, ERP logistik, aplikasi kasir (POS) & gudang, CRM, hingga dashboard eksekutif multi-peran.',
            sv1_c1: 'Arsitektur Modular & Multi-Tenant',
            sv1_c2: 'Integritas Buku Besar Keuangan Double-Entry',
            sv1_c3: 'Kontrol Hak Akses Berbasis Peran (RBAC)',
            sv2_idx: '02 / MOBILE FLUTTER',
            sv2_t: 'Pengembangan Aplikasi Mobile (Flutter)',
            sv2_d: 'Pembuatan ekosistem aplikasi Android & iOS berkinerja tinggi berbasis Flutter Monorepo—terbukti dari peluncuran nyata multi-aplikasi di Google Play Store.',
            sv2_c1: 'Basis Kode Terpadu Android & iOS (Flutter)',
            sv2_c2: 'Pelacakan GPS & Pengiriman Order Real-Time',
            sv2_c3: 'Pendampingan Penuh Rilis Google Play Store',
            sv3_idx: '03 / OTOMASI AI',
            sv3_t: 'Integrasi AI & Alur Kerja Otonom',
            sv3_d: 'Menanamkan kecerdasan LLM praktis ke operasional bisnis: pipeline pengolahan data otomatis, bot gateway Telegram pintar, dan otomasi agen terstruktur.',
            sv3_c1: 'Orkestrasi Agen AI Otonom',
            sv3_c2: 'Otomasi Pengolahan Konten & Data',
            sv3_c3: 'Integrasi Bot & Gateway Pesan Kustom',
            sv4_idx: '04 / CLOUD & KEAMANAN',
            sv4_t: 'Microservices Serverless & Cloud Zero-Trust',
            sv4_d: 'Perancangan backend API berkapasitas tinggi di Google Cloud Functions, pengamanan server via Cloudflare Tunnels (Zero Trust), dan manajemen server Linux hibrida hemat biaya.',
            sv4_c1: 'Microservices Serverless di GCP',
            sv4_c2: 'Cloudflare Edge & Zero-Trust Tunnels',
            sv4_c3: 'Server Linux OCI / AWS & Tailscale Mesh VPN',

            // Experience
            ex_eyebrow: '05 / Rekam Jejak Rekayasa',
            ex_h1: 'Pengalaman produksi &',
            ex_hem: 'pencapaian',
            ex_h2: 'utama.',
            ex_sub: 'Catatan kronologis dalam membangun ekosistem multi-aplikasi, platform SaaS, dan infrastruktur terdistribusi.',
            ex1_yr: '2021 — SEKARANG',
            ex1_role: 'Founder & Lead Product Architect',
            ex1_comp: 'Ekosistem Kios Market',
            ex1_desc: 'Memimpin perancangan menyeluruh ekosistem marketplace & logistik pengantaran lokal. Membangun Flutter Monorepo terpadu yang menjalankan 3 aplikasi aktif di Google Play Store dengan dukungan 40+ GCP Cloud Functions dan buku besar komisi double-entry.',
            ex2_yr: '2024 — SEKARANG',
            ex2_loc: 'Cloud Terdistribusi',
            ex2_role: 'Full-Stack & Cloud Infrastructure Engineer',
            ex2_comp: 'Platform Streaming KiosMovie & Hybrid AI Mesh',
            ex2_desc: 'Membangun arsitektur streaming terdistribusi global yang menyatukan Cloudflare Pages, Node.js pada VPS Oracle Cloud di balik keamanan Cloudflare Tunnels (Zero Trust), serta pipeline AI LLM otomatis bersama jaringan AI hibrida Tailscale.',
            ex3_loc: 'Enterprise SaaS',
            ex3_role: 'Arsitek Enterprise SaaS',
            ex3_desc: 'Merancang dan merilis platform web SaaS internal untuk mendigitalisasi operasional keuangan koperasi—mencakup buku besar simpanan anggota, jadwal angsuran pinjaman otomatis, dan keamanan RBAC.',
            ex4_yr: '2017 — SEKARANG',
            ex4_role: 'Operasional Armada Niaga & Pengembang Sistem Otodidak',
            ex4_comp: 'Logistik Industri & Rekayasa Perangkat Lunak Mandiri',
            ex4_desc: 'Lebih dari 6 tahun pengalaman disiplin tinggi di logistik area migas dan operasional armada berat (SIM BII Umum & Pertamina HSSE Passport 2.0) yang dipadukan dengan penguasaan pemrograman full-stack berkelanjutan serta eksekusi produk berbasis AI.',
            ex4_tag2: 'Logistik Operasional',

            // Contact & Form
            ct_eyebrow: '06 / Mulai Diskusi',
            ct_h1: 'Mulai proyek atau kolaborasi',
            ct_hem: 'arsitektur',
            ct_h2: 'bersama saya.',
            ct_sub: 'Terbuka untuk pengembangan Enterprise SaaS, aplikasi mobile Flutter, konsultasi arsitektur cloud, maupun peluang kerja remote global.',
            ct_c1_t: 'WhatsApp Langsung',
            ct_c1_d: 'Jalur tercepat untuk diskusi ruang lingkup proyek, arsitektur sistem, atau konsultasi teknis.',
            ct_c2_t: 'Email Resmi',
            ct_c2_d: 'Untuk pengiriman dokumen brief proyek, pengajuan penawaran (RFP), atau kerja sama formal.',
            ct_c3_t: 'Organisasi GitHub',
            ct_c3_d: 'Lihat repositori publik, pola arsitektur sistem, dan proyek yang telah dirilis.',
            ct_c4_t: 'Jaringan LinkedIn',
            ct_c4_d: 'Terhubung untuk jejaring profesional, kemitraan SaaS, dan peluang industri.',
            fm_badge: 'GATEWAY WHATSAPP LANGSUNG',
            fm_title: 'Kirim Brief Proyek Terstruktur',
            fm_sub: 'Lengkapi formulir di bawah ini. Pesan Anda akan diformat secara rapi dan langsung diarahkan ke chat WhatsApp pribadi saya.',
            fm_l_name: 'NAMA ANDA / PERUSAHAAN',
            fm_p_name: 'mis. Budi Santoso (PT Maju Jaya)',
            fm_l_contact: 'NOMOR WHATSAPP / EMAIL',
            fm_p_contact: 'mis. 0812xxxx / budi@perusahaan.com',
            fm_l_cat: 'KEBUTUHAN SISTEM / PROYEK',
            fm_opt_1: 'Sistem Enterprise SaaS & Aplikasi Bisnis Kustom',
            fm_opt_2: 'Pengembangan Aplikasi Mobile (Flutter Android / iOS)',
            fm_opt_3: 'Integrasi AI & Otomasi Agen Pintar',
            fm_opt_4: 'Website Profesional & Infrastruktur Cloud',
            fm_opt_5: 'Konsultasi Teknis / Kemitraan Rekayasa',
            fm_l_msg: 'RINCIAN KEBUTUHAN / PESAN PROYEK',
            fm_p_msg: 'Jelaskan secara singkat kebutuhan sistem, fitur utama, atau target waktu pengerjaan proyek Anda...',
            form_btn: 'Kirim Brief Langsung ke WhatsApp Ari Mahendra',

            // Footer
            ft_cv: 'Unduh CV (PDF)',
            ft_map: 'Peta Situs',
            ft_copy: '© 2026 Ari Mahendra. Hak cipta dilindungi.'
        }
    };

    const readStorage = (key) => {
        try {
            return localStorage.getItem(key);
        } catch {
            return null;
        }
    };

    const writeStorage = (key, val) => {
        try {
            localStorage.setItem(key, val);
        } catch {
            // Ignore storage restrictions
        }
    };

    // 1. Early Theme Initialization
    const savedTheme = readStorage(THEME_KEY);
    const initialTheme = savedTheme && ALLOWED_THEMES.has(savedTheme) ? savedTheme : 'dark';
    root.setAttribute('data-theme', initialTheme);

    const applyLanguage = (lang) => {
        const safeLang = ALLOWED_LANGS.has(lang) ? lang : 'en';
        root.setAttribute('lang', safeLang);
        const dict = I18N[safeLang];

        if (dict.page_title) {
            document.title = dict.page_title;
        }

        document.querySelectorAll('[data-i18n]').forEach((el) => {
            const key = el.getAttribute('data-i18n');
            if (key && Object.prototype.hasOwnProperty.call(dict, key)) {
                el.textContent = dict[key];
            }
        });

        document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
            const key = el.getAttribute('data-i18n-placeholder');
            if (key && Object.prototype.hasOwnProperty.call(dict, key)) {
                el.setAttribute('placeholder', dict[key]);
            }
        });

        const langLabel = document.getElementById('langLabel');
        const langToggle = document.getElementById('langToggle');
        if (langLabel) {
            langLabel.textContent = safeLang.toUpperCase();
        }
        if (langToggle) {
            const tip = safeLang === 'id'
                ? 'Bahasa aktif: Indonesia (Klik untuk English)'
                : 'Active language: English (Click for Bahasa Indonesia)';
            langToggle.setAttribute('title', tip);
            langToggle.setAttribute('aria-label', tip);
        }
    };

    document.addEventListener('DOMContentLoaded', () => {
        const savedLang = readStorage(LANG_KEY);
        applyLanguage(savedLang && ALLOWED_LANGS.has(savedLang) ? savedLang : 'en');

        const themeToggle = document.getElementById('themeToggle');
        if (themeToggle) {
            themeToggle.addEventListener('click', () => {
                const next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
                root.setAttribute('data-theme', next);
                writeStorage(THEME_KEY, next);
            });
        }

        const langToggle = document.getElementById('langToggle');
        if (langToggle) {
            langToggle.addEventListener('click', () => {
                const current = root.getAttribute('lang') === 'id' ? 'id' : 'en';
                const next = current === 'en' ? 'id' : 'en';
                applyLanguage(next);
                writeStorage(LANG_KEY, next);
            });
        }

        // 2. Mobile Navigation Drawer
        const hamburger = document.getElementById('hamburger');
        const navLinks = document.getElementById('navLinks');

        const closeDrawer = () => {
            if (!hamburger || !navLinks) return;
            navLinks.classList.remove('active');
            hamburger.setAttribute('aria-expanded', 'false');
            document.body.classList.remove('nav-locked');
        };

        if (hamburger && navLinks) {
            hamburger.addEventListener('click', () => {
                const isOpen = navLinks.classList.toggle('active');
                hamburger.setAttribute('aria-expanded', String(isOpen));
                document.body.classList.toggle('nav-locked', isOpen);
            });

            navLinks.querySelectorAll('a').forEach((link) => {
                link.addEventListener('click', closeDrawer);
            });

            document.addEventListener('click', (event) => {
                if (
                    navLinks.classList.contains('active') &&
                    !navLinks.contains(event.target) &&
                    !hamburger.contains(event.target)
                ) {
                    closeDrawer();
                }
            });

            document.addEventListener('keydown', (event) => {
                if (event.key === 'Escape' && navLinks.classList.contains('active')) {
                    closeDrawer();
                    hamburger.focus();
                }
            });
        }

        // 3. Scroll Reveal Observer
        const revealNodes = document.querySelectorAll('[data-reveal]');
        if ('IntersectionObserver' in window && revealNodes.length > 0) {
            const observer = new IntersectionObserver(
                (entries, obs) => {
                    entries.forEach((entry) => {
                        if (entry.isIntersecting) {
                            entry.target.classList.add('is-visible');
                            obs.unobserve(entry.target);
                        }
                    });
                },
                { threshold: 0.1, rootMargin: '0px 0px -30px 0px' }
            );
            revealNodes.forEach((node) => observer.observe(node));
        } else {
            revealNodes.forEach((node) => node.classList.add('is-visible'));
        }

        // 4. Active Section Scroll-Spy
        const navAnchors = document.querySelectorAll('.nav-link[href^="#"]');
        const trackedSections = Array.from(navAnchors)
            .map((a) => document.querySelector(a.getAttribute('href')))
            .filter(Boolean);

        if ('IntersectionObserver' in window && trackedSections.length > 0) {
            const spy = new IntersectionObserver(
                (entries) => {
                    entries.forEach((entry) => {
                        if (!entry.isIntersecting) return;
                        const targetHash = `#${entry.target.id}`;
                        navAnchors.forEach((a) => {
                            a.classList.toggle('active', a.getAttribute('href') === targetHash);
                        });
                    });
                },
                { rootMargin: '-35% 0px -55% 0px' }
            );
            trackedSections.forEach((sec) => spy.observe(sec));
        }

        // 5. Localized Direct WhatsApp Gateway Form
        const waForm = document.getElementById('waForm');
        if (waForm) {
            waForm.addEventListener('submit', function (event) {
                event.preventDefault();

                const isId = root.getAttribute('lang') === 'id';
                const nameInput = document.getElementById('senderName');
                const contactInput = document.getElementById('senderContact');
                const catSelect = document.getElementById('projectCategory');
                const msgInput = document.getElementById('senderMessage');

                const name = String(nameInput ? nameInput.value : '').trim();
                const contact = String(contactInput ? contactInput.value : '').trim();
                const categoryLabel = catSelect && catSelect.selectedIndex >= 0
                    ? catSelect.options[catSelect.selectedIndex].textContent.trim()
                    : '';
                const message = String(msgInput ? msgInput.value : '').trim();

                if (!name || !message) return;

                const text = isId
                    ? [
                        'Halo Ari Mahendra,',
                        '',
                        `Nama / Perusahaan: *${name}*`,
                        `Kontak: ${contact}`,
                        `Kategori Proyek: *${categoryLabel}*`,
                        '',
                        '*Rincian Kebutuhan Proyek:*',
                        message,
                        '',
                        '(Dikirim melalui arimahendra.web.id)'
                    ].join('\n')
                    : [
                        'Hello Ari Mahendra,',
                        '',
                        `Name: *${name}*`,
                        `Contact: ${contact}`,
                        `Project Category: *${categoryLabel}*`,
                        '',
                        'Project Brief:',
                        message,
                        '',
                        '(Sent via arimahendra.web.id)'
                    ].join('\n');

                const waUrl = `https://wa.me/${WA_PHONE}?text=${encodeURIComponent(text)}`;
                const win = window.open(waUrl, '_blank', 'noopener,noreferrer');
                if (win) win.opener = null;

                this.reset();
            });
        }
    });
})();
