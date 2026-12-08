import React, { useState } from 'react';
import { Eye } from 'lucide-react';
import { projectData } from '../data/projectData';

export default function Gallery({ onOpenLightbox }) {
  const [activeCategory, setActiveCategory] = useState('All');
  const categories = ['All', 'Township & Towers', 'Show Residence', 'Views & Amenities'];

  const filteredItems =
    activeCategory === 'All'
      ? projectData.gallery
      : projectData.gallery.filter((item) => item.category === activeCategory);

  return (
    <section className="cream-1 pad" id="gallery">
      <div className="wrap">
        <div className="section-head">
          <span className="eyebrow">Visual Gallery</span>
          <h2>Inside Kumar MagnaCity &amp; Ready Show Residence</h2>
          <p>
            Preview architectural elevations, sports arenas, landscaped evening boulevards, and real
            interior photographs from our ready show apartment.
          </p>
        </div>

        <div className="gallery-filters" role="tablist" aria-label="Filter gallery photos">
          {categories.map((cat) => (
            <button
              key={cat}
              className={`gallery-filter-btn ${activeCategory === cat ? 'active' : ''}`}
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="gallery-grid">
          {filteredItems.map((item, index) => (
            <div
              key={`${item.title}-${index}`}
              className="gallery-item"
              onClick={() => onOpenLightbox(item.image, `${item.title} — ${item.caption}`)}
            >
              <img src={item.image} alt={`${item.title} at Kumar MagnaCity Pune`} loading="lazy" />
              <div className="gallery-item-overlay">
                <span>{item.category}</span>
                <h4>{item.title}</h4>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '11.5px', color: '#e7c789', marginTop: '4px' }}>
                  <Eye size={13} /> Click to expand
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
