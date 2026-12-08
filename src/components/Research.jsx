import { research } from '../data';
import { BookOpen, ShieldCheck, FlaskConical, ExternalLink } from 'lucide-react';
import SpotlightCard from './SpotlightCard';

const Research = () => {
  const { featuredPaper, patents, activeResearch } = research;

  return (
    <div className="section-padding bg-dark-alt" id="research">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">ACADEMIC & IP</span>
          <h2 className="section-title">
            Research & <span className="text-neon">Intellectual Property</span>
          </h2>
        </div>

        {/* Featured Springer Nature Publication */}
        <SpotlightCard className="research-featured-card">
          <div className="card-top">
            <span className="badge badge-neon">
              <BookOpen size={14} />
              <span>{featuredPaper.status} · Springer Nature</span>
            </span>
            <span className="year text-muted">DOI: {featuredPaper.doi}</span>
          </div>

          <h3 className="research-paper-title">{featuredPaper.title}</h3>
          <p className="research-authors">
            <strong>Authors:</strong> {featuredPaper.authors}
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
              <ExternalLink size={15} />
              <span>Read Full Paper</span>
            </a>
          </div>
        </SpotlightCard>

        {/* Patents & IP */}
        <h3 className="subsection-title">
          <ShieldCheck size={19} color="var(--neon)" />
          <span>Patents & Registered Designs</span>
        </h3>
        <div className="research-grid">
          {patents.map((item, idx) => (
            <SpotlightCard key={item.id} delay={idx * 0.08}>
              <div className="card-top">
                <span className="badge">{item.type}</span>
                <span className="year text-neon">{item.id}</span>
              </div>
              <h4 className="research-card-title">{item.title}</h4>
              <p className="research-meta text-muted">{item.jurisdiction}</p>
              <p className="project-desc">{item.desc}</p>
              <div className="tech-stack">{item.domain}</div>
            </SpotlightCard>
          ))}
        </div>

        {/* Active Research & Preprints */}
        <h3 className="subsection-title">
          <FlaskConical size={19} color="var(--neon)" />
          <span>Active Research & Open Artifacts</span>
        </h3>
        <div className="research-grid">
          {activeResearch.map((item, idx) => (
            <SpotlightCard key={item.title} delay={idx * 0.08}>
              <div className="card-top">
                <span className="badge">{item.status}</span>
                <span className="year text-muted">{item.venue}</span>
              </div>
              <h4 className="research-card-title">{item.title}</h4>
              <p className="project-desc">{item.desc}</p>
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
                  <ExternalLink size={15} />
                  <span>Inspect</span>
                </a>
              </div>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Research;
