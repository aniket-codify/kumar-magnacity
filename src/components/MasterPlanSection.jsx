import React, { useState } from 'react';
import { ZoomIn, Play, Film, CheckCircle2 } from 'lucide-react';
import { projectData } from '../data/projectData';

export default function MasterPlanSection({ onOpenLightbox }) {
  const [activeVideoIdx, setActiveVideoIdx] = useState(0);
  const currentVideo = projectData.videos[activeVideoIdx];

  return (
    <section className="pad cream" id="masterplan">
      <div className="wrap">
        <div className="section-head">
          <span className="eyebrow">Master Planning &amp; Township Films</span>
          <h2>Low-Density Wing Design &amp; Panoramic Master Layout</h2>
          <p>
            Every tower wing at Kumar MagnaCity is engineered around openness—featuring just 4
            residences per floor served by 3 lifts, fire-rated stairwells, dual-side open views,
            and direct access to the sprawling central sports podium.
          </p>
        </div>

        <div className="plan-showcase">
          <div className="plan-info">
            <span style={{ color: 'var(--gold-bright)', fontSize: '12px', letterSpacing: '0.14em', textTransform: 'uppercase' }}>
              Typical Tower Wing &amp; Township Layout
            </span>
            <h3>4 Homes Per Floor · 3 Lifts</h3>
            <p>
              Inspect the A2-Wing typical floor plate combining three smart 2 BHK homes (66.00 sq. m.
              carpet + 4.30 sq. m. balcony) and one expansive 3 BHK corner residence (93.50 sq. m.
              carpet + 4.30 sq. m. balcony) across 30 residential levels.
            </p>

            <div className="plan-legend">
              <div className="legend-item">
                <span className="dot" />
                <span>3 High-Speed Lifts + Fire Lift</span>
              </div>
              <div className="legend-item">
                <span className="dot" />
                <span>Dual Staircases &amp; Wide Lobbies</span>
              </div>
              <div className="legend-item">
                <span className="dot" />
                <span>2 BHK: 66.00 sq. m. + Balcony</span>
              </div>
              <div className="legend-item">
                <span className="dot" />
                <span>3 BHK: 93.50 sq. m. + Balcony</span>
              </div>
              <div className="legend-item">
                <span className="dot" />
                <span>Football Pitch &amp; Tennis Courts</span>
              </div>
              <div className="legend-item">
                <span className="dot" />
                <span>1 Lakh Sq. Ft. Grand Club View</span>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
              <button
                className="btn btn-gold"
                onClick={() =>
                  onOpenLightbox(
                    `${import.meta.env.BASE_URL}assets/plan-typical-floor.jpg`,
                    'Kumar MagnaCity — Typical Tower Floor Plan (2 BHK & 3 BHK)'
                  )
                }
              >
                <ZoomIn size={16} /> View Typical Floor Plan
              </button>
              <button
                className="btn btn-line-dark"
                onClick={() =>
                  onOpenLightbox(
                    `${import.meta.env.BASE_URL}assets/master-aerial.jpg`,
                    'Kumar MagnaCity — Aerial Master View & Sports Arena'
                  )
                }
              >
                Aerial Master View
              </button>
            </div>
          </div>

          <div
            className="plan-img-wrap"
            onClick={() =>
              onOpenLightbox(
                `${import.meta.env.BASE_URL}assets/plan-typical-floor.jpg`,
                'Kumar MagnaCity — Typical Tower Floor Plan (2 BHK & 3 BHK)'
              )
            }
            title="Click to inspect high-resolution typical floor plan"
          >
            <img
              src={`${import.meta.env.BASE_URL}assets/plan-typical-floor.jpg`}
              alt="Kumar MagnaCity typical floor plan showing 4 apartments per floor and 3 lifts"
              loading="lazy"
            />
            <div className="plan-img-hover">
              <ZoomIn size={20} />
              <span>Inspect Floor Plan Dimensions</span>
            </div>
          </div>
        </div>

        {/* Township Walkthrough Video Showcase */}
        <div className="video-card-container">
          <div className="video-player-box">
            <video
              key={currentVideo.id}
              controls
              playsInline
              preload="metadata"
              poster={currentVideo.poster}
            >
              <source src={currentVideo.src} type="video/mp4" />
              Your browser does not support HTML5 video playback.
            </video>
          </div>

          <div className="video-details">
            <div className="video-toggle-group">
              {projectData.videos.map((vid, idx) => (
                <button
                  key={vid.id}
                  className={`btn ${activeVideoIdx === idx ? 'btn-gold' : 'btn-line-dark'}`}
                  style={{ padding: '8px 14px', fontSize: '11.5px' }}
                  onClick={() => setActiveVideoIdx(idx)}
                >
                  {idx === 0 ? <Film size={14} /> : <Play size={14} />} {vid.label}
                </button>
              ))}
            </div>

            <h3>{currentVideo.title}</h3>
            <p>{currentVideo.desc}</p>

            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#e7c789', fontSize: '13px' }}>
              <CheckCircle2 size={16} /> Show Residence &amp; Experience Lounge Open Daily
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
