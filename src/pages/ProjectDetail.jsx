import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import AOS from 'aos';
import { projects } from '../data/projects';

const ProjectDetail = ({ translations, currentLang }) => {
  const { id } = useParams();
  const project = projects.find(p => p.id === id);

  useEffect(() => {
    AOS.init({ duration: 600, easing: 'ease-out-cubic', once: true });
  }, []);

  if (!project) {
    return (
      <div className="pt-28 pb-20 px-4 min-h-screen flex items-center justify-center bg-darkBg">
        <div className="text-center">
          <i className="fas fa-folder-open text-6xl text-gray-700 mb-6"></i>
          <h2 className="text-2xl font-bold text-white mb-4">
            {currentLang === 'id' ? 'Proyek Tidak Ditemukan' : 'Project Not Found'}
          </h2>
          <p className="text-gray-400 mb-8">
            {currentLang === 'id' ? 'Proyek yang Anda cari tidak tersedia.' : 'The project you are looking for is not available.'}
          </p>
          <Link to="/" className="inline-flex items-center gap-2 bg-purple-600 hover:bg-purple-700 text-white font-bold py-4 px-8 rounded-full transition">
            <i className="fas fa-arrow-left"></i> {currentLang === 'id' ? 'Kembali ke Portfolio' : 'Back to Portfolio'}
          </Link>
        </div>
      </div>
    );
  }

  return (
    <main className="pt-28 pb-20 px-4 bg-darkBg min-h-screen">
      <div className="max-w-4xl mx-auto">
        <div className="animate-fade-in">
          <div className="text-center mb-12" data-aos="fade-up">
            <span className="px-4 py-1.5 rounded-full bg-purple-900/30 text-purple-400 text-sm font-bold tracking-widest uppercase">
              {project.category}
            </span>
            <h1 className="text-4xl md:text-5xl font-bold text-white mt-6 mb-4">
              {project.title}
            </h1>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              {project.desc[currentLang]}
            </p>
          </div>

          <div className="glass-card rounded-3xl overflow-hidden mb-12 shadow-xl border border-purple-900/20 bg-gradient-to-br from-purple-900/40 via-[#0a0a0a] to-indigo-900/40" data-aos="zoom-in">
            <img
              src={project.image}
              alt={project.title}
              onError={(e) => { e.currentTarget.style.display = 'none'; }}
              className="w-full h-80 object-cover object-top"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <div className="glass-card rounded-2xl p-8 bg-white/5 border border-purple-900/20" data-aos="fade-right">
              <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                <i className="fas fa-code text-purple-500"></i> {currentLang === 'id' ? 'Teknologi' : 'Tech Stack'}
              </h3>
              <div className="flex flex-wrap gap-3">
                {project.tech.map((t, idx) => (
                  <span key={idx} className="px-4 py-2 bg-purple-900/20 text-purple-300 rounded-xl text-sm font-bold border border-purple-900/30 shadow-sm flex items-center gap-2">
                    <i className={t.icon}></i> {t.name}
                  </span>
                ))}
              </div>
            </div>

            <div className="glass-card rounded-2xl p-8 bg-white/5 border border-purple-900/20" data-aos="fade-left">
              <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                <i className="fas fa-link text-purple-500"></i> {currentLang === 'id' ? 'Tautan Proyek' : 'Project Links'}
              </h3>
              <div className="space-y-3">
                {project.demo && (
                  <a href={project.demo} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between p-4 bg-purple-600 hover:bg-purple-700 text-white rounded-xl transition font-bold group shadow-lg shadow-purple-900/20">
                    <span>{currentLang === 'id' ? 'Kunjungi Website' : 'Visit Website'}</span>
                    <i className="fas fa-external-link-alt group-hover:rotate-12 transition"></i>
                  </a>
                )}
                {project.repo && (
                  <a href={project.repo} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between p-4 bg-white/5 border border-white/10 hover:bg-white/10 text-white rounded-xl transition font-bold group">
                    <span>GitHub Repository</span>
                    <i className="fab fa-github text-lg group-hover:rotate-12 transition"></i>
                  </a>
                )}
              </div>
            </div>
          </div>

          {project.extra && project.extra.length > 0 && (
            <div className="glass-card rounded-2xl p-8 bg-white/5 border border-purple-900/20 mb-12" data-aos="fade-up">
              <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                <i className="fas fa-rocket text-purple-500"></i> {currentLang === 'id' ? 'Detail Teknis' : 'Technical Details'}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {project.extra.map((item, idx) => (
                  <div key={idx} className="p-4 bg-purple-900/20 rounded-xl border border-purple-900/30">
                    <p className="text-gray-400 text-sm mb-1">{item.label[currentLang]}</p>
                    <p className="text-white font-bold">{item.value}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="text-center" data-aos="fade-up">
            <Link to="/" className="inline-flex items-center gap-2 text-purple-400 font-bold hover:gap-4 transition-all">
              <i className="fas fa-arrow-left"></i> {currentLang === 'id' ? 'Kembali ke Portfolio' : 'Back to Portfolio'}
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
};

export default ProjectDetail;
