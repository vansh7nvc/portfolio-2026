import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Download, Sparkles, BookOpen, Github } from 'lucide-react';
import { profile } from '../data';

const fadeBlur = (delay = 0) => ({
  initial: { opacity: 0, y: 18, filter: 'blur(8px)' },
  animate: { opacity: 1, y: 0, filter: 'blur(0px)' },
  transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] },
});

const proofMetrics = [
  { value: 'Springer', label: 'Published Paper (2026)' },
  { value: '2 IPs', label: 'Patent & Registered Design' },
  { value: '10+ PRs', label: 'LLM4S Open Source' },
  { value: '8.67', label: 'CGPA · B.Tech IIoT' },
];

const Hero = () => {
  const [imgError, setImgError] = useState(false);

  return (
    <section className="hero-section">
      {/* 21st.dev subtle radial aurora + dot grid */}
      <div className="hero-bg-grid" aria-hidden="true" />
      <div className="hero-aurora" aria-hidden="true" />

      <div className="container hero-container">
        <div className="hero-grid">
          {/* Left Column: Editorial Intro */}
          <div className="hero-text">
            <motion.div {...fadeBlur(0.05)} className="status-pill">
              <span className="pulsing-dot" />
              <span>Springer Nature Published · Open to Research & AI Roles</span>
            </motion.div>

            <motion.h1 {...fadeBlur(0.14)} className="hero-title">
              Vansh <span className="hero-title-accent">Sharma</span>
            </motion.h1>

            <motion.p {...fadeBlur(0.22)} className="hero-role">
              {profile.title}
            </motion.p>

            <motion.p {...fadeBlur(0.3)} className="hero-bio">
              Engineering resilient, energy-adaptive AI at the intersection of{' '}
              <strong>Edge Reinforcement Learning</strong>,{' '}
              <strong>Autonomous Multi-Agent Systems</strong>, and{' '}
              <strong>Full-Stack Architecture</strong>.
            </motion.p>

            <motion.div {...fadeBlur(0.38)} className="hero-actions">
              <a href="#projects" className="btn-modern btn-modern-primary">
                <span>Explore Projects</span>
                <ArrowRight size={17} />
              </a>
              <a href="#research" className="btn-modern btn-modern-secondary">
                <BookOpen size={17} />
                <span>Research & IP</span>
              </a>
              <a href="/resume.pdf" download className="btn-modern btn-modern-ghost">
                <Download size={17} />
                <span>Resume</span>
              </a>
            </motion.div>

            <motion.div {...fadeBlur(0.46)} className="hero-quick-links">
              <a
                href={profile.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="quick-link"
              >
                <Github size={15} />
                <span>github.com/vansh7nvc</span>
              </a>
              <span className="quick-dot">•</span>
              <span className="quick-location">{profile.location}</span>
            </motion.div>
          </div>

          {/* Right Column: Framed Profile Card */}
          <motion.div
            className="hero-visual"
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="profile-frame">
              <div className="profile-frame-glow" aria-hidden="true" />
              {!imgError ? (
                <img
                  src="/profile_new.jpg"
                  alt="Vansh Sharma"
                  className="profile-photo"
                  onError={() => setImgError(true)}
                />
              ) : (
                <div className="profile-fallback">VS</div>
              )}

              <div className="profile-badge-top">
                <Sparkles size={13} color="var(--neon)" />
                <span>VIPS-TC · 2024–2028</span>
              </div>

              <div className="profile-badge-bottom">
                <div>
                  <span className="profile-meta-label">FOCUS</span>
                  <span className="profile-meta-val">Edge RL · TinyML · Agents</span>
                </div>
                <span className="status-dot-live" />
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Bento Proof Strip */}
        <motion.div
          className="hero-metrics"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          {proofMetrics.map((m) => (
            <div key={m.label} className="metric-pill">
              <span className="metric-value">{m.value}</span>
              <span className="metric-label">{m.label}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
