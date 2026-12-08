import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { projectData } from '../data/projectData';
import { scrollToSectionId } from '../App';

const NAV_ITEMS = [
  { id: 'about', label: 'Township' },
  { id: 'configurations', label: 'Residences' },
  { id: 'amenities', label: 'Grand Club' },
  { id: 'masterplan', label: 'Master Plan' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'location', label: 'Location' },
  { id: 'appointment', label: 'Schedule Visit' }
];

export default function Navbar({ onBookClick }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('top');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
      const scrollPos = window.scrollY + 140;

      for (let i = NAV_ITEMS.length - 1; i >= 0; i--) {
        const el = document.getElementById(NAV_ITEMS[i].id);
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(NAV_ITEMS[i].id);
          return;
        }
      }
      if (window.scrollY < 300) {
        setActiveSection('top');
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e, id) => {
    e.preventDefault();
    setMobileOpen(false);
    scrollToSectionId(id);
  };

  return (
    <>
      <header id="siteHeader" className={scrolled ? 'scrolled' : ''}>
        <div className="wrap nav-inner">
          <a href="#top" className="brand-wrap" onClick={(e) => handleNavClick(e, 'top')}>
            <span className="brand-logo-text">{projectData.name}</span>
            <span className="brand-tag">140-Acre Township<br />Hadapsar Link Rd</span>
          </a>

          <nav className="links" aria-label="Main Navigation">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={activeSection === item.id ? 'active' : ''}
                onClick={(e) => handleNavClick(e, item.id)}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="nav-cta">
            <button
              className="btn btn-gold"
              onClick={onBookClick}
              id="navSiteVisitBtn"
            >
              Book Appointment
            </button>
            <button
              className="nav-toggle"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            >
              {mobileOpen ? <X size={24} color="#e7c789" /> : <Menu size={24} color="#e7c789" />}
            </button>
          </div>
        </div>
      </header>

      <div className={`mobile-panel ${mobileOpen ? 'open' : ''}`} id="mobilePanel">
        <button
          className="mobile-close"
          onClick={() => setMobileOpen(false)}
          aria-label="Close navigation"
        >
          &times;
        </button>
        {NAV_ITEMS.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            className="mobile-link"
            onClick={(e) => handleNavClick(e, item.id)}
          >
            {item.label}
          </a>
        ))}
        <button
          className="btn btn-gold"
          style={{ marginTop: '16px', width: '100%' }}
          onClick={(e) => handleNavClick(e, 'appointment')}
        >
          Schedule Site Visit
        </button>
      </div>
    </>
  );
}
