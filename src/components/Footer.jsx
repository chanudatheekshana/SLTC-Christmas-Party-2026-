import { Link } from 'react-router-dom';
import { EVENT_INFO } from '../data/eventData';
import { PhoneIcon, TicketIcon, WhatsAppIcon } from './Icons';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '14px' }}>
              <picture>
                <source srcSet="/images/logo-180.avif" type="image/avif" />
                <source srcSet="/images/logo-180.webp" type="image/webp" />
                <img
                  src="/images/logo-180.webp"
                  alt="SLTC Christmas After Dark Logo"
                  width="76"
                  height="50"
                  loading="lazy"
                  style={{ width: '76px', height: 'auto' }}
                />
              </picture>
              <div>
                <div style={{ fontWeight: 700, fontSize: '1.05rem' }}>{EVENT_INFO.name}</div>
                <div style={{ fontSize: '0.85rem', color: 'var(--cyan)' }}>{EVENT_INFO.tagline}</div>
              </div>
            </div>
            <p style={{ margin: '0 0 10px', color: 'var(--text-muted)', fontSize: '0.92rem', maxWidth: '380px' }}>
              {EVENT_INFO.date} • {EVENT_INFO.time} • {EVENT_INFO.venue}
            </p>
            <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: '0.85rem' }}>
              In Collaboration With: {EVENT_INFO.organizersLine}
            </p>
          </div>

          <div>
            <h2 style={{ fontSize: '0.82rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--cyan)', margin: '0 0 14px' }}>
              Event Credits
            </h2>
            <p style={{ margin: '0 0 8px', fontSize: '0.94rem', color: 'var(--text)' }}>
              Presented by the <strong>{EVENT_INFO.presentedBy}</strong>
            </p>
            <p style={{ margin: '0 0 16px', fontSize: '0.92rem', color: 'var(--text-muted)' }}>
              Event Management: {EVENT_INFO.eventManagement}
            </p>
            <Link to="/tickets" className="btn-pill btn-secondary" style={{ padding: '9px 18px', fontSize: '0.85rem' }}>
              <TicketIcon size={15} />
              <span>Reserve Tickets</span>
            </Link>
          </div>

          <div>
            <h2 style={{ fontSize: '0.82rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--cyan)', margin: '0 0 14px' }}>
              Get In Touch
            </h2>
            <p style={{ margin: '0 0 8px', fontSize: '0.95rem', fontWeight: 600 }}>
              Organizer: {EVENT_INFO.contact.name}
            </p>
            <a
              href={EVENT_INFO.contact.phoneHref}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                color: 'var(--text-muted)',
                fontSize: '0.94rem',
                marginBottom: '14px',
              }}
            >
              <PhoneIcon size={15} />
              <span>{EVENT_INFO.contact.phoneDisplay}</span>
            </a>
            <div>
              <a
                href={EVENT_INFO.contact.whatsappGroupUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp"
              >
                <WhatsAppIcon size={17} />
                <span>Join WhatsApp Group</span>
              </a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 {EVENT_INFO.name}. All rights reserved.</span>
          <span>100% of event profits support the 13th Batch Charity Medicine Fund.</span>
        </div>
      </div>
    </footer>
  );
}
