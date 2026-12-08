import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Calendar } from 'lucide-react';
import { projectData } from '../data/projectData';

export default function Hero({ onBookClick, onExploreClick }) {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % projectData.heroSlides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % projectData.heroSlides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + projectData.heroSlides.length) % projectData.heroSlides.length);
  };

  const activeSlide = projectData.heroSlides[currentSlide];

  return (
    <section className="hero" id="top" aria-label="Kumar MagnaCity Showcase">
      <div className="hero-stage">
        <div className="hero-slider-bg">
          {projectData.heroSlides.map((slide, index) => (
            <div
              key={index}
              className={`hero-slide ${index === currentSlide ? 'active' : ''}`}
              aria-hidden={index !== currentSlide}
            >
              <img src={slide.image} alt={slide.alt} />
            </div>
          ))}
        </div>

        <div className="hero-overlay" />
        <div className="hero-bottom-fade" />

        <div className="hero-mobile-caption" aria-hidden="true">
          <span>{activeSlide.title}</span>
        </div>

        <button className="hero-arrow prev" onClick={prevSlide} aria-label="Previous slide">
          <ChevronLeft size={22} />
        </button>
        <button className="hero-arrow next" onClick={nextSlide} aria-label="Next slide">
          <ChevronRight size={22} />
        </button>

        <div className="hero-dots">
          {projectData.heroSlides.map((_, idx) => (
            <button
              key={idx}
              className={`hero-dot ${idx === currentSlide ? 'active' : ''}`}
              onClick={() => setCurrentSlide(idx)}
              aria-label={`View slide ${idx + 1}`}
            />
          ))}
        </div>
      </div>

      <div className="wrap hero-content-wrap">
        <div className="hero-card">
          <div className="hero-card-badge">
            THE MAGNA FEST · NEW TOWER LAUNCH
          </div>

          <div className="hero-card-top">
            <h1>Kumar MagnaCity</h1>
            <p className="by">140-Acres Integrated Township by {projectData.brandName}</p>
            <p className="at">Hadapsar Link Road · Manjri Bk, Pune</p>
          </div>

          <div className="hero-highlights">
            <div>
              <span className="dot">&#9670;</span> Just 4 Homes Per Floor · 3 Lifts · Dual Open Views
            </div>
            <div>
              <span className="dot">&#9670;</span> 1 Lakh Sq. Ft. Grand Club &amp; 50+ Lifestyle Amenities
            </div>
            <div>
              <span className="dot">&#9670;</span> 1,500+ Happy Families · Eastern Growth Corridor
            </div>
          </div>

          <div className="hero-card-bottom">
            <p className="configs">
              Spacious <b>2 BHK</b> (₹65.99L*) &amp; <b>3 BHK</b> (₹95.99L*)
            </p>
            <p className="note">Show Residence Ready · Magna Fest Rewards Up To ₹10L*</p>
            <div className="hero-cta-row">
              <button
                className="hero-card-cta"
                onClick={onBookClick}
                id="heroScheduleBtn"
              >
                <Calendar size={15} /> Schedule Appointment
              </button>
              <button
                className="btn btn-line-light"
                style={{ padding: '12px 14px', fontSize: '12px' }}
                onClick={onExploreClick}
              >
                Plans
              </button>
            </div>
          </div>
        </div>

        <div className="hero-slide-caption">
          <span>Kumar Realty · 59+ Years of Excellence</span>
          <h2>{activeSlide.title}</h2>
          <p>{activeSlide.subtitle}</p>
        </div>
      </div>
    </section>
  );
}
