import React, { useState } from 'react';
import { ZoomIn, ArrowRight } from 'lucide-react';
import { projectData } from '../data/projectData';

export default function Configurations({ onOpenLightbox, onBookClick }) {
  const [filter, setFilter] = useState('all');

  const filteredConfigs =
    filter === 'all'
      ? projectData.configurations
      : projectData.configurations.filter((c) => c.type.includes(filter));

  return (
    <section className="cream pad" id="configurations">
      <div className="wrap">
        <div className="section-head">
          <span className="eyebrow">Residences &amp; Floor Plans</span>
          <h2>Spacious 2 &amp; 3 BHK Homes — Thoughtfully Detailed</h2>
          <p>
            Designed for elevated everyday living with generous room proportions, zero wasted corridors,
            and panoramic views of the Grand Club and central greens. Click any floor plan to inspect
            exact room dimensions.
          </p>
        </div>

        <div className="config-tabs" role="tablist" aria-label="Filter Apartment Configurations">
          <button
            className={`config-tab-btn ${filter === 'all' ? 'active' : ''}`}
            onClick={() => setFilter('all')}
          >
            All Plans
          </button>
          <button
            className={`config-tab-btn ${filter === '2' ? 'active' : ''}`}
            onClick={() => setFilter('2')}
          >
            2 BHK (₹65.99L*)
          </button>
          <button
            className={`config-tab-btn ${filter === '3' ? 'active' : ''}`}
            onClick={() => setFilter('3')}
          >
            3 BHK (₹95.99L*)
          </button>
        </div>

        <div className="config-grid">
          {filteredConfigs.map((config) => (
            <div key={config.id} className="config-card">
              <div className="config-card-header">
                <span className="config-tag">{config.tag}</span>
                <span style={{ fontSize: '12px', color: '#93713a', fontWeight: '500' }}>
                  4 Homes / Floor
                </span>
              </div>
              <h3>{config.type}</h3>
              <div className="config-wings">{config.series}</div>

              <div
                className="config-thumb-wrap"
                onClick={() => onOpenLightbox(config.planImg, `${config.type} — ${config.series}`)}
                title="Click to enlarge floor plan"
              >
                <img src={config.planImg} alt={`${config.type} floor plan Kumar MagnaCity`} loading="lazy" />
                <div className="config-thumb-hover">
                  <ZoomIn size={24} color="#e7c789" />
                  <span>Enlarge Floor Plan</span>
                </div>
              </div>

              <ul className="config-specs">
                <li>
                  <span>Area</span>
                  <span>{config.carpet}</span>
                </li>
                <li>
                  <span>Layout</span>
                  <span>{config.bedrooms}</span>
                </li>
                <li>
                  <span>Bathrooms</span>
                  <span>{config.toilets}</span>
                </li>
                <li>
                  <span>Balcony</span>
                  <span>{config.balcony}</span>
                </li>
                <li>
                  <span>Vistas</span>
                  <span>{config.view}</span>
                </li>
              </ul>

              <p style={{ fontSize: '13.5px', color: 'var(--text-muted)', lineHeight: '1.6', marginBottom: '18px' }}>
                {config.description}
              </p>

              <div className="config-price-row">
                <div className="config-price">{config.price}</div>
                <div style={{ fontSize: '11px', color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '14px' }}>
                  {config.priceNote}
                </div>
                <button
                  className="btn btn-gold"
                  style={{ width: '100%' }}
                  onClick={() => onBookClick(config.type)}
                >
                  Schedule Visit For {config.type.includes('2') ? '2 BHK' : '3 BHK'} <ArrowRight size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
