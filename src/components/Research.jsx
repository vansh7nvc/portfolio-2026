import { research } from '../data';
import { motion } from 'framer-motion';
import { BookOpen, ShieldCheck, FlaskConical, ExternalLink } from 'lucide-react';

const Research = () => {
  const { featuredPaper, patents, activeResearch } = research;

  return (
    <div className="section-padding bg-dark-alt" id="research">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">
            RESEARCH & <span className="text-neon">INTELLECTUAL PROPERTY</span>
          </h2>
        </div>

        {/* Featured Springer Nature Publication */}
        <motion.div
          className="card research-featured-card"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div className="card-top">
            <span className="badge badge-neon">
              <BookOpen size={14} style={{ marginRight: '6px', verticalAlign: 'middle' }} />
              {featuredPaper.status} · Springer Nature
            </span>
            <span className="year text-muted">DOI: {featuredPaper.doi}</span>
          </div>

          <h3 className="research-paper-title">{featuredPaper.title}</h3>
          <p className="research-authors text-muted">
            <strong style={{ color: 'var(--white)' }}>Authors:</strong> {featuredPaper.authors}
          </p>
          <p className="research-venue text-neon">
            {featuredPaper.venue} ({featuredPaper.year})
          </p>

          <ul className="research-highlights">
            {featuredPaper.highlights.map((point, idx) => (
              <li key={idx}>{point}</li>
            ))}
          </ul>

          <div className="research-footer">
            <div className="telemetry-items">
              {featuredPaper.tags.map((tag) => (
                <span key={tag} className="telemetry-tag">{tag}</span>
              ))}
            </div>
            <a
              href={featuredPaper.url}
              target="_blank"
              rel="noopener noreferrer"
              className="project-link-btn project-link-demo"
            >
              <ExternalLink size={16} />
              <span>Read Full Paper</span>
            </a>
          </div>
        </motion.div>

        {/* Patents & IP */}
        <h3 className="subsection-title">
          <ShieldCheck size={20} color="var(--neon)" />
          <span>PATENTS & REGISTERED DESIGNS</span>
        </h3>
        <div className="research-grid">
          {patents.map((item, idx) => (
            <motion.div
              key={item.id}
              className="card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
            >
              <div className="card-top">
                <span className="badge">{item.type}</span>
                <span className="year text-neon">{item.id}</span>
              </div>
              <h4 className="research-card-title">{item.title}</h4>
              <p className="research-meta text-muted">{item.jurisdiction}</p>
              <p className="project-desc" style={{ marginBottom: '16px' }}>{item.desc}</p>
              <div className="tech-stack text-neon">{item.domain}</div>
            </motion.div>
          ))}
        </div>

        {/* Active Research & Preprints */}
        <h3 className="subsection-title">
          <FlaskConical size={20} color="var(--neon)" />
          <span>ACTIVE RESEARCH & OPEN ARTIFACTS</span>
        </h3>
        <div className="research-grid">
          {activeResearch.map((item, idx) => (
            <motion.div
              key={item.title}
              className="card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
            >
              <div className="card-top">
                <span className="badge">{item.status}</span>
                <span className="year text-muted">{item.venue}</span>
              </div>
              <h4 className="research-card-title">{item.title}</h4>
              <p className="project-desc" style={{ marginBottom: '16px' }}>{item.desc}</p>
              <div className="research-footer">
                <div className="telemetry-items">
                  {item.tags.map((tag) => (
                    <span key={tag} className="telemetry-tag">{tag}</span>
                  ))}
                </div>
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-link-btn"
                >
                  <ExternalLink size={16} />
                  <span>Inspect</span>
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Research;
