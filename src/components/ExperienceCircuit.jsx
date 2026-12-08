import { education, achievements } from '../data';
import SpotlightCard from './SpotlightCard';

const ExperienceCircuit = () => {
  const events = [
    ...achievements.map((a) => ({ type: 'ach', ...a, year: a.date })),
    { type: 'edu', ...education[0], year: education[0].duration },
  ];

  return (
    <div className="section-padding" id="experience">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">MILESTONES & EXPERIENCE</span>
          <h2 className="section-title">
            Career <span className="text-neon">Timeline</span>
          </h2>
        </div>

        <div className="timeline">
          {events.map((item, index) => (
            <div className="timeline-item" key={item.title || item.institution}>
              <div className="timeline-marker" aria-hidden="true" />
              <SpotlightCard delay={index * 0.06} className="timeline-card">
                <div className="card-top">
                  <span className="badge">{item.org || 'Academic'}</span>
                  <span className="year text-neon">{item.year}</span>
                </div>
                <h3 className="research-card-title">
                  {item.institution || item.title}
                </h3>
                <p className="project-desc" style={{ marginBottom: 0 }}>
                  {item.degree ? `${item.degree} — ${item.specialization}` : item.desc}
                </p>
              </SpotlightCard>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ExperienceCircuit;
