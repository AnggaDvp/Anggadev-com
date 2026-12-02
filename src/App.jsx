import React, { useState, useEffect, lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';

const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    // Check if we have a saved scroll position for this path
    const savedPosition = sessionStorage.getItem(`scrollPos_${pathname}`);
    
    if (savedPosition && window.history.action === 'POP') {
      window.scrollTo(0, parseInt(savedPosition));
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname]);

  return null;
};

const ScrollManager = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      sessionStorage.setItem(`scrollPos_${pathname}`, window.scrollY.toString());
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [pathname]);

  return null;
};

import Cursor from './components/Cursor';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Education from './components/Education';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Blog from './components/Blog';
import Contact from './components/Contact';
import Footer from './components/Footer';
const ProjectDetail = lazy(() => import('./pages/ProjectDetail'));
const BlogDetail = lazy(() => import('./pages/BlogDetail'));
const TechDetail = lazy(() => import('./pages/TechDetail'));
const EducationDetail = lazy(() => import('./pages/EducationDetail'));
const DhimasDetail = lazy(() => import('./pages/DhimasDetail'));
const Kok4Detail = lazy(() => import('./pages/Kok4Detail'));

const translations = {
  'id': {
    'nav-home': 'Beranda',
    'nav-about': 'Tentang',
    'nav-education': 'Pendidikan',
    'nav-skills': 'Keahlian',
    'nav-projects': 'Proyek',
    'nav-blog': 'Blog',
    'nav-contact': 'Kontak',
    'exp-title': 'Pengalaman Kerja',
    'exp-intern-title': 'Marketplace & Website Maintenance',
    'exp-intern-company': 'PT Dhimas Mitra Internasional',
    'exp-intern-desc': 'Bertanggung jawab dalam pengelolaan marketplace, pemeliharaan website, serta memantau aktivitas belanja pelanggan untuk memastikan operasional berjalan lancar di dhimasmitra.co.id.',
    'exp-nss-title': 'Marketing Eksekutif',
    'exp-nss-company': 'NSS Group (Nusantara Sakti Group)',
    'exp-nss-desc': 'Bertanggung jawab dalam strategi pemasaran, pengelolaan data konsumen, WhatsApp Blast, serta optimasi engagement untuk mendukung pertumbuhan bisnis NSS Group.',
    'exp-kok4-title': 'Kolaborasi Brand Fashion',
    'exp-kok4-company': 'KOK4INSTUDIO',
    'exp-kok4-desc': 'Kolaborasi dalam pengembangan dan pengelolaan brand fashion KOK4INSTUDIO, fokus pada kualitas produk, desain, dan strategi digital.',
    'hero-subtitle': 'Saya Bintang DWI Anggara. Saya tidak sekadar menulis kode, saya mengubah kebutuhan bisnis Anda menjadi sistem operasional yang efisien, terstruktur, dan berbasis data.',
    'hero-cta': 'Mulai Kolaborasi',
    'hero-cv': 'Download CV',
    'hero-explore': 'Eksplorasi Proyek',
    'hero-role': 'Software Developer, Data & Digital Marketing',
    'hero-profile-alt': 'Foto Bintang DWI Anggara',
    'about-title': 'Halo! Saya Angga',
    'about-p1': 'Saya seorang Fullstack Developer yang lebih suka ngetik kode daripada ngetik "P" di chat. Fokus saya adalah membangun sistem yang efisien dan enak dilihat.',
    'about-p2': 'Bukan sekadar koding, saya juga suka ngulik data dan strategi marketplace. Jadi, sistem yang saya bangun nggak cuma jalan, tapi juga bantu bisnis tumbuh.',
    'about-quote': '"Kalo bisa otomatis, kenapa harus manual? Kalo bisa rapi, kenapa harus berantakan?"',
    'about-name': 'Bintang DWI Anggara',
    'about-role': 'Fullstack Developer & Digital Strategist',
    'about-image-alt': 'Potret Bintang DWI Anggara',
    'about-education-title': 'Pendidikan',
    'about-school-name': 'SMKN 1 Jakarta',
    'about-school-short': 'Sekolah teknik tertua di Jakarta yang didirikan sejak tahun 1906.',
    'about-school-desc': 'Sekolah Menengah Kejuruan Negeri 1 Jakarta adalah sekolah teknik tertua di Jakarta, didirikan pada tahun 1906 dengan nama "KONING KLIKE WILHELMINA SCHOOL" (KWS). Sekolah ini memiliki sejarah panjang dalam mencetak tenaga teknik profesional sejak masa Hindia Belanda hingga kini.',
    'about-school-link': 'Kunjungi Website SMKN 1 Jakarta',
    'about-major-name': 'Rekayasa Perangkat Lunak (RPL)',
    'about-major-short': 'Bidang profesi yang mendalami pengembangan perangkat lunak.',
    'about-major-desc': 'Bidang profesi yang mendalami cara-cara pengembangan perangkat lunak termasuk pembuatan, pemeliharaan, manajemen organisasi pengembanganan perangkat lunak dan manajemen kualitas.',
    'about-read-more': 'Selengkapnya',
    'about-read-less': 'Tutup',
    'common-back': 'Kembali',
    'skills-title': 'Senjata Andalan',
    'skills-subtitle': 'Kombinasi teknologi yang saya gunakan untuk mewujudkan ide menjadi kenyataan.',
    'projects-title': 'Proyek Unggulan',
    'projects-subtitle': 'Portfolio karya nyata yang didesain khusus untuk menyelesaikan masalah operasional dan meningkatkan efisiensi perusahaan.',
    'projects-github': 'Lihat di GitHub',
    'blog-title': 'Blog & Artikel',
    'blog-desc': 'Berbagi pemikiran tentang teknologi, pengembangan sistem, dan strategi digital untuk bisnis masa kini.',
    'contact-title': 'Mulai Kolaborasi',
    'contact-subtitle': 'Punya ide proyek atau sekadar ingin menyapa? Mari bicara!',
    'contact-info-title': 'Informasi Kontak',
    'contact-email-label': 'Email',
    'contact-google-label': 'Google / Gmail',
    'contact-whatsapp-label': 'WhatsApp',
    'contact-social-title': 'Sosial Media',
    'contact-form-name': 'Nama Lengkap',
    'contact-form-name-placeholder': 'Masukkan nama Anda',
    'contact-form-email': 'Email',
    'contact-form-email-placeholder': 'email@example.com',
    'contact-form-message': 'Pesan',
    'contact-form-message-placeholder': 'Ceritakan proyek Anda...',
    'contact-form-wa': 'WhatsApp',
    'contact-form-email-btn': 'Kirim Email',
    'footer-tagline': 'Bikin masa depan digital yang clean & data yang legit. No debat! 🚀',
    'footer-quick-links': 'Sat Set',
    'footer-rights': 'All Rights Reserved. Aman!',
  },
  'en': {
    'nav-home': 'Home',
    'nav-about': 'About',
    'nav-education': 'Education',
    'nav-skills': 'Skills',
    'nav-projects': 'Projects',
    'nav-blog': 'Blog',
    'nav-contact': 'Contact',
    'exp-title': 'Work Experience',
    'exp-intern-title': 'Marketplace & Website Maintenance',
    'exp-intern-company': 'PT Dhimas Mitra Internasional',
    'exp-intern-desc': 'Responsible for managing the marketplace, maintaining the website, and monitoring customer purchasing activities to ensure smooth operations at dhimasmitra.co.id.',
    'exp-nss-title': 'Marketing Executive',
    'exp-nss-company': 'NSS Group (Nusantara Sakti Group)',
    'exp-nss-desc': 'Responsible for marketing strategy, consumer data management, WhatsApp Blast, and engagement optimization to support NSS Group business growth.',
    'exp-kok4-title': 'Fashion Brand Collaboration',
    'exp-kok4-company': 'KOK4INSTUDIO',
    'exp-kok4-desc': 'Collaboration in developing and managing KOK4INSTUDIO fashion brand, focusing on product quality, design, and digital strategy.',
    'hero-subtitle': "I'm Bintang DWI Anggara. I don't just write code; I transform your business needs into efficient, structured, and data-driven operational systems.",
    'hero-cta': 'Start Collaboration',
    'hero-cv': 'Download CV',
    'hero-explore': 'Explore Projects',
    'hero-role': 'Software Developer, Data & Digital Marketing',
    'hero-profile-alt': "Bintang DWI Anggara's Photo",
    'about-title': "Hi! I'm Angga",
    'about-p1': "I'm a Fullstack Developer who prefers writing code over typing 'P' in chat. My focus is building efficient and visually appealing systems.",
    'about-p2': "Beyond just coding, I also enjoy digging into data and marketplace strategies. So, the systems I build don't just run; they help businesses grow.",
    'about-quote': '"If it can be automated, why do it manually? If it can be neat, why let it be messy?"',
    'about-name': 'Bintang DWI Anggara',
    'about-role': 'Fullstack Developer & Digital Strategist',
    'about-image-alt': 'Portrait of Bintang DWI Anggara',
    'about-education-title': 'Education',
    'about-school-name': 'SMKN 1 Jakarta',
    'about-school-short': 'The oldest technical vocational school in Jakarta, founded in 1906.',
    'about-school-desc': 'SMKN 1 Jakarta is the oldest technical vocational school in Jakarta, founded in 1906 as "KONING KLIKE WILHELMINA SCHOOL" (KWS). It has a long history of producing professional technical personnel since the Dutch East Indies era until today.',
    'about-school-link': 'Visit SMKN 1 Jakarta Website',
    'about-major-name': 'Software Engineering (RPL)',
    'about-major-short': 'A professional field focusing on software development.',
    'about-major-desc': 'A professional field focusing on software development methods, including creation, maintenance, quality management, and development organization.',
    'about-read-more': 'Read More',
    'about-read-less': 'Show Less',
    'common-back': 'Back',
    'skills-title': 'Main Weaponry',
    'skills-subtitle': 'The technology combination I use to turn ideas into reality.',
    'projects-title': 'Featured Projects',
    'projects-subtitle': 'A portfolio of real-world works specifically designed to solve operational problems and improve company efficiency.',
    'projects-github': 'View on GitHub',
    'blog-title': 'Blog & Articles',
    'blog-desc': 'Sharing thoughts on technology, system development, and digital strategies for modern business.',
    'contact-title': 'Start Collaboration',
    'contact-subtitle': 'Have a project idea or just want to say hi? Let\'s talk!',
    'contact-info-title': 'Contact Information',
    'contact-email-label': 'Email',
    'contact-google-label': 'Google / Gmail',
    'contact-whatsapp-label': 'WhatsApp',
    'contact-social-title': 'Social Media',
    'contact-form-name': 'Full Name',
    'contact-form-name-placeholder': 'Enter your name',
    'contact-form-email': 'Email',
    'contact-form-email-placeholder': 'email@example.com',
    'contact-form-message': 'Message',
    'contact-form-message-placeholder': 'Tell me about your project...',
    'contact-form-wa': 'WhatsApp',
    'contact-form-email-btn': 'Send Email',
    'footer-tagline': 'Building clean & legit digital future. No cap! 🚀',
    'footer-quick-links': 'Quick Links',
    'footer-rights': 'All Rights Reserved. Safe!',
  }
};

function App() {
  const [currentLang, setCurrentLang] = useState(localStorage.getItem('lang') || 'id');

  const toggleLanguage = () => {
    const nextLang = currentLang === 'id' ? 'en' : 'id';
    setCurrentLang(nextLang);
    localStorage.setItem('lang', nextLang);
  };

  return (
    <Router>
      <ScrollToTop />
      <ScrollManager />
      <div className="bg-darkBg text-gray-100 min-h-screen selection:bg-purple-500 selection:text-white antialiased overflow-x-hidden">
        <Cursor />
        <Navbar currentLang={currentLang} toggleLanguage={toggleLanguage} translations={translations} />
        
        <Suspense fallback={
          <div className="min-h-screen flex items-center justify-center bg-darkBg">
            <div className="w-10 h-10 rounded-full border-2 border-purple-500/30 border-t-purple-500 animate-spin" aria-label="Loading"></div>
          </div>
        }>
        <Routes>
          <Route path="/" element={
            <main>
              <Hero translations={translations} currentLang={currentLang} />
              <About translations={translations} currentLang={currentLang} />
              <Education translations={translations} currentLang={currentLang} />
              <Skills translations={translations} currentLang={currentLang} />
              <Projects translations={translations} currentLang={currentLang} />
              <Blog translations={translations} currentLang={currentLang} />
              <Contact translations={translations} currentLang={currentLang} />
            </main>
          } />
          <Route path="/detail/:id" element={<ProjectDetail translations={translations} currentLang={currentLang} />} />
          <Route path="/blog/:id" element={<BlogDetail translations={translations} currentLang={currentLang} />} />
          <Route path="/tech/:id" element={<TechDetail currentLang={currentLang} />} />
          <Route path="/education" element={<EducationDetail translations={translations} currentLang={currentLang} />} />
          <Route path="/dhimas-detail" element={<DhimasDetail translations={translations} currentLang={currentLang} />} />
          <Route path="/kok4-detail" element={<Kok4Detail translations={translations} currentLang={currentLang} />} />
        </Routes>
        </Suspense>

        <Footer translations={translations} currentLang={currentLang} />
      </div>
    </Router>
  );
}

export default App;
