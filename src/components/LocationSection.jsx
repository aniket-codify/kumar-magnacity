import React from 'react';
import { GraduationCap, HeartPulse, Briefcase, ShoppingBag, Compass, MapPin, ZoomIn } from 'lucide-react';
import { projectData } from '../data/projectData';

export default function LocationSection({ onOpenLightbox }) {
  return (
    <section className="cream pad" id="location">
      <div className="wrap">
        <div className="section-head">
          <span className="eyebrow">Eastern Growth Corridor</span>
          <h2>At the Centre of What's Next — Hadapsar Link Road, Manjri Bk</h2>
          <p>
            Positioned at the heart of East Pune's fastest-appreciating growth corridor, Kumar MagnaCity
            places Metro stations, Ring Road expressways, IT powerhouses, top schools, and hospitals
            within effortless reach.
          </p>
        </div>

        <div className="connect-grid">
          <div>
            <div
              className="connect-img-box"
              onClick={() =>
                onOpenLightbox(
                  `${import.meta.env.BASE_URL}assets/connectivity-map.jpg`,
                  'Kumar MagnaCity — Eastern Growth Corridor & Ring Road Connectivity Map'
                )
              }
              title="Click to enlarge connectivity map"
            >
              <img
                src={`${import.meta.env.BASE_URL}assets/connectivity-map.jpg`}
                alt="Kumar MagnaCity Pune Eastern Growth Corridor Ring Road and Metro connectivity map"
                loading="lazy"
              />
              <div className="plan-img-hover">
                <ZoomIn size={18} />
                <span>Enlarge Connectivity Map</span>
              </div>
            </div>

            <div
              style={{
                background: 'var(--white)',
                padding: '22px',
                borderRadius: 'var(--radius-md)',
                border: '1px solid rgba(193, 152, 92, 0.25)',
                marginTop: '18px'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--gold-dim)', fontWeight: '600', marginBottom: '8px' }}>
                <MapPin size={18} />
                <span>Site &amp; Experience Lounge Address</span>
              </div>
              <p style={{ fontSize: '14.5px', color: 'var(--text-dark)', marginBottom: '8px', fontWeight: '500' }}>
                {projectData.address}
              </p>
              <p style={{ fontSize: '13px', color: 'var(--text-muted)' }}>
                Direct access from Pune–Solapur Highway (NH 65), Hadapsar–Kharadi Link Road, Inner &amp;
                Outer Ring Road, and proposed Hadapsar–Loni Kalbhor Metro Corridor.
              </p>
            </div>
          </div>

          <div className="landmark-cats">
            <div className="landmark-cat-card">
              <h4>
                <Briefcase size={18} />
                <span>IT &amp; Business Hubs</span>
              </h4>
              <ul>
                {projectData.connectivity.business.map((item, i) => (
                  <li key={i}>
                    <span>{item.name}</span>
                    <span className="dist">{item.time}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="landmark-cat-card">
              <h4>
                <GraduationCap size={18} />
                <span>Education</span>
              </h4>
              <ul>
                {projectData.connectivity.education.map((item, i) => (
                  <li key={i}>
                    <span>{item.name}</span>
                    <span className="dist">{item.time}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="landmark-cat-card">
              <h4>
                <HeartPulse size={18} />
                <span>Healthcare</span>
              </h4>
              <ul>
                {projectData.connectivity.healthcare.map((item, i) => (
                  <li key={i}>
                    <span>{item.name}</span>
                    <span className="dist">{item.time}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="landmark-cat-card">
              <h4>
                <ShoppingBag size={18} />
                <span>Malls &amp; Lifestyle</span>
              </h4>
              <ul>
                {projectData.connectivity.leisure.map((item, i) => (
                  <li key={i}>
                    <span>{item.name}</span>
                    <span className="dist">{item.time}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="landmark-cat-card landmark-cat-full">
              <h4>
                <Compass size={18} />
                <span>Metro, Ring Road, Bullet Train &amp; Airports</span>
              </h4>
              <ul className="transit-list">
                {projectData.connectivity.transit.map((item, i) => (
                  <li key={i}>
                    <span>{item.name}</span>
                    <span className="dist">{item.time}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
