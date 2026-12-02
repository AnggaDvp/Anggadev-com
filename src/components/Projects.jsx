import React from 'react';
import { Link } from 'react-router-dom';
import { projects } from '../data/projects';

const Projects = ({ translations, currentLang }) => {
  return (
    <section id="proyek" className="py-24 bg-darkBg relative transition-colors duration-300 border-t border-purple-900/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16" data-aos="fade-up">
          <div className="max-w-2xl">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">{translations[currentLang]['projects-title']}</h2>
            <p className="text-gray-400 text-lg">{translations[currentLang]['projects-subtitle']}</p>
          </div>
          <div className="mt-6 md:mt-0">
            <a href="https://github.com/AnggaDvp" target="_blank" rel="noopener noreferrer" className="text-purple-400 hover:text-purple-300 flex items-center gap-2 font-bold transition group bg-purple-900/30 px-6 py-3 rounded-full">
              {translations[currentLang]['projects-github']} <i className="fab fa-github text-xl group-hover:rotate-12 transition"></i>
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
          {projects.map((project, idx) => {
            const externalLink = project.demo || project.repo;
            const externalIcon = project.demo ? 'fas fa-external-link-alt' : 'fab fa-github';
            return (
              <article key={project.id} className="glass-card rounded-3xl overflow-hidden group relative flex flex-col" data-aos="fade-up" data-aos-delay={100 * (idx + 1)}>
                <div className="relative aspect-[16/10] overflow-hidden bg-gradient-to-br from-purple-900/40 via-[#0a0a0a] to-indigo-900/40">
                  <img
                    src={project.image}
                    alt={project.title}
                    loading="lazy"
                    onError={(e) => { e.currentTarget.style.display = 'none'; }}
                    className="w-full h-full object-cover object-top transform group-hover:scale-105 transition duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity"></div>

                  <div className="absolute top-5 left-5 flex gap-2">
                    <span className="px-4 py-1.5 bg-white/10 backdrop-blur-xl border border-white/20 text-white text-xs rounded-full font-bold shadow-xl">{project.category}</span>
                  </div>

                  <div className="absolute bottom-5 left-5 right-5 flex flex-wrap gap-2">
                    {project.tech.slice(0, 3).map((t, tIdx) => (
                      <span key={tIdx} className="px-3 py-1 bg-black/40 backdrop-blur-md border border-white/10 text-white text-[10px] uppercase tracking-wider rounded-lg font-bold shadow-sm flex items-center gap-1.5">
                        <i className={`${t.icon} text-purple-400`}></i> {t.name}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="p-7 flex-1 flex flex-col relative">
                  <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-purple-500 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-purple-400 transition-colors">{project.title}</h3>
                  <p className="text-gray-400 mb-8 text-sm leading-relaxed flex-1">{project.desc[currentLang]}</p>

                  <div className="flex gap-3 mt-auto">
                    <Link
                      to={`/detail/${project.id}`}
                      className="flex-1 bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 px-6 rounded-xl transition text-center text-sm shadow-lg shadow-purple-900/20 hover:shadow-purple-900/40 hover:-translate-y-0.5"
                    >
                      {currentLang === 'id' ? 'Detail Proyek' : 'Project Details'}
                    </Link>
                    {externalLink && (
                      <a
                        href={externalLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={project.demo ? 'Live demo' : 'GitHub repository'}
                        className="w-12 h-12 flex items-center justify-center rounded-xl bg-white/5 border border-white/10 text-white hover:bg-purple-600 hover:border-purple-500 transition-all duration-300 shadow-lg hover:shadow-purple-900/40 hover:-translate-y-0.5"
                      >
                        <i className={`${externalIcon} text-lg`}></i>
                      </a>
                    )}
                    {project.repo && project.demo && (
                      <a
                        href={project.repo}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="GitHub repository"
                        className="w-12 h-12 flex items-center justify-center rounded-xl bg-white/5 border border-white/10 text-white hover:bg-purple-600 hover:border-purple-500 transition-all duration-300 shadow-lg hover:shadow-purple-900/40 hover:-translate-y-0.5"
                      >
                        <i className="fab fa-github text-lg"></i>
                      </a>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Projects;
