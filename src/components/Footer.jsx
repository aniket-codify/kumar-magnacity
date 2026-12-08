import React from 'react';
import { Calendar, FileText } from 'lucide-react';
import { projectData } from '../data/projectData';

export default function Footer({ onScrollTo }) {
  return (
    <footer>
      <div className="wrap">
        <div className="footer-top">
          <div className="footer-brand">
            <h3>{projectData.name}</h3>
            <p style={{ marginBottom: '14px' }}>
              A 140-Acre Integrated Township by {projectData.brandName} at Hadapsar Link Road, Manjri Bk,
              Pune. Spacious 2 &amp; 3 BHK homes surrounded by 50+ amenities and a 1 Lakh sq. ft. Grand Club.
            </p>
            <div className="footer-rera-box">
              {projectData.reraNumbers.map((r) => (
                <div key={r.code}>
                  MahaRERA ({r.label}): <b>{r.code}</b>
                </div>
              ))}
              <div style={{ fontSize: '11px', marginTop: '4px', color: '#e7c789' }}>
                Verify at:{' '}
                <a
                  href="https://maharera.maharashtra.gov.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ textDecoration: 'underline', display: 'inline' }}
                >
                  maharera.maharashtra.gov.in
                </a>
              </div>
            </div>
          </div>

          <div className="footer-col">
            <h4>Explore Township</h4>
            <a href="#about" onClick={(e) => onScrollTo(e, 'about')}>140-Acre Vision &amp; Campus</a>
            <a href="#configurations" onClick={(e) => onScrollTo(e, 'configurations')}>2 &amp; 3 BHK Floor Plans</a>
            <a href="#amenities" onClick={(e) => onScrollTo(e, 'amenities')}>1 Lakh Sq. Ft. Grand Club</a>
            <a href="#masterplan" onClick={(e) => onScrollTo(e, 'masterplan')}>Typical Floor Plan &amp; Videos</a>
            <a href="#gallery" onClick={(e) => onScrollTo(e, 'gallery')}>Show Residence Gallery</a>
            <a href="#location" onClick={(e) => onScrollTo(e, 'location')}>Eastern Growth Corridor</a>
          </div>

          <div className="footer-col">
            <h4>Experience Lounge</h4>
            <p>{projectData.address}</p>
            <p style={{ color: 'var(--gold-bright)' }}>1,500+ Happy Families &amp; Counting</p>
            <p style={{ color: '#9ce0a6', fontSize: '12.5px' }}>● Show Residence Ready Daily</p>
          </div>

          <div className="footer-col">
            <h4>Resources &amp; Visits</h4>
            <a href={projectData.brochureUrl} target="_blank" rel="noopener noreferrer">
              <FileText size={14} style={{ display: 'inline', marginRight: '6px' }} />
              Official 3 BHK Brochure (PDF)
            </a>
            <a
              href="#appointment"
              onClick={(e) => onScrollTo(e, 'appointment')}
              style={{ color: 'var(--gold-bright)' }}
            >
              <Calendar size={14} style={{ display: 'inline', marginRight: '6px' }} />
              Schedule Priority Appointment &rarr;
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <div>&copy; {new Date().getFullYear()} Kumar MagnaCity · {projectData.brandName}. All rights reserved.</div>
          <div>140-Acre Integrated Township · Hadapsar Link Road, Manjri Bk, Pune</div>
        </div>

        <div className="footer-disclaimer">
          Disclaimer: All images, floor plans, specifications, dimensions, and artistic impressions shown on
          this website are indicative and for informational purposes only and do not constitute an offer or
          contract. MahaRERA Reg. Nos.: PR1262022601769, P52100054476 (Tower A2), and P52100052096 (Tower
          A3), available at maharera.maharashtra.gov.in. Prices starting at ₹65.99 Lacs* (2 BHK) and ₹95.99
          Lacs* (3 BHK) exclude statutory taxes, stamp duty, registration, and other charges. *T&amp;C Apply.
        </div>
      </div>
    </footer>
  );
}
