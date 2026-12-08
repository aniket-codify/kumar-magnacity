import React from 'react';
import {
  Sun,
  Wind,
  ShieldCheck,
  Users,
  CheckCircle2,
  Hospital,
  GraduationCap,
  Building2,
  Trees,
  ShoppingBag,
  Flame
} from 'lucide-react';
import { projectData } from '../data/projectData';

const CAMPUS_ICONS = [Hospital, GraduationCap, Building2, Trees, ShoppingBag, Flame];

export default function About({ onBookClick }) {
  return (
    <section className="cream-1 pad" id="about">
      <div className="wrap">
        <div className="section-head">
          <span className="eyebrow">{projectData.eyebrow}</span>
          <h2>The Gateway to #FullofLife — 140 Acres of Integrated Living</h2>
          <p>
            Because life needs more space today. Kumar MagnaCity is a future-ready 140-acre integrated
            township on Hadapsar Link Road, Manjri Bk—designed so your home, workplace, school, hospital,
            and 50+ recreational escapes are all inside one serene, thriving neighborhood.
          </p>
        </div>

        <div className="about-grid">
          <div className="about-text">
            <p className="lead">
              Thoughtfully crafted <b>2 &amp; 3 BHK residences</b> with lifetime open dual-side views,
              abundant daylight, and low-density privacy of just <b>4 homes per floor</b>.
            </p>
            <p>
              Modern homes are where families work, unwind, host, and grow together. Every apartment at
              Kumar MagnaCity maximizes usable carpet area with cross-ventilated bedrooms, wide balconies
              overlooking landscaped sports greens, and views toward the 1 Lakh sq. ft. Grand Club.
            </p>

            <div className="about-features">
              <div className="feat-item">
                <Sun size={22} />
                <div>
                  <h4>Natural Light &amp; Air</h4>
                  <p>Cross-ventilated plans with wide glass openings and breezy sit-out balconies.</p>
                </div>
              </div>
              <div className="feat-item">
                <Users size={22} />
                <div>
                  <h4>4 Homes Per Floor</h4>
                  <p>Low-density residential wings with 3 lifts for zero crowding and privacy.</p>
                </div>
              </div>
              <div className="feat-item">
                <Wind size={22} />
                <div>
                  <h4>Dual-Side Open Views</h4>
                  <p>Lifetime unobstructed panoramas across central turf, parks, and skyline.</p>
                </div>
              </div>
              <div className="feat-item">
                <ShieldCheck size={22} />
                <div>
                  <h4>MahaRERA Registered</h4>
                  <p>Transparent delivery backed by Kumar Realty's 59+ year Pune legacy.</p>
                </div>
              </div>
            </div>

            <div style={{ marginTop: '34px', display: 'flex', gap: '14px', flexWrap: 'wrap' }}>
              <button className="btn btn-solid-dark" onClick={onBookClick}>
                Schedule Private Tour
              </button>
              <a
                href={projectData.brochureUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-line-light"
              >
                View Official Brochure (PDF)
              </a>
            </div>
          </div>

          <div className="about-img-box">
            <div className="about-main-img">
              <img
                src={`${import.meta.env.BASE_URL}assets/tower-sunset-brochure.jpg`}
                alt="Kumar MagnaCity sunset elevation and on-campus township features"
                loading="lazy"
              />
            </div>
            <div className="about-badge-float">
              <div className="badge-gold">1,500+ Families</div>
              <p>Already part of the thriving Kumar MagnaCity community with active Magna Fest benefits.</p>
              <div style={{ marginTop: '10px', fontSize: '11.5px', color: '#e7c789', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <CheckCircle2 size={14} /> Show Residence Open Daily
              </div>
            </div>
          </div>
        </div>

        <div className="campus-strip">
          <div className="campus-strip-title">Built for the Future · Integrated On-Campus Conveniences</div>
          <div className="campus-grid">
            {projectData.onCampusEcosystem.map((item, idx) => {
              const Icon = CAMPUS_ICONS[idx % CAMPUS_ICONS.length];
              return (
                <div key={idx} className="campus-card">
                  <Icon size={24} />
                  <h4>{item.title}</h4>
                  <p>{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
