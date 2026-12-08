import { profile } from '../data';
import { Mail, Phone, Linkedin, Github, BookOpen, ArrowUpRight } from 'lucide-react';
import SpotlightCard from './SpotlightCard';

const Contact = () => {
  return (
    <div className="section-padding contact-section">
      <div className="container">
        <SpotlightCard className="contact-bento">
          <span className="section-eyebrow">GET IN TOUCH</span>
          <h2 className="contact-heading">
            Let&apos;s build something <span className="text-neon">remarkable</span>.
          </h2>
          <p className="contact-subtext">
            Open to AI/ML research collaborations, Edge/TinyML engineering, and full-stack product roles.
          </p>

          <div className="contact-links">
            <a href={`mailto:${profile.email}`} className="contact-pill">
              <Mail size={18} />
              <span>{profile.email}</span>
              <ArrowUpRight size={16} className="text-muted" />
            </a>
            <a href={`tel:${profile.phone}`} className="contact-pill">
              <Phone size={18} />
              <span>{profile.phone}</span>
            </a>
          </div>

          <div className="social-row">
            <a
              href={profile.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="social-icon"
              aria-label="LinkedIn"
            >
              <Linkedin size={20} />
            </a>
            <a
              href={profile.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="social-icon"
              aria-label="GitHub"
            >
              <Github size={20} />
            </a>
            {profile.socials.springer && (
              <a
                href={profile.socials.springer}
                target="_blank"
                rel="noopener noreferrer"
                className="social-icon"
                aria-label="Springer Nature Publication"
              >
                <BookOpen size={20} />
              </a>
            )}
          </div>
        </SpotlightCard>
      </div>
    </div>
  );
};

export default Contact;
