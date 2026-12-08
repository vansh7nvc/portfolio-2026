import { certifications } from '../data';
import { Award } from 'lucide-react';
import SpotlightCard from './SpotlightCard';

const Certifications = () => {
  return (
    <div className="section-padding bg-dark-alt" id="certifications">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">CREDENTIALS</span>
          <h2 className="section-title">
            Licenses & <span className="text-neon">Certifications</span>
          </h2>
        </div>

        <div className="cert-grid">
          {certifications.map((cert, index) => (
            <SpotlightCard key={cert.name} delay={index * 0.06} className="cert-card-inner">
              <div className="cert-top">
                <div className="cert-icon-box">
                  <Award size={20} color="var(--neon)" />
                </div>
                <span className="year text-muted">{cert.date}</span>
              </div>
              <h3 className="cert-title">{cert.name}</h3>
              <p className="cert-issuer text-neon">{cert.issuer}</p>
              <p className="project-desc" style={{ marginBottom: 0 }}>{cert.desc}</p>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Certifications;
