import React, { useState, useEffect } from 'react';
import { CheckCircle2, Calendar, Clock, FileText, MapPin, ShieldCheck } from 'lucide-react';
import { projectData } from '../data/projectData';
import { submitEnquiry } from '../firebase';

const TIME_SLOTS = [
  '10:00 AM – 12:00 PM',
  '12:00 PM – 03:00 PM',
  '03:00 PM – 05:30 PM',
  '05:30 PM – 07:30 PM'
];

const VISIT_MODES = [
  { id: 'In-Person Site Visit', label: 'In-Person Show Flat Tour' },
  { id: 'Video Tour', label: 'Live Guided Video Tour' },
  { id: 'Callback', label: 'Callback & Cost Sheet' }
];

function getTodayDateString() {
  const now = new Date();
  const offset = now.getTimezoneOffset();
  const local = new Date(now.getTime() - offset * 60000);
  return local.toISOString().split('T')[0];
}

export default function ContactSection({ selectedConfigFromPlan = '3 BHK' }) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [config, setConfig] = useState(selectedConfigFromPlan);
  const [visitMode, setVisitMode] = useState(VISIT_MODES[0].id);
  const [date, setDate] = useState(getTodayDateString());
  const [timeSlot, setTimeSlot] = useState(TIME_SLOTS[0]);
  const [notes, setNotes] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [confirmedBooking, setConfirmedBooking] = useState(null);

  useEffect(() => {
    setConfig(selectedConfigFromPlan);
  }, [selectedConfigFromPlan]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage('');

    const cleanName = name.trim();
    const cleanPhone = phone.replace(/\s+/g, '');

    if (cleanName.length < 2) {
      setErrorMessage('Please enter your full name.');
      return;
    }
    if (!/^[+]?[0-9]{10,14}$/.test(cleanPhone)) {
      setErrorMessage('Please enter a valid 10-digit mobile number.');
      return;
    }
    if (!date) {
      setErrorMessage('Please select your preferred appointment date.');
      return;
    }

    setLoading(true);

    const leadData = {
      name: cleanName,
      phone: phone.trim(),
      email: email.trim() || null,
      configuration: config,
      visitMode,
      preferredDate: date,
      preferredTimeSlot: timeSlot,
      notes: notes.trim() || null,
      submittedFrom: window.location.href
    };

    const result = await submitEnquiry(leadData);
    setLoading(false);

    if (!result || !result.success) {
      setErrorMessage('We could not save your appointment right now. Please try again in a moment.');
      return;
    }

    const bookingRef = `KMC-${result.id.slice(0, 6).toUpperCase()}`;
    const record = {
      ref: bookingRef,
      firestoreId: result.id,
      name: cleanName,
      phone: phone.trim(),
      email: email.trim() || 'Not provided',
      configuration: config,
      visitMode,
      date,
      timeSlot,
      notes: notes.trim(),
      createdAt: new Date().toISOString()
    };

    try {
      const existing = JSON.parse(localStorage.getItem('kumar_magnacity_appointments') || '[]');
      localStorage.setItem('kumar_magnacity_appointments', JSON.stringify([record, ...existing].slice(0, 10)));
    } catch {
      // Ignore storage quota errors in restricted browsing modes
    }

    setConfirmedBooking(record);
  };

  const resetForm = () => {
    setConfirmedBooking(null);
    setName('');
    setPhone('');
    setEmail('');
    setNotes('');
    setErrorMessage('');
  };

  return (
    <section className="cream-1 pad" id="appointment">
      <div className="wrap">
        <div className="enquiry-container">
          <div className="enquiry-img-col">
            <img
              src={`${import.meta.env.BASE_URL}assets/grand-lobby.jpg`}
              alt="Kumar MagnaCity Experience Lounge and Lobby Entrance"
              loading="lazy"
            />
            <div className="enquiry-img-overlay">
              <span className="eyebrow" style={{ color: '#e7c789' }}>Priority VIP Appointment</span>
              <h3>Tour the Ready Show Residence</h3>
              <p>
                Walk through the 2 &amp; 3 BHK show homes, inspect the 1 Lakh sq. ft. Grand Club
                models, and unlock exclusive Magna Fest payment plans with our Relationship Manager.
              </p>
              <div style={{ marginTop: '18px', display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '13px', color: '#e7c789' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Clock size={15} /> Open Daily: 10:00 AM – 7:30 PM
                </span>
                <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <MapPin size={15} /> Hadapsar Link Road, Manjri Bk, Pune
                </span>
                <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <ShieldCheck size={15} /> RERA Verified · Direct Developer Desk
                </span>
              </div>
            </div>
          </div>

          <div className="enquiry-form-col">
            <span className="eyebrow" style={{ color: 'var(--gold-bright)' }}>Book Your Slot</span>
            <h2>Schedule an Appointment</h2>
            <p className="sub">
              Reserve a private site visit, live video walkthrough, or cost-sheet consultation at Kumar
              MagnaCity.
            </p>

            {confirmedBooking ? (
              <div className="form-success-banner" id="appointmentSuccess">
                <CheckCircle2 size={44} style={{ margin: '0 auto 12px' }} />
                <h3>Appointment Scheduled!</h3>
                <p>
                  Thank you, <b>{confirmedBooking.name}</b>. Your request for{' '}
                  <b>{confirmedBooking.configuration}</b> is confirmed under reference{' '}
                  <b>{confirmedBooking.ref}</b>. Our Relationship Manager will reach out on{' '}
                  <b>{confirmedBooking.phone}</b> shortly.
                </p>

                <div className="booking-summary-card">
                  <div>
                    <span className="lbl">Reference ID</span>
                    {confirmedBooking.ref}
                  </div>
                  <div>
                    <span className="lbl">Appointment Type</span>
                    {confirmedBooking.visitMode}
                  </div>
                  <div>
                    <span className="lbl">Date</span>
                    {confirmedBooking.date}
                  </div>
                  <div>
                    <span className="lbl">Time Slot</span>
                    {confirmedBooking.timeSlot}
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap', marginTop: '18px' }}>
                  <a
                    href={projectData.brochureUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-gold"
                  >
                    <FileText size={15} /> Download Brochure PDF
                  </a>
                  <button type="button" className="btn btn-line-dark" onClick={resetForm}>
                    Schedule Another Visit
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} id="appointmentForm" noValidate>
                <div className="form-row-2">
                  <div className="form-group">
                    <label htmlFor="appt-name">Full Name *</label>
                    <input
                      type="text"
                      id="appt-name"
                      name="name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your full name"
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="appt-phone">Mobile Number *</label>
                    <input
                      type="tel"
                      id="appt-phone"
                      name="phone"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98XXXXXXXX"
                      required
                    />
                  </div>
                </div>

                <div className="form-row-2">
                  <div className="form-group">
                    <label htmlFor="appt-email">Email Address</label>
                    <input
                      type="email"
                      id="appt-email"
                      name="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@example.com"
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="appt-mode">Visit Preference</label>
                    <select
                      id="appt-mode"
                      name="visitMode"
                      value={visitMode}
                      onChange={(e) => setVisitMode(e.target.value)}
                    >
                      {VISIT_MODES.map((m) => (
                        <option key={m.id} value={m.id}>
                          {m.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="form-group">
                  <label>Preferred Configuration</label>
                  <div className="config-btn-selector">
                    {['2 BHK', '3 BHK', '2 & 3 BHK'].map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        className={config === opt ? 'selected' : ''}
                        onClick={() => setConfig(opt)}
                      >
                        {opt === '2 BHK'
                          ? '2 BHK (₹65.99L*)'
                          : opt === '3 BHK'
                          ? '3 BHK (₹95.99L*)'
                          : 'Both Options'}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="form-row-2">
                  <div className="form-group">
                    <label htmlFor="appt-date">Preferred Date *</label>
                    <input
                      type="date"
                      id="appt-date"
                      name="date"
                      min={getTodayDateString()}
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label>Preferred Time Slot</label>
                    <div className="slot-selector">
                      {TIME_SLOTS.map((slot) => (
                        <button
                          key={slot}
                          type="button"
                          className={`slot-pill ${timeSlot === slot ? 'selected' : ''}`}
                          onClick={() => setTimeSlot(slot)}
                        >
                          {slot}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="appt-notes">Questions or Pickup Request (Optional)</label>
                  <input
                    type="text"
                    id="appt-notes"
                    name="notes"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="E.g., Floor plan PDF, payment schedule, or preferred tower wing"
                  />
                </div>

                {errorMessage && (
                  <div
                    role="alert"
                    style={{
                      padding: '10px 14px',
                      background: 'rgba(239, 68, 68, 0.12)',
                      border: '1px solid rgba(239, 68, 68, 0.45)',
                      color: '#fca5a5',
                      borderRadius: '4px',
                      fontSize: '13px',
                      marginBottom: '12px',
                      textAlign: 'center'
                    }}
                  >
                    {errorMessage}
                  </div>
                )}

                <button
                  type="submit"
                  className="btn btn-gold"
                  style={{ width: '100%', marginTop: '6px' }}
                  id="submitAppointmentBtn"
                  disabled={loading}
                >
                  <Calendar size={16} /> {loading ? 'Scheduling Appointment...' : 'Confirm Appointment Slot'}
                </button>

                <p style={{ fontSize: '11.5px', color: 'var(--text-light-muted)', textAlign: 'center', marginTop: '12px' }}>
                  Your contact details are kept strictly private and used solely for scheduling your Kumar
                  MagnaCity consultation.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
