import { useState, useEffect } from 'react';
import { Printer } from 'lucide-react';

const navItems = [
  { href: '#home', label: 'Home' },
  { href: '#research', label: 'Research' },
  { href: '#projects', label: 'Projects' },
  { href: '#skills', label: 'Skills' },
  { href: '#experience', label: 'Career' },
  { href: '#certifications', label: 'Certs' },
  { href: '#contact', label: 'Contact' },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`navbar-wrapper ${scrolled ? 'scrolled' : ''}`}>
      <nav className="navbar-pill" aria-label="Primary navigation">
        <a href="#home" className="nav-brand">
          <span className="nav-brand-dot" />
          <span>VANSH</span>
        </a>

        <div className="nav-links">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} className="nav-link">
              {item.label}
            </a>
          ))}
        </div>

        <button
          type="button"
          className="nav-action-btn"
          onClick={() => window.print()}
          title="Print or Export Resume"
        >
          <Printer size={15} />
          <span>Export</span>
        </button>
      </nav>
    </header>
  );
};

export default Navbar;
