import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { BANK_DETAILS, EVENT_INFO, TICKET_TIERS } from '../data/eventData';
import { submitBooking } from '../services/bookingApi';
import {
  AlertIcon,
  CheckCircleIcon,
  CopyIcon,
  TicketIcon,
  UploadIcon,
} from '../components/Icons';

export function TicketsPage() {
  useEffect(() => {
    document.title = 'Book Tickets — SLTC Christmas Party 2026';
  }, []);
  const [searchParams] = useSearchParams();
  const initialTierId = searchParams.get('tier');
  const defaultTier =
    TICKET_TIERS.find((t) => t.id === initialTierId)?.id || TICKET_TIERS[0].id;

  const [selectedTierId, setSelectedTierId] = useState(defaultTier);
  const [quantity, setQuantity] = useState(1);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [slipFile, setSlipFile] = useState(null);
  const [copiedAccount, setCopiedAccount] = useState(false);

  const [status, setStatus] = useState('idle'); // idle | loading | success | error
  const [feedback, setFeedback] = useState('');
  const [bookingRef, setBookingRef] = useState('');

  const activeTier =
    TICKET_TIERS.find((t) => t.id === selectedTierId) || TICKET_TIERS[0];
  const totalAmount = activeTier.price * quantity;

  const handleCopyAccount = async () => {
    try {
      await navigator.clipboard.writeText(BANK_DETAILS.accountNumber.replace(/\s+/g, ''));
      setCopiedAccount(true);
      setTimeout(() => setCopiedAccount(false), 2000);
    } catch {
      setCopiedAccount(false);
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0] || null;
    if (!file) return;

    const maxBytes = 5 * 1024 * 1024;
    if (file.size > maxBytes) {
      setStatus('error');
      setFeedback('Payment slip file must be 5 MB or smaller.');
      return;
    }

    setSlipFile(file);
    if (status === 'error') {
      setStatus('idle');
      setFeedback('');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!fullName.trim() || !email.trim() || !phone.trim()) {
      setStatus('error');
      setFeedback('Please enter your full name, email address, and phone number.');
      return;
    }

    if (!slipFile) {
      setStatus('error');
      setFeedback('Please upload your bank transfer payment slip (image or PDF).');
      return;
    }

    setStatus('loading');
    setFeedback('');

    try {
      const result = await submitBooking({
        ticketId: activeTier.id,
        ticketName: activeTier.name,
        unitPrice: activeTier.price,
        quantity,
        totalAmount,
        fullName,
        email,
        phone,
        slipFile,
      });

      setStatus('success');
      setBookingRef(result.referenceId || '');
      setFeedback(
        result.message || 'Your ticket booking has been submitted successfully.'
      );
    } catch (err) {
      setStatus('error');
      setFeedback(
        err?.message || 'Unable to submit booking right now. Please try again.'
      );
    }
  };

  const resetForm = () => {
    setFullName('');
    setEmail('');
    setPhone('');
    setSlipFile(null);
    setQuantity(1);
    setStatus('idle');
    setFeedback('');
    setBookingRef('');
  };

  return (
    <main id="main-content" className="section" style={{ paddingTop: '44px' }}>
      <div className="container">
        <div className="section-header" style={{ marginBottom: '36px' }}>
          <span className="eyebrow">
            <TicketIcon size={14} />
            <span>Reserve Your Spot</span>
          </span>
          <h1 className="heading-two-tone" style={{ fontSize: 'clamp(2.1rem, 4.5vw, 3.3rem)' }}>
            <span className="line-white">Book Your</span>
            <span className="line-gradient">Christmas Party Ticket</span>
          </h1>
          <p className="section-lead">
            Pick your ticket category, transfer the total to the official bank account, and upload your slip to confirm.
          </p>
        </div>

        <div className="glass-card booking-shell">
          {/* LEFT COLUMN: Ticket artwork, tiers, and bank details */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <div className="glass-card" style={{ overflow: 'hidden' }}>
              <picture>
                <source srcSet={activeTier.artwork.avif} type="image/avif" />
                <source srcSet={activeTier.artwork.webp} type="image/webp" />
                <img
                  src={activeTier.artwork.webp}
                  alt={activeTier.artwork.alt}
                  width={activeTier.artwork.width}
                  height={activeTier.artwork.height}
                  className="ticket-artwork-img"
                />
              </picture>
              <div style={{ padding: '14px 18px', display: 'flex', justifyContent: 'space-between', gap: '12px', flexWrap: 'wrap', alignItems: 'center' }}>
                <span style={{ fontWeight: 700, fontSize: '0.96rem' }}>{activeTier.name}</span>
                <span style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
                  {EVENT_INFO.date} • {EVENT_INFO.venue}
                </span>
              </div>
            </div>

            <div>
              <h2 style={{ fontSize: '0.82rem', letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--cyan)', margin: '0 0 12px' }}>
                01 — Select Your Ticket
              </h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {TICKET_TIERS.map((tier) => {
                  const isSelected = tier.id === selectedTierId;
                  return (
                    <button
                      key={tier.id}
                      type="button"
                      className={`ticket-option-btn ${isSelected ? 'selected' : ''}`}
                      onClick={() => setSelectedTierId(tier.id)}
                      aria-pressed={isSelected}
                    >
                      <div>
                        <div style={{ fontWeight: 700, fontSize: '1rem' }}>{tier.name}</div>
                        <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                          {tier.badge} • {tier.audience}
                        </div>
                      </div>
                      <div style={{ fontWeight: 800, fontSize: '1.05rem', whiteSpace: 'nowrap' }}>
                        {tier.currency} {tier.price.toLocaleString()}
                      </div>
                    </button>
                  );
                })}
              </div>

              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '14px', padding: '12px 16px', borderRadius: '14px', background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border)' }}>
                <label htmlFor="ticket-qty" style={{ fontSize: '0.9rem', fontWeight: 600 }}>
                  Quantity
                </label>
                <select
                  id="ticket-qty"
                  value={quantity}
                  onChange={(e) => setQuantity(Number(e.target.value))}
                  style={{
                    background: '#081226',
                    color: 'var(--text)',
                    border: '1px solid var(--border-strong)',
                    borderRadius: '10px',
                    padding: '6px 12px',
                    fontFamily: 'inherit',
                    fontWeight: 600,
                  }}
                >
                  {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
                    <option key={num} value={num}>
                      {num} {num === 1 ? 'Ticket' : 'Tickets'}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="glass-card" style={{ padding: '20px' }}>
              <h2 style={{ fontSize: '0.82rem', letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--cyan)', margin: '0 0 14px' }}>
                02 — Transfer Payment
              </h2>
              <dl style={{ margin: 0, display: 'grid', gap: '10px', fontSize: '0.92rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: '12px', flexWrap: 'wrap' }}>
                  <dt style={{ color: 'var(--text-muted)' }}>Bank</dt>
                  <dd style={{ margin: 0, fontWeight: 600, textAlign: 'right' }}>{BANK_DETAILS.bank}</dd>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: '12px', flexWrap: 'wrap' }}>
                  <dt style={{ color: 'var(--text-muted)' }}>Account Name</dt>
                  <dd style={{ margin: 0, fontWeight: 600, textAlign: 'right' }}>{BANK_DETAILS.accountName}</dd>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
                  <dt style={{ color: 'var(--text-muted)' }}>Account Number</dt>
                  <dd style={{ margin: 0, fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                    <span>{BANK_DETAILS.accountNumber}</span>
                    <button
                      type="button"
                      onClick={handleCopyAccount}
                      className="btn-secondary"
                      style={{
                        borderRadius: '8px',
                        padding: '4px 8px',
                        fontSize: '0.75rem',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '4px',
                        color: 'var(--cyan)',
                      }}
                    >
                      <CopyIcon size={13} />
                      <span>{copiedAccount ? 'Copied' : 'Copy'}</span>
                    </button>
                  </dd>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: '12px', flexWrap: 'wrap' }}>
                  <dt style={{ color: 'var(--text-muted)' }}>Branch</dt>
                  <dd style={{ margin: 0, fontWeight: 600, textAlign: 'right' }}>{BANK_DETAILS.branch}</dd>
                </div>
              </dl>
              <p style={{ margin: '14px 0 0', fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                {BANK_DETAILS.referenceHint}
              </p>
            </div>
          </div>

          {/* RIGHT COLUMN: Amount due & booking form */}
          <div>
            <div
              style={{
                padding: '20px',
                borderRadius: '16px',
                background: 'linear-gradient(90deg, rgba(230,3,174,0.12), rgba(0,101,185,0.12))',
                border: '1px solid var(--border-strong)',
                marginBottom: '22px',
              }}
            >
              <span style={{ display: 'block', fontSize: '0.76rem', letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--cyan)', marginBottom: '4px' }}>
                03 — Amount Due
              </span>
              <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: '12px', flexWrap: 'wrap' }}>
                <span style={{ fontSize: 'clamp(1.75rem, 3.5vw, 2.35rem)', fontWeight: 800 }}>
                  {activeTier.currency} {totalAmount.toLocaleString()}
                </span>
                <span style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>
                  {quantity} × {activeTier.name}
                </span>
              </div>
            </div>

            {status === 'success' && (
              <div className="alert-box alert-success" role="status">
                <CheckCircleIcon size={20} style={{ color: 'var(--cyan)', flexShrink: 0, marginTop: '2px' }} />
                <div>
                  <strong style={{ display: 'block', marginBottom: '4px' }}>
                    Booking Received {bookingRef ? `(${bookingRef})` : ''}
                  </strong>
                  <span>{feedback}</span>
                  <div style={{ marginTop: '12px' }}>
                    <button
                      type="button"
                      onClick={resetForm}
                      className="btn-pill btn-secondary"
                      style={{ padding: '8px 16px', fontSize: '0.82rem' }}
                    >
                      Book Another Ticket
                    </button>
                  </div>
                </div>
              </div>
            )}

            {status === 'error' && (
              <div className="alert-box alert-error" role="alert">
                <AlertIcon size={20} style={{ color: 'var(--magenta)', flexShrink: 0, marginTop: '2px' }} />
                <div>
                  <strong style={{ display: 'block', marginBottom: '2px' }}>Submission Issue</strong>
                  <span>{feedback}</span>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate>
              <div className="form-field">
                <label htmlFor="fullName" className="form-label">
                  Full Name
                </label>
                <input
                  id="fullName"
                  name="fullName"
                  type="text"
                  required
                  className="form-input"
                  placeholder="Enter your full name"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  disabled={status === 'loading'}
                />
              </div>

              <div className="form-field">
                <label htmlFor="email" className="form-label">
                  Email Address
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  className="form-input"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={status === 'loading'}
                />
              </div>

              <div className="form-field">
                <label htmlFor="phone" className="form-label">
                  Phone Number (WhatsApp)
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  required
                  className="form-input"
                  placeholder="+94 7X XXX XXXX"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  disabled={status === 'loading'}
                />
              </div>

              <div className="form-field">
                <span className="form-label">Payment Slip (Image or PDF)</span>
                <label htmlFor="paymentSlip" className="upload-dropzone">
                  <UploadIcon size={22} style={{ color: 'var(--cyan)' }} />
                  {slipFile ? (
                    <>
                      <span style={{ fontWeight: 600, color: 'var(--text)' }}>{slipFile.name}</span>
                      <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                        {(slipFile.size / 1024).toFixed(0)} KB • Click to replace
                      </span>
                    </>
                  ) : (
                    <>
                      <span style={{ fontWeight: 600, fontSize: '0.94rem' }}>
                        Click to upload payment slip
                      </span>
                      <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                        PNG, JPG, WebP or PDF up to 5 MB
                      </span>
                    </>
                  )}
                  <input
                    id="paymentSlip"
                    name="paymentSlip"
                    type="file"
                    accept="image/*,.pdf"
                    onChange={handleFileChange}
                    disabled={status === 'loading'}
                    style={{ position: 'absolute', width: '1px', height: '1px', opacity: 0, pointerEvents: 'none' }}
                  />
                </label>
              </div>

              <button
                type="submit"
                className="btn-pill btn-primary"
                disabled={status === 'loading'}
                style={{ width: '100%', paddingBlock: '15px', fontSize: '1rem' }}
              >
                <TicketIcon size={18} />
                <span>{status === 'loading' ? 'Submitting Booking...' : 'Confirm Booking'}</span>
              </button>

              <p style={{ margin: '14px 0 0', textAlign: 'center', fontSize: '0.84rem', color: 'var(--text-muted)' }}>
                Need help? Contact {EVENT_INFO.contact.name} at{' '}
                <a href={EVENT_INFO.contact.phoneHref} style={{ color: 'var(--cyan)', textDecoration: 'underline' }}>
                  {EVENT_INFO.contact.phoneDisplay}
                </a>{' '}
                or{' '}
                <Link to="/" style={{ color: 'var(--text)', textDecoration: 'underline' }}>
                  return to event overview
                </Link>
                .
              </p>
            </form>
          </div>
        </div>
      </div>
    </main>
  );
}
