import yppiLogo from '@/assets/logo/yppi.png'
import untagLogo from '@/assets/logo/untag.png'
import pedulyLogo from '@/assets/logo/peduly.png'
import samsungLogo from '@/assets/logo/samsung.png'
import dicodingLogo from '@/assets/logo/dicoding.jpg'
import britishLogo from '@/assets/logo/british-council.png'
import avatarImage from '@/assets/img/profile.png'

import samsungCert from '@/assets/img/cert/samsung-sft-2025.png'
import dicodingBackendCert from '@/assets/img/cert/dicoding-backend-js.png'
import dicodingAwsCert from '@/assets/img/cert/dicoding-aws-cloud-genai.png'
import dicodingJsCert from '@/assets/img/cert/dicoding-js-dasar.png'
import englishScoreCert from '@/assets/img/cert/englishscore-c1.png'
import pedulyCert from '@/assets/img/cert/peduly-internship.png'


import githubAnalyzerCover from '@/assets/img/project/github-analyzer/graph-1.png'
import githubAnalyzerOverview from '@/assets/img/project/github-analyzer/overview.png'
import githubAnalyzerNewAnalysis from '@/assets/img/project/github-analyzer/new-analysis.png'
import githubAnalyzerGraph from '@/assets/img/project/github-analyzer/graph-2.png'
import githubAnalyzerSearch from '@/assets/img/project/github-analyzer/search-blur.png'

import sambaWebuiCover from '@/assets/img/project/samba-nice-webui/dashboard.png'
import sambaWebuiShares from '@/assets/img/project/samba-nice-webui/shares.png'
import sambaWebuiShareEditor from '@/assets/img/project/samba-nice-webui/share-editor.png'
import sambaWebuiUsers from '@/assets/img/project/samba-nice-webui/users.png'
import sambaWebuiHistory from '@/assets/img/project/samba-nice-webui/history.png'

import parkiranCover from '@/assets/img/project/parkiran-web/parkir-masuk.png'
import parkiranExit from '@/assets/img/project/parkiran-web/parkir-keluar.png'
import parkiranSpaces from '@/assets/img/project/parkiran-web/ruang-parkir.png'
import parkiranAdminParking from '@/assets/img/project/parkiran-web/admin-parkiran.png'
import parkiranAdminSpaces from '@/assets/img/project/parkiran-web/admin-ruang-parkir.png'
import parkiranAdminUsers from '@/assets/img/project/parkiran-web/admin-user.png'

import type { PortfolioContent } from './types'

/**
 * Single bilingual content source. Prose is `LocalizedText`; proper nouns and
 * brand names stay single strings. Images are imported from `src/assets` so the
 * build applies hashing and the GitHub Pages base path automatically.
 */
export const portfolio: PortfolioContent = {
  schemaVersion: 1,
  sections: ['hero', 'specializations', 'experience', 'projects', 'education'],

  profile: {
    name: 'Arief Wiradarma Tan',
    domain: 'ariefwt.dev',
    role: { id: 'Software Engineer', en: 'Software Engineer' },
    location: { city: 'Surabaya', country: 'Indonesia' },
    email: 'ariefwt.dev@gmail.com',
    socials: [
      {
        id: 'github',
        href: 'https://github.com/Jianyao17',
        iconKey: 'github',
        handle: '@Jianyao17',
      },
      {
        id: 'linkedin',
        label: { id: 'LinkedIn', en: 'LinkedIn' },
        href: 'https://www.linkedin.com/in/arief-wiradarma-tan',
        iconKey: 'linkedin',
        handle: 'in/arief-wiradarma-tan',
      },
      {
        id: 'email',
        href: 'mailto:ariefwt.dev@gmail.com',
        iconKey: 'email',
      },
    ],
    avatar: {
      src: avatarImage,
      alt: { id: 'Potret Arief Wiradarma Tan', en: 'Portrait of Arief Wiradarma Tan' },
      width: 1080,
      height: 1080,
    },
  },

  hero: {
    headline: {
      id: 'Merancang sistem yang mulus untuk pengguna serta rapi untuk developer.',
      en: 'Designing systems that stay smooth for users and clean for developers.',
    },
    intro: {
      id: 'Perkenalkan saya Arief, seorang software engineer dengan pengalaman membangun aplikasi web end-to-end, dari API dan basis data hingga antarmuka dan alur rilis. Saya terbiasa bekerja dengan clean code, pengujian otomatis, dan mendesain sistem yang mudah dikembangkan.',
      en: "Hi! I'm Arief, a software engineer with experience building end-to-end web applications, from APIs and databases to interfaces and release pipelines. I work with clean code, automated testing, and designing system that is easy to maintain and extend.",
    },
  },

  skills: [
    { id: 'php', name: 'PHP', categoryId: 'backend', iconKey: 'php' },
    { id: 'laravel', name: 'Laravel', categoryId: 'backend', iconKey: 'laravel' },
    { id: 'nodejs', name: 'Node.js', categoryId: 'backend', iconKey: 'nodejs' },
    { id: 'python', name: 'Python', categoryId: 'backend', iconKey: 'python' },
    { id: 'dotnet', name: '.NET / C#', categoryId: 'backend', iconKey: 'dotnet' },
    { id: 'javascript', name: 'JavaScript', categoryId: 'frontend', iconKey: 'javascript' },
    { id: 'typescript', name: 'TypeScript', categoryId: 'frontend', iconKey: 'typescript' },
    { id: 'react', name: 'React', categoryId: 'frontend', iconKey: 'react' },
    { id: 'vue', name: 'Vue 3', categoryId: 'frontend', iconKey: 'vue' },
    { id: 'tailwind-css', name: 'Tailwind CSS', categoryId: 'frontend', iconKey: 'tailwind-css' },
    { id: 'postgresql', name: 'PostgreSQL', categoryId: 'data', iconKey: 'postgresql' },
    { id: 'mysql', name: 'MySQL', categoryId: 'data', iconKey: 'mysql' },
    { id: 'redis', name: 'Redis', categoryId: 'data', iconKey: 'redis' },
    { id: 'docker', name: 'Docker', categoryId: 'devops', iconKey: 'docker' },
    { id: 'bash', name: 'Bash', categoryId: 'devops', iconKey: 'bash' },
    { id: 'aws', name: 'AWS', categoryId: 'devops', iconKey: 'aws' },
    { id: 'git', name: 'Git', categoryId: 'tooling', iconKey: 'git' },
    { id: 'pytest', name: 'pytest', categoryId: 'tooling', iconKey: 'pytest' },
    { id: 'phpunit', name: 'PHPUnit', categoryId: 'tooling', iconKey: 'phpunit' },
    { id: 'postman', name: 'Postman', categoryId: 'tooling', iconKey: 'postman' },
    {
      id: 'github-actions',
      name: 'GitHub Actions',
      categoryId: 'devops',
      iconKey: 'github-actions',
    },
    { id: 'antigravity', name: 'Antigravity', categoryId: 'ai', iconKey: 'antigravity' },
    { id: 'opencode', name: 'OpenCode', categoryId: 'ai', iconKey: 'opencode' },
    { id: 'chatgpt', name: 'ChatGPT', categoryId: 'ai', iconKey: 'openai' },
    { id: 'claude', name: 'Claude', categoryId: 'ai', iconKey: 'claude' },
  ],

  skillCategories: [
    { id: 'backend', label: { id: 'Backend', en: 'Backend' } },
    { id: 'frontend', label: { id: 'Frontend', en: 'Frontend' } },
    { id: 'data', label: { id: 'Data & Basis Data', en: 'Data & Databases' } },
    { id: 'devops', label: { id: 'DevOps & Cloud', en: 'DevOps & Cloud' } },
    { id: 'tooling', label: { id: 'Perkakas', en: 'Tooling' } },
    { id: 'ai', label: { id: 'AI', en: 'AI' } },
  ],

  specializations: [
    {
      id: 'backend-engineering',
      title: { id: 'Backend & API Engineer', en: 'Backend & API Engineer' },
      description: {
        id: 'Merancang API, basis data, dan alur sistem yang aman, konsisten, dan mudah dipelihara.',
        en: 'Designing secure, consistent, and maintainable APIs, databases, and system flows.',
      },
      iconKey: 'server',
      skillIds: ['php', 'laravel', 'nodejs', 'dotnet', 'postgresql', 'redis'],
    },
    {
      id: 'fullstack-engineering',
      title: { id: 'Fullstack Engineer', en: 'Fullstack Engineer' },
      description: {
        id: 'Menyatukan antarmuka dan backend menjadi produk utuh yang cepat digunakan dan mudah dikembangkan.',
        en: 'Bringing interfaces and backends together into complete products that are fast to use and easy to evolve.',
      },
      iconKey: 'layers',
      skillIds: ['react', 'typescript', 'vue', 'tailwind-css', 'laravel'],
    },
    {
      id: 'devops-delivery',
      title: { id: 'DevOps & Delivery', en: 'DevOps & Delivery' },
      description: {
        id: 'Membangun alur rilis yang konsisten dan aman lewat otomatisasi pengujian, kontainerisasi, dan deployment.',
        en: 'Building consistent, safe release pipelines through automated testing, containerization, and deployment.',
      },
      iconKey: 'pipeline',
      skillIds: ['docker', 'github-actions', 'bash', 'git'],
    },
    {
      id: 'ai-native-workflow',
      title: { id: 'AI-Native Workflow', en: 'AI-Native Workflow' },
      description: {
        id: 'Memakai AI sebagai mitra kerja untuk eksplorasi, implementasi, pengujian, dan dokumentasi yang lebih cepat dan teliti.',
        en: 'Using AI as a working partner to explore, implement, test, and document faster and more carefully.',
      },
      iconKey: 'chip',
      skillIds: ['antigravity', 'chatgpt', 'claude', 'opencode'],
    },
  ],

  experiences: [
    {
      id: 'peduly-internship',
      kind: 'internship',
      title: { id: 'Web Developer Intern', en: 'Web Developer Intern' },
      organization: {
        name: 'PT Peduly Gotong Royong',
        href: 'https://peduly.com',
        logo: {
          src: pedulyLogo,
          alt: {
            id: 'Logo PT Peduly Gotong Royong',
            en: 'PT Peduly Gotong Royong logo',
          },
          width: 256,
          height: 256,
        },
      },
      period: { start: '2025-09', end: '2026-01' },
      location: { city: 'Surabaya', country: 'Indonesia' },
      summary: {
        id: 'Membangun fitur backend dan antarmuka untuk platform sosial dan operasional Peduly.',
        en: "Built backend features and interfaces for Peduly's social and operations platforms.",
      },
      highlights: [
        {
          id: 'Mengembangkan 10 fitur utama dan 32 endpoint RESTful API dengan Laravel dan MySQL untuk peduly.com, admin, dan desk.',
          en: 'Developed 10 core features and 32 RESTful API endpoints with Laravel and MySQL for peduly.com, admin, and desk.',
        },
        {
          id: 'Merefaktor pembayaran Midtrans ke Service Pattern serta menambahkan idempotency check dan perbaikan concurrency callback untuk mencegah duplikasi transaksi.',
          en: 'Refactored Midtrans payments into a Service Pattern and added idempotency checks plus concurrency fixes to prevent duplicate transactions.',
        },
        {
          id: 'Merancang RBAC, 2FA OTP via email, Activity Logs, QR Code Attendance, dan pembuatan sertifikat otomatis.',
          en: 'Designed RBAC, email OTP 2FA, Activity Logs, QR Code Attendance, and automated certificate generation.',
        },
        {
          id: 'Membangun antarmuka React dan TypeScript, merapikan komponen dengan Tailwind CSS dan Material UI, serta membuat ToastManager terpusat.',
          en: 'Built React and TypeScript interfaces, reorganized components with Tailwind CSS and Material UI, and created a centralized ToastManager.',
        },
        {
          id: 'Menyiapkan pipeline GitHub Actions CI/CD untuk deployment staging dan menuntaskan 20 bug sistem, termasuk 3 bug kritis.',
          en: 'Set up GitHub Actions CI/CD for staging deployments and resolved 20 system bugs, including 3 critical ones.',
        },
      ],
      skillIds: [
        'php',
        'laravel',
        'mysql',
        'react',
        'typescript',
        'tailwind-css',
        'github-actions',
      ],
      media: [
        {
          src: pedulyCert,
          alt: {
            id: 'Sertifikat Magang Web Developer di PT Peduly Gotong Royong',
            en: 'Web Developer Internship Certificate at PT Peduly Gotong Royong',
          },
          width: 2000,
          height: 1414,
        },
      ],
      links: [{ label: { id: 'peduly.com', en: 'peduly.com' }, href: 'https://peduly.com' }],
    },
    {
      id: 'samsung-solve-for-tomorrow-2025',
      kind: 'competition',
      title: { id: 'Samsung Solve for Tomorrow 2025', en: 'Samsung Solve for Tomorrow 2025' },
      role: { id: 'Mobile Developer', en: 'Mobile Developer' },
      organization: {
        name: 'Samsung Indonesia',
        logo: {
          src: samsungLogo,
          alt: { id: 'Logo Samsung Indonesia', en: 'Samsung Indonesia logo' },
          width: 600,
          height: 600,
        },
      },
      period: { start: '2025-10', end: '2025-10' },
      summary: {
        id: 'Finalis kategori mahasiswa lewat FITAMORA, aplikasi Android dengan deteksi postur berbasis AI MediaPipe.',
        en: 'University-category finalist with FITAMORA, an Android app with AI posture detection powered by MediaPipe.',
      },
      highlights: [
        {
          id: 'Membuat aplikasi Android native dengan deteksi postur AI MediaPipe.',
          en: 'Built a native Android app with AI posture detection using MediaPipe.',
        },
        {
          id: 'Mencapai babak final Samsung Solve for Tomorrow 2025 kategori Mahasiswa.',
          en: 'Reached the finals of Samsung Solve for Tomorrow 2025 in the university category.',
        },
      ],
      award: {
        label: { id: 'Finalis', en: 'Finalist' },
        scope: { id: 'Nasional', en: 'National' },
        organizer: 'Samsung Indonesia',
      },
      media: [
        {
          src: samsungCert,
          alt: {
            id: 'Sertifikat Finalis Samsung Solve for Tomorrow 2025',
            en: 'Samsung Solve for Tomorrow 2025 Finalist Certificate',
          },
          width: 1682,
          height: 1190,
        },
      ],
    },
  ],

  projectCategories: [
    { id: 'web-app', label: { id: 'Aplikasi Web', en: 'Web App' } },
    { id: 'backend', label: { id: 'Backend & API', en: 'Backend & API' } },
    { id: 'homelab', label: { id: 'Homelab', en: 'Homelab' } },
  ],

  projects: [
    {
      id: 'github-analyzer',
      title: { id: 'Github-Analyzer', en: 'Github-Analyzer' },
      tagline: {
        id: 'Analisis dan visualisasi repositori GitHub',
        en: 'GitHub repository analysis and visualization',
      },
      description: {
        id: 'Aplikasi full-stack untuk menganalisis statistik repositori GitHub dan memetakan struktur kode lintas bahasa sebagai graf AST. Backend terdistribusi .NET 10 dan worker asinkron berjalan di atas Redis Streams, dengan progres real-time lewat SSE.',
        en: 'A full-stack app that analyzes GitHub repository statistics and maps cross-language code structure as AST graphs. A distributed .NET 10 backend and async worker run on Redis Streams, with real-time progress over SSE.',
      },
      categoryIds: ['web-app', 'backend'],
      skillIds: ['dotnet', 'vue', 'typescript', 'postgresql', 'redis', 'docker'],
      cover: {
        src: githubAnalyzerCover,
        alt: {
          id: 'Graf kode Github-Analyzer dengan panel sumber UserController',
          en: 'Github-Analyzer code graph with the UserController source panel',
        },
        width: 1920,
        height: 953,
      },
      media: [
        {
          src: githubAnalyzerOverview,
          alt: {
            id: 'Ringkasan README dan statistik repositori di Github-Analyzer',
            en: 'README overview and repository statistics in Github-Analyzer',
          },
          width: 1920,
          height: 953,
        },
        {
          src: githubAnalyzerNewAnalysis,
          alt: {
            id: 'Formulir analisis repositori baru di Github-Analyzer',
            en: 'New repository analysis form in Github-Analyzer',
          },
          width: 1920,
          height: 953,
        },
        {
          src: githubAnalyzerGraph,
          alt: {
            id: 'Panel relasi node pada visualisasi graf Github-Analyzer',
            en: 'Node relations panel in the Github-Analyzer graph visualization',
          },
          width: 1920,
          height: 953,
        },
        {
          src: githubAnalyzerSearch,
          alt: {
            id: 'Pencarian node pada graf kode Github-Analyzer',
            en: 'Node search in the Github-Analyzer code graph',
          },
          width: 1920,
          height: 953,
        },
      ],
      links: [
        {
          label: { id: 'Repositori', en: 'Repository' },
          href: 'https://github.com/Jianyao17/Github-Analyzer',
        },
      ],
    },
    {
      id: 'samba-nice-webui',
      title: { id: 'Samba-Nice-WebUI', en: 'Samba-Nice-WebUI' },
      tagline: {
        id: 'Manajemen Samba Linux lewat browser',
        en: 'Browser-based Samba management for Linux',
      },
      description: {
        id: 'Layanan web Python untuk mengelola Samba share, direktori, serta akun dan grup Linux tanpa menyunting konfigurasi manual. Perubahan divalidasi dengan testparm dan dimuat ulang ke smbd tanpa downtime.',
        en: 'A Python web service for managing Samba shares, directories, and Linux users and groups without editing configuration by hand. Changes are validated with testparm and reloaded into smbd without downtime.',
      },
      categoryIds: ['homelab'],
      skillIds: ['python', 'docker', 'bash', 'pytest', 'github-actions'],
      cover: {
        src: sambaWebuiCover,
        alt: {
          id: 'Dasbor Samba-Nice-WebUI dengan status daemon dan daftar share',
          en: 'Samba-Nice-WebUI dashboard with daemon status and share list',
        },
        width: 1920,
        height: 953,
      },
      media: [
        {
          src: sambaWebuiShares,
          alt: {
            id: 'Daftar share Samba beserta hak akses dan pengguna',
            en: 'Samba share list with access rights and users',
          },
          width: 1920,
          height: 953,
        },
        {
          src: sambaWebuiShareEditor,
          alt: {
            id: 'Editor konfigurasi share Samba',
            en: 'Samba share configuration editor',
          },
          width: 1920,
          height: 953,
        },
        {
          src: sambaWebuiUsers,
          alt: {
            id: 'Manajemen pengguna dan grup Linux',
            en: 'Linux user and group management',
          },
          width: 1920,
          height: 953,
        },
        {
          src: sambaWebuiHistory,
          alt: {
            id: 'Riwayat perubahan konfigurasi Samba',
            en: 'Samba configuration change history',
          },
          width: 1920,
          height: 953,
        },
      ],
      links: [
        {
          label: { id: 'Repositori', en: 'Repository' },
          href: 'https://github.com/Jianyao17/Samba-Nice-WebUI',
        },
      ],
    },
    {
      id: 'parkiran-web',
      title: { id: 'Parkiran Web', en: 'Parkiran Web' },
      tagline: {
        id: 'Sistem manajemen parkir berbasis Laravel',
        en: 'Laravel-based parking management system',
      },
      description: {
        id: 'Aplikasi web untuk mengelola kendaraan, ruang parkir, dan pengguna dengan RBAC yang memisahkan hak akses admin dan pengguna. Status parkir diperbarui real-time lewat Livewire dan logika inti diuji dengan PHPUnit.',
        en: 'A web app for managing vehicles, parking spaces, and users with RBAC separating admin and user access. Parking status updates in real time through Livewire, and core logic is covered by PHPUnit tests.',
      },
      categoryIds: ['backend', 'web-app'],
      skillIds: ['php', 'laravel', 'mysql', 'phpunit'],
      cover: {
        src: parkiranCover,
        alt: {
          id: 'Halaman input parkir masuk untuk petugas',
          en: 'Vehicle entry page for parking attendants',
        },
        width: 1920,
        height: 953,
      },
      media: [
        {
          src: parkiranExit,
          alt: {
            id: 'Daftar kendaraan aktif dan tombol keluar',
            en: 'Active vehicle list with checkout actions',
          },
          width: 1920,
          height: 953,
        },
        {
          src: parkiranSpaces,
          alt: {
            id: 'Daftar ruang parkir beserta status keterisian',
            en: 'Parking space list with occupancy status',
          },
          width: 1920,
          height: 953,
        },
        {
          src: parkiranAdminParking,
          alt: {
            id: 'Riwayat parkir kendaraan di panel admin',
            en: 'Vehicle parking history in the admin panel',
          },
          width: 1920,
          height: 953,
        },
        {
          src: parkiranAdminSpaces,
          alt: {
            id: 'Pengelolaan data ruang parkir di panel admin',
            en: 'Parking space management in the admin panel',
          },
          width: 1920,
          height: 953,
        },
        {
          src: parkiranAdminUsers,
          alt: {
            id: 'Pengelolaan pengguna dan hak akses di panel admin',
            en: 'User and role management in the admin panel',
          },
          width: 1920,
          height: 953,
        },
      ],
      links: [
        {
          label: { id: 'Repositori', en: 'Repository' },
          href: 'https://github.com/Jianyao17/Parkiran-Web',
        },
      ],
    },
  ],

  education: [
    {
      id: 's1-informatika-untag',
      kind: 'degree',
      title: { id: 'S1 Teknik Informatika', en: 'B.Sc. in Informatics' },
      institution: {
        name: 'Universitas 17 Agustus 1945 Surabaya',
        logo: {
          src: untagLogo,
          alt: {
            id: 'Logo Universitas 17 Agustus 1945 Surabaya',
            en: 'Universitas 17 Agustus 1945 Surabaya logo',
          },
          width: 551,
          height: 557,
          fit: 'contain',
        },
      },
      period: { start: '2022-09', end: '2026-08' },
      location: { city: 'Surabaya', country: 'Indonesia' },
      description: {
        id: 'Menempuh pendidikan sarjana dengan fokus rekayasa perangkat lunak, basis data, dan interaksi manusia-komputer.',
        en: 'Pursued a bachelor degree focused on software engineering, databases, and human-computer interaction.',
      },
      highlights: [
        {
          id: 'Lulus Cumlaude dengan IPK 3,68/4,00.',
          en: 'Graduated Cumlaude with a 3.68/4.00 GPA.',
        },
        {
          id: 'Mengembangkan sistem analisis lintas bahasa dan visualisasi graf untuk memetakan struktur repositori GitHub sebagai tugas akhir.',
          en: 'Built a cross-language analysis and graph visualization system to map GitHub repository structure for the final thesis.',
        },
      ],
      degree: {
        level: 'S1',
        field: { id: 'Teknik Informatika', en: 'Informatics' },
        gpa: { value: 3.68, scale: 4 },
      },
      status: 'completed',
    },
    {
      id: 'smk-yppi-sulung',
      kind: 'training',
      title: { id: 'Teknik Jaringan Komputer', en: 'Computer Network Engineering' },
      institution: {
        name: 'SMK YPPI Sulung',
        logo: {
          src: yppiLogo,
          alt: { id: 'Logo SMK YPPI Sulung', en: 'SMK YPPI Sulung logo' },
          width: 512,
          height: 511,
          fit: 'contain',
        },
      },
      period: { start: '2019-07', end: '2022-06' },
      description: {
        id: 'Mempelajari administrasi jaringan komputer, instalasi sistem operasi, serta troubleshooting perangkat keras dan konektivitas jaringan.',
        en: 'Studied computer network administration, operating system installation, and troubleshooting for hardware and network connectivity.',
      },
      status: 'completed',
    },
    {
      id: 'englishscore-cefr-c1',
      kind: 'certification',
      title: {
        id: 'EnglishScore Core Skills – CEFR C1, Skor 578',
        en: 'EnglishScore Core Skills – CEFR C1, Score 578',
      },
      institution: {
        name: 'British Council',
        logo: {
          src: britishLogo,
          alt: { id: 'Logo British Council', en: 'British Council logo' },
          width: 256,
          height: 256,
          fit: 'contain',
        },
      },
      period: { start: '2026-05', end: '2026-05' },
      description: {
        id: 'Sertifikasi kemampuan bahasa Inggris tingkat CEFR C1 (Advanced) dengan skor keseluruhan 578 (Listening 599, Reading 589, Vocabulary 585, Grammar 531).',
        en: 'English proficiency certification at CEFR C1 (Advanced) level with an overall score of 578 (Listening 599, Reading 589, Vocabulary 585, Grammar 531).',
      },
      credential: {
        id: '555ebad95642',
        url: 'https://www.englishscore.com/verify',
        issuedAt: '2026-05',
      },
      media: [
        {
          src: englishScoreCert,
          alt: {
            id: 'Sertifikat EnglishScore Core Skills CEFR C1 Skor 578',
            en: 'EnglishScore Core Skills CEFR C1 Score 578 Certificate',
          },
          width: 1191,
          height: 1684,
        },
      ],
      status: 'completed',
    },
    {
      id: 'dicoding-backend-javascript',
      kind: 'course',
      title: {
        id: 'Belajar Back-End Pemula dengan JavaScript',
        en: 'Back-End Fundamentals with JavaScript',
      },
      institution: {
        name: 'Dicoding Indonesia',
        logo: {
          src: dicodingLogo,
          alt: { id: 'Logo Dicoding Indonesia', en: 'Dicoding Indonesia logo' },
          width: 700,
          height: 700,
        },
      },
      period: { start: '2025-05', end: '2025-05' },
      description: {
        id: 'Membangun RESTful API dan web service menggunakan Node.js dan Hapi, deployment di Amazon EC2, serta pengujian API otomatis dengan Postman.',
        en: 'Built RESTful APIs and web services using Node.js and Hapi, deployed on Amazon EC2, and wrote automated API tests with Postman.',
      },
      credential: {
        id: '81P2L0LWNZOY',
        url: 'https://www.dicoding.com/certificates/81P2L0LWNZOY',
        issuedAt: '2025-05',
        expiresAt: '2028-05',
        skillIds: ['javascript', 'nodejs', 'aws', 'postman'],
      },
      media: [
        {
          src: dicodingBackendCert,
          alt: {
            id: 'Sertifikat Belajar Back-End Pemula dengan JavaScript',
            en: 'Back-End Fundamentals with JavaScript Certificate',
          },
          width: 1684,
          height: 1191,
        },
      ],
      status: 'completed',
    },
    {
      id: 'dicoding-javascript-fundamentals',
      kind: 'course',
      title: {
        id: 'Belajar Dasar Pemrograman JavaScript',
        en: 'JavaScript Programming Fundamentals',
      },
      institution: {
        name: 'Dicoding Indonesia',
        logo: {
          src: dicodingLogo,
          alt: { id: 'Logo Dicoding Indonesia', en: 'Dicoding Indonesia logo' },
          width: 700,
          height: 700,
        },
      },
      period: { start: '2025-06', end: '2025-06' },
      description: {
        id: 'Dasar pemrograman JavaScript meliputi struktur data, modularisasi ECMAScript, OOP, pemrograman fungsional, asinkronus, dan pengujian kode.',
        en: 'JavaScript programming fundamentals covering data structures, ECMAScript modules, OOP, functional programming, asynchronous flows, and code testing.',
      },
      credential: {
        id: 'JMZVEY8YRPN9',
        url: 'https://www.dicoding.com/certificates/JMZVEY8YRPN9',
        issuedAt: '2025-06',
        expiresAt: '2028-06',
        skillIds: ['javascript', 'nodejs'],
      },
      media: [
        {
          src: dicodingJsCert,
          alt: {
            id: 'Sertifikat Belajar Dasar Pemrograman JavaScript',
            en: 'JavaScript Programming Fundamentals Certificate',
          },
          width: 1684,
          height: 1191,
        },
      ],
      status: 'completed',
    },
    {
      id: 'dicoding-aws-cloud-gen-ai',
      kind: 'course',
      title: {
        id: 'Belajar Dasar Cloud dan Gen AI di AWS',
        en: 'Cloud and Gen AI Fundamentals on AWS',
      },
      institution: {
        name: 'Dicoding Indonesia',
        logo: {
          src: dicodingLogo,
          alt: { id: 'Logo Dicoding Indonesia', en: 'Dicoding Indonesia logo' },
          width: 700,
          height: 700,
        },
      },
      period: { start: '2025-05', end: '2025-05' },
      description: {
        id: 'Pengantar layanan cloud AWS dan pemanfaatan generative AI untuk alur kerja pengembangan.',
        en: 'An introduction to AWS cloud services and using generative AI in development workflows.',
      },
      credential: {
        id: '1RXYE8MLKZVM',
        url: 'https://www.dicoding.com/certificates/1RXYE8MLKZVM',
        issuedAt: '2025-05',
        expiresAt: '2028-05',
        skillIds: ['aws'],
      },
      media: [
        {
          src: dicodingAwsCert,
          alt: {
            id: 'Sertifikat Belajar Dasar Cloud dan Gen AI di AWS',
            en: 'Cloud and Gen AI Fundamentals on AWS Certificate',
          },
          width: 1684,
          height: 1191,
        },
      ],
      status: 'completed',
    },
  ],
}
