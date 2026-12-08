import React from 'react';
import { projectData } from '../data/projectData';

export default function DeveloperSection() {
  return (
    <section className="dark-section pad" id="developer">
      <div className="wrap">
        <div className="section-head">
          <span className="eyebrow">A Legacy That Continues to Shape Pune's Skyline</span>
          <h2>Backed by Kumar Realty &amp; MahaRERA Transparency</h2>
          <p>
            For nearly six decades, Kumar Realty has been synonymous with architectural trust, timely
            execution, and landmark townships across Pune.
          </p>
        </div>

        <div className="brand-collab-grid">
          <div className="collab-card">
            <span className="tag">Trusted Pune Legacy</span>
            <h3>Kumar Realty — 59+ Years</h3>
            <p>
              With over 140 projects delivered and more than 36 million sq. ft. constructed, Kumar Realty
              brings institutional engineering rigor, quality materials, and long-term community value to
              the 140-acre Kumar MagnaCity township.
            </p>
            <div className="collab-stats-row">
              <div className="collab-stat">
                <div className="val">140+</div>
                <div className="lbl">Projects Delivered</div>
              </div>
              <div className="collab-stat">
                <div className="val">42,000+</div>
                <div className="lbl">Happy Families</div>
              </div>
              <div className="collab-stat">
                <div className="val">36M+</div>
                <div className="lbl">Sq. Ft. Constructed</div>
              </div>
              <div className="collab-stat">
                <div className="val">3M+</div>
                <div className="lbl">Sq. Ft. Underway</div>
              </div>
            </div>
          </div>

          <div className="collab-card">
            <span className="tag">Statutory Compliance &amp; Registration</span>
            <h3>MahaRERA Verified Phases</h3>
            <p>
              All ongoing residential towers at Kumar MagnaCity are registered with the Maharashtra Real
              Estate Regulatory Authority (MahaRERA). Buyers can independently verify tower timelines and
              approvals on the official portal.
            </p>
            <div className="collab-stats-row">
              {projectData.reraNumbers.map((rera) => (
                <div key={rera.code} className="collab-stat">
                  <div className="val" style={{ fontSize: '20px' }}>{rera.code}</div>
                  <div className="lbl">{rera.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
