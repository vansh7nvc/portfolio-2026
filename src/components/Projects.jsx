import { useState } from 'react';
import { projects, projectCategories } from '../data';
import { motion } from 'framer-motion';
import { ArrowUpRight, Github, ExternalLink } from 'lucide-react';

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
          <h2 className="section-title">SELECTED <span className="text-neon">WORKS</span></h2>
          <div className="filter-tabs" role="tablist" aria-label="Project categories">
            {projectCategories.map((category) => (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={activeCategory === category}
                className={`filter-btn ${activeCategory === category ? 'active' : ''}`}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
        
        <div className="projects-grid">
          {filteredProjects.map((project, index) => {
            const primaryUrl = project.demo || project.github;
            return (
              <motion.div 
                key={project.title}
                className="card project-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.06 }}
              >
                <div className="card-top">
                  <span className="badge">{project.category}</span>
                  <span className="year text-muted">{project.date}</span>
                </div>
                
                <h3 className="project-title">{project.title}</h3>
                
                <p className="project-desc">{project.desc}</p>
                
                <div className="tech-stack text-neon">
                  {project.tech}
                </div>

                <div className="project-links">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-link-btn"
                    >
                      <Github size={16} />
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
                      <ExternalLink size={16} />
                      <span>Live / DOI</span>
                    </a>
                  )}
                </div>
                
                {primaryUrl && (
                  <a
                    href={primaryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="icon-overlay"
                    aria-label={`Open ${project.title}`}
                  >
                    <ArrowUpRight size={32} color="var(--black)" />
                  </a>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Projects;
