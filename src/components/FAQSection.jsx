import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { projectData } from '../data/projectData';

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="cream pad" id="faq">
      <div className="wrap">
        <div className="section-head">
          <span className="eyebrow">Buyer Information</span>
          <h2>Frequently Asked Questions</h2>
          <p>
            Quick answers on configurations, carpet area, MahaRERA registrations, Magna Fest offers, and
            booking a guided visit.
          </p>
        </div>

        <div className="faq-list">
          {projectData.faqs.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={idx} className={`faq-item ${isOpen ? 'open' : ''}`}>
                <button
                  type="button"
                  className="faq-trigger"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                >
                  <span>{item.q}</span>
                  <ChevronDown
                    size={20}
                    style={{
                      color: 'var(--gold-dim)',
                      flexShrink: 0,
                      transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                      transition: 'transform 0.25s ease'
                    }}
                  />
                </button>
                {isOpen && <div className="faq-answer">{item.a}</div>}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
