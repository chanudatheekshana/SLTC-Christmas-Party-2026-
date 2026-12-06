import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  BENEFIT_GROUPS,
  SPONSOR_AUDIENCE,
  SPONSOR_CONTACTS,
  SPONSOR_TIERS,
  WHY_SPONSOR_US,
} from '../data/sponsorsData';
import {
  ArrowRightIcon,
  CheckCircleIcon,
  PhoneIcon,
  SparklesIcon,
} from '../components/Icons';

export function SponsorTierPage() {
  const { tier } = useParams();
  const tierData = SPONSOR_TIERS.find((item) => item.slug === tier);

  useEffect(() => {
    if (tierData) {
      document.title = `${tierData.name} (${tierData.price}) — ${EVENT_INFO_TITLE}`;
    } else {
      document.title = `Sponsorship Packages — ${EVENT_INFO_TITLE}`;
    }
  }, [tierData]);

  if (!tierData) {
    return (
      <main id="main-content" className="section">
        <div className="container" style={{ maxWidth: '680px', textAlign: 'center' }}>
          <div className="glass-card" style={{ padding: '36px 24px' }}>
            <h1 style={{ margin: '0 0 12px', fontSize: '1.8rem' }}>Sponsorship Package Not Found</h1>
            <p style={{ margin: '0 0 24px', color: 'var(--text-muted)' }}>
              Choose one of the official sponsorship packages below or return to the home page.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '10px' }}>
              {SPONSOR_TIERS.map((item) => (
                <Link key={item.slug} to={`/sponsors/${item.slug}`} className="btn-pill btn-secondary">
                  {item.name}
                </Link>
              ))}
              <Link to="/#sponsors" className="btn-pill btn-primary">
                Back to Sponsors
              </Link>
            </div>
          </div>
        </div>
      </main>
    );
  }

  const visibleGroups = BENEFIT_GROUPS.map((group) => ({
    ...group,
    items: tierData.benefits[group.key] || [],
  })).filter((group) => group.items.length > 0);

  const otherTiers = SPONSOR_TIERS.filter((item) => item.slug !== tierData.slug);
  const gridColsClass = visibleGroups.length === 2 ? 'cols-2' : visibleGroups.length >= 3 ? 'cols-3' : '';

  return (
    <main id="main-content" className="section" style={{ paddingTop: '44px' }}>
      <div className="container">
        {/* Tier Hero */}
        <section
          className="glass-card sponsor-hero-card"
          style={{ '--tier-accent': tierData.accent }}
          aria-labelledby="sponsor-tier-heading"
        >
          <span
            className="eyebrow"
            style={{ color: tierData.accent, borderColor: `color-mix(in srgb, ${tierData.accent} 45%, transparent)` }}
          >
            <SparklesIcon size={14} />
            <span>{tierData.badge}</span>
          </span>

          <h1
            id="sponsor-tier-heading"
            className="heading-two-tone"
            style={{ fontSize: 'clamp(2.1rem, 4.8vw, 3.5rem)', marginBottom: '10px' }}
          >
            <span className="line-white">
              {tierData.name}
              {tierData.subtitle ? ` (${tierData.subtitle})` : ''}
            </span>
            <span className="line-gradient">{tierData.price}</span>
          </h1>

          <p className="section-lead" style={{ margin: '0 auto 26px', maxWidth: '600px' }}>
            Official sponsorship partnership package for SLTC Christmas Party 2026 — Christmas After Dark.
          </p>

          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '12px' }}>
            <a href="#sponsor-contact" className="btn-pill btn-primary">
              <span>Become a Sponsor</span>
              <ArrowRightIcon size={16} />
            </a>
            <Link to="/#sponsors" className="btn-pill btn-secondary">
              <span>Back to Home Sponsors</span>
            </Link>
          </div>
        </section>

        {/* Grouped Benefit Cards (hides empty groups) */}
        <section aria-labelledby="benefits-heading">
          <div className="section-header" style={{ marginBottom: '32px' }}>
            <h2 id="benefits-heading" className="heading-two-tone" style={{ fontSize: 'clamp(1.75rem, 3.5vw, 2.5rem)' }}>
              <span className="line-white">Package</span>
              <span className="line-gradient">Deliverables &amp; Benefits</span>
            </h2>
          </div>

          <div className={`sponsor-benefits-grid ${gridColsClass}`}>
            {visibleGroups.map((group) => (
              <article key={group.key} className="glass-card sponsor-benefit-card">
                <h3
                  style={{
                    margin: '0 0 16px',
                    fontSize: '0.88rem',
                    letterSpacing: '0.08em',
                    textTransform: 'uppercase',
                    color: tierData.accent,
                  }}
                >
                  {group.label}
                </h3>
                <ul className="sponsor-benefit-list">
                  {group.items.map((benefit, idx) => (
                    <li key={idx} className="sponsor-benefit-item">
                      <CheckCircleIcon
                        size={17}
                        style={{ color: tierData.accent, flexShrink: 0, marginTop: '3px' }}
                      />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        {/* Sponsor Logo Slot */}
        <section className="glass-card sponsor-logo-slot" aria-label="Sponsor logo placement">
          <span
            className="placeholder-chip"
            style={{ color: tierData.accent, borderColor: `color-mix(in srgb, ${tierData.accent} 55%, transparent)` }}
          >
            Official {tierData.shortName} Logo Placement
          </span>
          <h2 style={{ margin: '14px 0 6px', fontSize: 'clamp(1.35rem, 2.8vw, 1.85rem)', fontWeight: 700 }}>
            Be our first {tierData.shortName} Sponsor
          </h2>
          <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: '0.94rem' }}>
            Your brand mark will appear here and across the official event touchpoints included in this package.
          </p>
        </section>

        {/* Why Sponsor Us & Audience */}
        <section className="sponsor-info-grid" aria-label="Sponsorship value and audience">
          <div className="glass-card sponsor-benefit-card">
            <h2 style={{ margin: '0 0 16px', fontSize: '1.35rem', fontWeight: 700 }}>Why Sponsor Us</h2>
            <ul className="sponsor-benefit-list">
              {WHY_SPONSOR_US.map((point, idx) => (
                <li key={idx} className="sponsor-benefit-item">
                  <CheckCircleIcon size={17} style={{ color: 'var(--cyan)', flexShrink: 0, marginTop: '3px' }} />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="glass-card sponsor-benefit-card">
            <h2 style={{ margin: '0 0 16px', fontSize: '1.35rem', fontWeight: 700 }}>Event Audience</h2>
            <ul className="sponsor-benefit-list">
              {SPONSOR_AUDIENCE.map((group, idx) => (
                <li key={idx} className="sponsor-benefit-item">
                  <CheckCircleIcon size={17} style={{ color: 'var(--magenta)', flexShrink: 0, marginTop: '3px' }} />
                  <span>{group}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Sponsorship Contact Section (no bank details) */}
        <section
          id="sponsor-contact"
          className="glass-card showcase-card showcase-card-glow"
          style={{ marginBottom: '48px', scrollMarginTop: 'calc(var(--nav-height) + 16px)' }}
          aria-labelledby="sponsor-contact-heading"
        >
          <div style={{ marginBottom: '20px' }}>
            <span className="eyebrow" style={{ marginBottom: '10px' }}>Partnership Inquiries</span>
            <h2 id="sponsor-contact-heading" style={{ margin: '0 0 6px', fontSize: 'clamp(1.4rem, 3vw, 1.9rem)', fontWeight: 700 }}>
              Confirm Your {tierData.shortName} Sponsorship
            </h2>
            <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: '0.95rem' }}>
              Reach out directly to our organizing committee to reserve this sponsorship tier.
            </p>
          </div>

          <div className="sponsor-contact-grid">
            {SPONSOR_CONTACTS.map((person) => (
              <div
                key={person.role}
                className="glass-card"
                style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '8px' }}
              >
                <span style={{ fontSize: '0.78rem', fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--cyan)' }}>
                  {person.role}
                </span>
                <strong style={{ fontSize: '1.12rem', color: 'var(--text)' }}>{person.name}</strong>
                <a
                  href={person.phoneHref}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '8px',
                    color: 'var(--text-muted)',
                    fontSize: '0.95rem',
                    fontWeight: 600,
                  }}
                >
                  <PhoneIcon size={15} style={{ color: 'var(--magenta)' }} />
                  <span>{person.phoneDisplay}</span>
                </a>
              </div>
            ))}
          </div>
        </section>

        {/* Other Tiers + Home Sponsors Link */}
        <section aria-labelledby="other-tiers-heading">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px', marginBottom: '20px' }}>
            <h2 id="other-tiers-heading" style={{ margin: 0, fontSize: '1.35rem', fontWeight: 700 }}>
              Other Sponsorship Packages
            </h2>
            <Link to="/#sponsors" className="btn-pill btn-secondary" style={{ padding: '9px 18px', fontSize: '0.86rem' }}>
              Back to Home Sponsors
            </Link>
          </div>

          <div className="other-tiers-grid">
            {otherTiers.map((item) => (
              <Link
                key={item.slug}
                to={`/sponsors/${item.slug}`}
                className="glass-card glass-card-hover sponsor-tier-link-card"
                style={{ '--tier-accent': item.accent }}
              >
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                    <span className="sponsor-tier-accent-dot" />
                    <span style={{ fontSize: '0.8rem', fontWeight: 600, color: item.accent }}>
                      {item.badge}
                    </span>
                  </div>
                  <h3 style={{ margin: '0 0 6px', fontSize: '1.15rem', fontWeight: 700, color: 'var(--text)' }}>
                    {item.name}
                    {item.subtitle ? ` (${item.subtitle})` : ''}
                  </h3>
                  <div className="sponsor-tier-price">{item.price}</div>
                </div>
                <span className="sponsor-view-cta">
                  <span>View Package</span>
                  <ArrowRightIcon size={15} />
                </span>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}

const EVENT_INFO_TITLE = 'SLTC Christmas Party 2026';

export default SponsorTierPage;
