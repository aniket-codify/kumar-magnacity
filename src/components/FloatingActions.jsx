import React from 'react';
import { Calendar, ArrowUp } from 'lucide-react';

export default function FloatingActions({ onBookClick }) {
  return (
    <div className="fab-container" aria-label="Quick Actions">
      <button
        type="button"
        onClick={onBookClick}
        className="fab-btn"
        aria-label="Schedule an Appointment"
        title="Schedule an Appointment"
      >
        <Calendar size={22} />
      </button>
      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="fab-btn"
        style={{ background: 'var(--ink)', color: 'var(--gold-bright)', border: '1px solid var(--gold-border)' }}
        aria-label="Back to Top"
        title="Back to Top"
      >
        <ArrowUp size={20} />
      </button>
    </div>
  );
}
