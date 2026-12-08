import React from 'react';
import { Sparkles, Calendar } from 'lucide-react';
import { projectData } from '../data/projectData';

export default function Amenities({ onBookClick }) {
  return (
    <section className="cream-1 pad" id="amenities">
      <div className="wrap">
        <div className="section-head">
          <span className="eyebrow">1 Lakh Sq. Ft. Grand Club &amp; 50+ Amenities</span>
          <h2>Curated for Everyday Joy &amp; Rejuvenation</h2>
          <p>
            From an iconic 1 Lakh sq. ft. Grand Club crafted by Singapore's finest architects to
            championship outdoor sports arenas and tranquil senior gardens, every age finds its sanctuary.
          </p>
        </div>

        <div className="amenity-grid">
          {projectData.realms.map((realm, index) => (
            <div key={index} className="amenity-card">
              <div className="amenity-img-box">
                <img src={realm.image} alt={realm.title} loading="lazy" />
                <span className="amenity-realm-chip">{realm.level}</span>
              </div>
              <div className="amenity-body">
                <h3>{realm.title}</h3>
                <p className="desc">{realm.desc}</p>
                <ul className="amenity-list">
                  {realm.amenities.map((item, idx) => (
                    <li key={idx}>
                      <Sparkles size={15} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        <div className="amenity-highlight-strip">
          <div>
            <div style={{ color: 'var(--gold-bright)', fontSize: '24px', fontFamily: 'Cormorant Garamond, serif', fontWeight: '600', marginBottom: '4px' }}>
              1 Lakh Sq. Ft. Grand Club
            </div>
            <p style={{ fontSize: '13.5px', color: 'var(--text-light-muted)' }}>
              Designed by Singapore's finest architects with curated indoor lounges, pool &amp; banquet spaces.
            </p>
          </div>
          <div>
            <div style={{ color: 'var(--gold-bright)', fontSize: '24px', fontFamily: 'Cormorant Garamond, serif', fontWeight: '600', marginBottom: '4px' }}>
              50+ Lifestyle Amenities
            </div>
            <p style={{ fontSize: '13.5px', color: 'var(--text-light-muted)' }}>
              Football pitch, badminton &amp; basketball courts, amphitheatre, skating rink &amp; senior corner.
            </p>
          </div>
          <div>
            <div style={{ color: 'var(--gold-bright)', fontSize: '24px', fontFamily: 'Cormorant Garamond, serif', fontWeight: '600', marginBottom: '4px' }}>
              The Magna Fest Rewards
            </div>
            <p style={{ fontSize: '13.5px', color: 'var(--text-light-muted)' }}>
              Book during the celebration for special payment plans and assured festive benefits up to ₹10L*.
            </p>
          </div>
          <div>
            <button className="btn btn-gold" onClick={onBookClick} style={{ width: '100%' }}>
              <Calendar size={15} /> Book Club &amp; Site Tour
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
