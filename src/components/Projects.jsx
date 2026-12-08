import { useState } from 'react';
import { projects, projectCategories } from '../data';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Github, ExternalLink } from 'lucide-react';
import SpotlightCard from './SpotlightCard';

const Projects = () => {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredProjects =
    activeCategory === 'All'
      ? projects
      : projects.filter((project) => project.filterGroup === activeCategory);

  return (
    <div className="section-padding">
      <div className="container">
        <div className="section-header projects-header">
          <div>
            <span className="section-eyebrow">SELECTED WORKS</span>
            <h2 className="section-title">
              Projects & <span className="text-neon">Systems</span>
            </h2>
          </div>

          <div className="filter-tabs" role="tablist" aria-label="Project categories">
            {projectCategories.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`filter-btn ${isActive ? 'active' : ''}`}
                  onClick={() => setActiveCategory(category)}
                >
                  {isActive && (
                    <motion.span
                      layoutId="project-filter-pill"
                      className="filter-pill-bg"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                  <span className="filter-btn-label">{category}</span>
                </button>
              );
            })}
          </div>
        </div>

        <motion.div layout className="projects-grid">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => {
              const primaryUrl = project.demo || project.github;
              return (
                <motion.div
                  key={project.title}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  transition={{
                    duration: 0.35,
                    delay: index * 0.03,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <SpotlightCard className="project-card-inner">
                    <div className="card-top">
                      <span className="badge">{project.category}</span>
                      <span className="year text-muted">{project.date}</span>
                    </div>

                    <div className="project-title-row">
                      <h3 className="project-title">{project.title}</h3>
                      {primaryUrl && (
                        <a
                          href={primaryUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="card-arrow-btn"
                          aria-label={`Open ${project.title}`}
                        >
                          <ArrowUpRight size={18} />
                        </a>
                      )}
                    </div>

                    <p className="project-desc">{project.desc}</p>

                    <div className="project-footer">
                      <div className="tech-stack">{project.tech}</div>

                      <div className="project-links">
                        {project.github && (
                          <a
                            href={project.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="project-link-btn"
                          >
                            <Github size={15} />
                            <span>GitHub</span>
                          </a>
                        )}
                        {project.demo && (
                          <a
                            href={project.demo}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="project-link-btn project-link-demo"
                          >
                            <ExternalLink size={15} />
                            <span>Live / DOI</span>
                          </a>
                        )}
                      </div>
                    </div>
                  </SpotlightCard>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
};

export default Projects;
