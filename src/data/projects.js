// Satu sumber data untuk daftar project portfolio.
// Dipakai oleh components/Projects.jsx (kartu) dan pages/ProjectDetail.jsx (halaman detail).
export const projects = [
  {
    id: 'agency-finance-honda',
    title: 'Agency Finance Honda',
    category: 'Web App • Finance',
    desc: {
      id: 'Platform digital untuk informasi & pengajuan kredit motor Honda baru serta dana tunai dengan jaminan BPKB. Dilengkapi katalog motor, simulasi angsuran, dan alur "Customer Gate" untuk identifikasi calon pelanggan.',
      en: 'A digital platform for information and applications of new Honda motorcycle loans and cash loans with BPKB collateral. Equipped with a motorcycle catalog, installment simulation, and a "Customer Gate" flow for prospect identification.',
    },
    image: '/Picture/projects/agency-finance-honda.png',
    demo: 'https://agency-finance-honda.vercel.app',
    repo: '',
    tech: [
      { name: 'Next.js', icon: 'fab fa-react', color: 'bg-black text-white' },
      { name: 'TypeScript', icon: 'fas fa-code', color: 'bg-blue-600' },
      { name: 'Tailwind', icon: 'fab fa-css3-alt', color: 'bg-sky-500' },
      { name: 'Supabase', icon: 'fas fa-database', color: 'bg-emerald-600' },
      { name: 'Vercel', icon: 'fas fa-rocket', color: 'bg-white text-black' },
    ],
    extra: [
      { label: { id: 'Framework', en: 'Framework' }, value: 'Next.js (App Router)' },
      { label: { id: 'Backend', en: 'Backend' }, value: 'Supabase' },
      { label: { id: 'Hosting', en: 'Hosting' }, value: 'Vercel' },
    ],
  },
  {
    id: 'ruangku',
    title: 'RuangKu',
    category: 'Web App • Productivity',
    desc: {
      id: 'Personal workspace untuk menyimpan file, mengelola to-do list, dan memantau keuangan dalam satu tempat. Data tiap akun terpisah dan aman, lengkap dengan notifikasi otomatis.',
      en: 'A personal workspace to store files, manage a to-do list, and monitor finances in one place. Each account\'s data is separated and secure, complete with automatic notifications.',
    },
    image: '/Picture/projects/ruangku.png',
    demo: 'https://ruangku-flax.vercel.app/',
    repo: 'https://github.com/AnggaDvp/ruangku',
    tech: [
      { name: 'Next.js', icon: 'fab fa-react', color: 'bg-black text-white' },
      { name: 'TypeScript', icon: 'fas fa-code', color: 'bg-blue-600' },
      { name: 'Tailwind', icon: 'fab fa-css3-alt', color: 'bg-sky-500' },
      { name: 'Supabase', icon: 'fas fa-database', color: 'bg-emerald-600' },
      { name: 'Vercel', icon: 'fas fa-rocket', color: 'bg-white text-black' },
    ],
    extra: [
      { label: { id: 'Framework', en: 'Framework' }, value: 'Next.js (App Router)' },
      { label: { id: 'Backend', en: 'Backend' }, value: 'Supabase' },
      { label: { id: 'Hosting', en: 'Hosting' }, value: 'Vercel' },
    ],
  },
  {
    id: 'sistem-nss-swb31',
    title: 'Sistem NSS SWB31',
    category: 'Web App • CRM Sales',
    desc: {
      id: 'Aplikasi manajemen data konsumen & WhatsApp Blast untuk tim sales. Mendukung input data, tabel data dengan detail konsumen, template pesan otomatis (salam sesuai waktu), status komunikasi, export CSV, dan backup berkala.',
      en: 'A consumer data management & WhatsApp Blast application for sales teams. Supports data input, a data table with consumer details, time-based greeting message templates, communication status, CSV export, and scheduled backups.',
    },
    image: '/Picture/projects/sistem-nss-swb31.png',
    demo: '',
    repo: 'https://github.com/AnggaDvp/SISTEM-SWB31',
    tech: [
      { name: 'Next.js', icon: 'fab fa-react', color: 'bg-black text-white' },
      { name: 'React', icon: 'fab fa-react', color: 'bg-cyan-500' },
      { name: 'TypeScript', icon: 'fas fa-code', color: 'bg-blue-600' },
      { name: 'Turso', icon: 'fas fa-database', color: 'bg-teal-600' },
      { name: 'Vercel', icon: 'fas fa-rocket', color: 'bg-white text-black' },
    ],
    extra: [
      { label: { id: 'Framework', en: 'Framework' }, value: 'Next.js (App Router)' },
      { label: { id: 'Database', en: 'Database' }, value: 'Turso (libSQL)' },
      { label: { id: 'Hosting', en: 'Hosting' }, value: 'Vercel' },
    ],
  },
];

export default projects;
