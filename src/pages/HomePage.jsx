import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  BAND_INFO,
  COLLABORATOR_LOGOS,
  EVENT_INFO,
  GALLERY_PHOTOS,
  GUEST_ARTISTS,
  HIGHLIGHTS,
  RUN_OF_SHOW,
  TICKET_TIERS,
} from '../data/eventData';
import { SPONSOR_TIERS } from '../data/sponsorsData';
import {
  ArrowRightIcon,
  CalendarIcon,
  ClockIcon,
  HeartIcon,
  MapPinIcon,
  MenuIcon,
  MusicIcon,
  SparklesIcon,
  TicketIcon,
} from '../components/Icons';
import { NeonTreeTriangles } from '../components/Snowflakes';

export function HomePage() {
  const [showAllGallery, setShowAllGallery] = useState(false);
  const [lightboxPhoto, setLightboxPhoto] = useState(null);

  useEffect(() => {
    document.title = 'SLTC Christmas Party 2026 — Christmas After Dark';
  }, []);

  const visibleGallery = showAllGallery ? GALLERY_PHOTOS : GALLERY_PHOTOS.slice(0, 4);

  return (
    <main id="main-content">
      {/* 1. HERO SECTION */}
      <section id="home" className="hero">
        <NeonTreeTriangles style={{ top: '20px', right: '4%' }} />
        <div className="container hero-grid">
          <div>
            <div className="hero-logo-lockup">
              <picture>
                <source
                  srcSet="/images/logo-180.avif 180w, /images/logo-420.avif 420w, /images/logo-640.avif 640w"
                  sizes="(max-width: 767px) 148px, 180px"
                  type="image/avif"
                />
                <source
                  srcSet="/images/logo-180.webp 180w, /images/logo-420.webp 420w, /images/logo-640.webp 640w"
                  sizes="(max-width: 767px) 148px, 180px"
                  type="image/webp"
                />
                <img
                  src="/images/logo-420.webp"
                  alt="SLTC Christmas Party 2026 — Christmas After Dark"
                  width="180"
                  height="119"
                  fetchPriority="high"
                  className="hero-logo-img"
                />
              </picture>
            </div>

            <h1 className="hero-title">
              SLTC{' '}
              <span className="font-script script-accent line-gradient" style={{ display: 'inline-block' }}>
                Christmas Party
              </span>{' '}
              2026
            </h1>

            <p className="hero-subtitle">
              <strong style={{ color: 'var(--text)' }}>{EVENT_INFO.subtitle}</strong> —{' '}
              {EVENT_INFO.description}
            </p>

            <div className="glass-card hero-meta-bar">
              <div className="hero-meta-item">
                <CalendarIcon size={18} className="hero-meta-icon" />
                <div>
                  <span className="hero-meta-label">Date</span>
                  <span className="hero-meta-value">{EVENT_INFO.date}</span>
                </div>
              </div>
              <div className="hero-meta-item">
                <ClockIcon size={18} className="hero-meta-icon" />
                <div>
                  <span className="hero-meta-label">Time</span>
                  <span className="hero-meta-value">{EVENT_INFO.time}</span>
                </div>
              </div>
              <div className="hero-meta-item">
                <MapPinIcon size={18} className="hero-meta-icon" />
                <div>
                  <span className="hero-meta-label">Venue</span>
                  <span className="hero-meta-value">{EVENT_INFO.venue}</span>
                </div>
              </div>
            </div>

            <div className="hero-cta-row">
              <Link to="/tickets" className="btn-pill btn-primary">
                <TicketIcon size={18} />
                <span>Get Ticket</span>
              </Link>
              <a href="#artists" className="btn-pill btn-secondary">
                <SparklesIcon size={18} />
                <span>Explore Lineup</span>
              </a>
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-circle-outer">
              <div className="hero-circle-inner">
                <picture style={{ width: '100%', height: '100%', display: 'block' }}>
                  <source
                    srcSet={BAND_INFO.bandPhoto.avifSrcSet}
                    sizes="(max-width: 767px) 320px, 430px"
                    type="image/avif"
                  />
                  <source
                    srcSet={BAND_INFO.bandPhoto.webpSrcSet}
                    sizes="(max-width: 767px) 320px, 430px"
                    type="image/webp"
                  />
                  <img
                    src={BAND_INFO.bandPhoto.fallback}
                    alt={BAND_INFO.bandPhoto.alt}
                    width={BAND_INFO.bandPhoto.width}
                    height={BAND_INFO.bandPhoto.height}
                    fetchPriority="high"
                    className="hero-band-photo"
                  />
                </picture>
                <div className="hero-band-badge">
                  <MusicIcon size={15} style={{ color: 'var(--magenta)' }} />
                  <span style={{ fontSize: '0.86rem', fontWeight: 600 }}>
                    Featuring <span className="font-script" style={{ fontSize: '1.05rem', color: 'var(--cyan)' }}>Gravity</span>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. ABOUT & CHARITY INITIATIVE (Alternating Rows) */}
      <section id="about" className="section">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">
              <SparklesIcon size={14} />
              <span>What Is It</span>
            </span>
            <h2 className="heading-two-tone">
              <span className="line-white">A Festive Night of</span>
              <span className="line-gradient">Music, Carols &amp; Togetherness</span>
            </h2>
            <p className="section-lead">
              Unwind after a busy academic year and welcome the New Year under the lights at SLTC Outdoor Amphitheater.
            </p>
          </div>

          <div className="alt-rows">
            {/* Row 1: Text Left, Visual Card Right */}
            <div className="alt-row">
              <div>
                <h3 className="alt-heading">Live Concert Vibes &amp; Cultural Energy</h3>
                <p className="alt-text">{EVENT_INFO.description}</p>
                <div className="highlight-pills">
                  {HIGHLIGHTS.map((item) => (
                    <span key={item} className="highlight-pill">
                      <SparklesIcon size={14} style={{ color: 'var(--magenta)' }} />
                      <span>{item}</span>
                    </span>
                  ))}
                </div>
                <Link to="/tickets" className="btn-pill btn-primary">
                  <TicketIcon size={16} />
                  <span>Book Your Pass</span>
                </Link>
              </div>

              <div className="glass-card showcase-card showcase-card-glow">
                <span className="eyebrow" style={{ marginBottom: '12px' }}>Event Snapshot</span>
                <h4 style={{ margin: '0 0 12px', fontSize: '1.35rem', fontWeight: 700 }}>
                  Christmas After Dark — Meepe
                </h4>
                <p style={{ margin: '0 0 20px', color: 'var(--text-muted)', fontSize: '0.96rem' }}>
                  From soulful opening carols at 6:00 PM to Gravity&apos;s high-energy dance set until 11:30 PM, every segment is crafted for SLTC students, staff, and special guests.
                </p>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                  <div className="band-stat-box">
                    <span className="band-stat-value">5.5 hrs</span>
                    <span className="band-stat-label">Live Celebration</span>
                  </div>
                  <div className="band-stat-box">
                    <span className="band-stat-value">3 + 1</span>
                    <span className="band-stat-label">Artists &amp; 7-Piece Band</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Row 2: Charity Card Left, Text Right */}
            <div className="alt-row reverse">
              <div>
                <h3 className="alt-heading">{EVENT_INFO.charityTitle}</h3>
                <p className="alt-text">{EVENT_INFO.charityDescription}</p>
                <p style={{ margin: '0 0 18px', fontSize: '0.92rem', color: 'var(--text-muted)' }}>
                  <strong style={{ color: 'var(--text)' }}>In Collaboration With:</strong>{' '}
                  {EVENT_INFO.organizersLine}
                </p>
              </div>

              <div className="alt-media glass-card showcase-card showcase-card-glow">
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', color: 'var(--magenta)', fontWeight: 700, marginBottom: '12px' }}>
                  <HeartIcon size={20} />
                  <span>100% Charity Profit Commitment</span>
                </div>
                <h4 style={{ margin: '0 0 10px', fontSize: '1.35rem', fontWeight: 700 }}>
                  Every Ticket Makes a Difference
                </h4>
                <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: '0.95rem' }}>
                  All net proceeds from Phase 1 General Entry and Staff VIP passes directly fund essential cancer treatment medicines for a fellow 13th Batch student&apos;s mother.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. FEATURING GRAVITY (7-PIECE BAND - Band Logo Only) */}
      <section id="band" className="section">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">
              <MusicIcon size={14} />
              <span>7-Piece Live Band</span>
            </span>
            <h2 className="heading-two-tone">
              <span className="line-white">Featuring</span>
              <span className="line-gradient font-script">{BAND_INFO.name}</span>
            </h2>
            <p className="section-lead">{BAND_INFO.description}</p>
          </div>

          <div className="alt-row">
            <div className="glass-card showcase-card showcase-card-glow band-logo-stage">
              <picture>
                <source
                  srcSet={BAND_INFO.logo.avifSrcSet}
                  sizes="(max-width: 767px) 280px, 380px"
                  type="image/avif"
                />
                <source
                  srcSet={BAND_INFO.logo.webpSrcSet}
                  sizes="(max-width: 767px) 280px, 380px"
                  type="image/webp"
                />
                <img
                  src={BAND_INFO.logo.fallback}
                  alt="Gravity Official Band Logo"
                  width={BAND_INFO.logo.width}
                  height={BAND_INFO.logo.height}
                  loading="lazy"
                  className="band-logo-img"
                />
              </picture>
            </div>

            <div>
              <h3 className="alt-heading">
                Acoustic Soul &amp; High-Energy{' '}
                <span className="font-script" style={{ color: 'var(--cyan)' }}>
                  {BAND_INFO.name}
                </span>{' '}
                Dance Sets
              </h3>
              <p className="alt-text">
                Catch Gravity twice on the main stage: an intimate live acoustic set at 6:50 PM followed by the full neon dance party set at 9:50 PM.
              </p>

              <div className="band-stats">
                <div className="band-stat-box">
                  <span className="band-stat-value">{BAND_INFO.membersCount}</span>
                  <span className="band-stat-label">Band Members</span>
                </div>
                <div className="band-stat-box">
                  <span className="band-stat-value">{BAND_INFO.showsCount}</span>
                  <span className="band-stat-label">Live Shows</span>
                </div>
                <div className="band-stat-box">
                  <span className="band-stat-value">{BAND_INFO.yearsCount}</span>
                  <span className="band-stat-label">Years Active</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. GUEST ARTISTS */}
      <section id="artists" className="section">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">
              <SparklesIcon size={14} />
              <span>Special Appearances</span>
            </span>
            <h2 className="heading-two-tone">
              <span className="line-white">Featured</span>
              <span className="line-gradient">Guest Artists</span>
            </h2>
            <p className="section-lead">
              Special live appearances and performances starting at 8:05 PM on the SLTC Outdoor Amphitheater stage.
            </p>
          </div>

          <div className="artists-grid">
            {GUEST_ARTISTS.map((artist) => (
              <article key={artist.id} className="glass-card glass-card-hover artist-card">
                <div className="artist-media">
                  <picture style={{ width: '100%', height: '100%', display: 'block' }}>
                    <source srcSet={artist.image.avif} type="image/avif" />
                    <source srcSet={artist.image.webp} type="image/webp" />
                    <img
                      src={artist.image.webp}
                      alt={artist.name}
                      width={artist.image.width}
                      height={artist.image.height}
                      loading="lazy"
                      className="artist-photo"
                    />
                  </picture>
                </div>
                <div className="artist-body">
                  <span className="artist-role">{artist.role}</span>
                  <h3 className="artist-name">{artist.name}</h3>
                  <p style={{ margin: '6px 0 0', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                    {artist.note}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. RUN OF SHOW */}
      <section id="schedule" className="section">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">
              <ClockIcon size={14} />
              <span>December 16th, 2026</span>
            </span>
            <h2 className="heading-two-tone">
              <span className="line-white">Evening</span>
              <span className="line-gradient">Run of Show</span>
            </h2>
            <p className="section-lead">
              From opening carols at 6:00 PM to the grand finale at 11:30 PM.
            </p>
          </div>

          <div className="timeline-grid">
            {RUN_OF_SHOW.map((slot) => (
              <div key={slot.time} className="glass-card glass-card-hover timeline-card">
                <div className="timeline-time">
                  <ClockIcon size={15} />
                  <span>{slot.time}</span>
                </div>
                <h3 className="timeline-title">{slot.title}</h3>
                <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>{slot.category}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. GALLERY & SPONSORS */}
      <section id="gallery" className="section">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">
              <SparklesIcon size={14} />
              <span>Visual Archive</span>
            </span>
            <h2 className="heading-two-tone">
              <span className="line-white">Concert</span>
              <span className="line-gradient">Moments &amp; Sponsors</span>
            </h2>
            <p className="section-lead">
              Captured memories from SLTC celebrations and the societies powering Christmas After Dark.
            </p>
          </div>

          <div className="gallery-grid" style={{ marginBottom: '24px' }}>
            {visibleGallery.map((photo) => (
              <button
                key={photo.id}
                type="button"
                className="glass-card glass-card-hover gallery-card"
                onClick={() => setLightboxPhoto(photo)}
                aria-label={`View ${photo.alt}`}
              >
                <picture style={{ width: '100%', height: '100%', display: 'block' }}>
                  <source srcSet={photo.avif} type="image/avif" />
                  <source srcSet={photo.webp} type="image/webp" />
                  <img
                    src={photo.webp}
                    alt={photo.alt}
                    width={photo.width}
                    height={photo.height}
                    loading="lazy"
                    className="gallery-photo"
                  />
                </picture>
              </button>
            ))}
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '16px',
              flexWrap: 'wrap',
              marginBottom: '56px',
            }}
          >
            <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>
              Showing <strong style={{ color: 'var(--text)' }}>{visibleGallery.length}</strong> of{' '}
              <strong style={{ color: 'var(--text)' }}>{GALLERY_PHOTOS.length}</strong> moments
            </span>
            <button
              type="button"
              className="btn-pill btn-secondary"
              onClick={() => setShowAllGallery((prev) => !prev)}
            >
              {showAllGallery ? 'Show Fewer Photos' : `View All ${GALLERY_PHOTOS.length} Photos`}
            </button>
          </div>

          <div id="sponsors" style={{ scrollMarginTop: 'calc(var(--nav-height) + 16px)' }}>
            <div style={{ textAlign: 'center', marginBottom: '24px' }}>
              <h3 style={{ margin: '0 0 8px', fontSize: '1.45rem', fontWeight: 700 }}>
                Sponsors &amp; Collaborators
              </h3>
              <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: '0.96rem' }}>
                Sponsorship opportunities are open.
              </p>
            </div>

            <div className="sponsors-grid">
              {SPONSOR_TIERS.map((tier) => (
                <Link
                  key={tier.slug}
                  to={`/sponsors/${tier.slug}`}
                  className="glass-card glass-card-hover sponsor-tier-link-card"
                  style={{ '--tier-accent': tier.accent }}
                >
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '10px' }}>
                      <span className="sponsor-tier-accent-dot" />
                      <span style={{ fontSize: '0.78rem', fontWeight: 600, letterSpacing: '0.06em', textTransform: 'uppercase', color: tier.accent }}>
                        {tier.badge}
                      </span>
                    </div>
                    <h4 style={{ margin: '0 0 8px', fontSize: '1.15rem', fontWeight: 700, color: 'var(--text)' }}>
                      {tier.name}
                      {tier.subtitle ? ` (${tier.subtitle})` : ''}
                    </h4>
                    <div className="sponsor-tier-price">{tier.price}</div>
                  </div>
                  <span className="sponsor-view-cta">
                    <span>View Package</span>
                    <ArrowRightIcon size={15} />
                  </span>
                </Link>
              ))}
            </div>
          </div>

          <div className="neon-marquee-wrap" aria-label="Organizing societies and partner logos">
            <div className="neon-marquee-track">
              {[...COLLABORATOR_LOGOS, ...COLLABORATOR_LOGOS].map((logo, idx) => (
                <div
                  key={`${logo.id}-${idx}`}
                  className="neon-logo-item"
                  aria-hidden={idx >= COLLABORATOR_LOGOS.length}
                >
                  <picture>
                    <source srcSet={logo.avif} type="image/avif" />
                    <source srcSet={logo.webp} type="image/webp" />
                    <img
                      src={logo.webp}
                      alt={idx < COLLABORATOR_LOGOS.length ? logo.name : ''}
                      width={logo.width}
                      height={logo.height}
                      loading="lazy"
                      className="neon-logo-img"
                    />
                  </picture>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. TICKETS PREVIEW */}
      <section id="tickets-preview" className="section">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">
              <TicketIcon size={14} />
              <span>Reserve Your Spot</span>
            </span>
            <h2 className="heading-two-tone">
              <span className="line-white">Official</span>
              <span className="line-gradient">Event Tickets</span>
            </h2>
            <p className="section-lead">
              The countdown to Christmas After Dark is heating up—select your pass and upload your bank transfer slip on our booking page.
            </p>
          </div>

          <div className="tickets-preview-grid">
            {TICKET_TIERS.map((tier) => (
              <div
                key={tier.id}
                className={`glass-card glass-card-hover ticket-tier-card ${tier.featured ? 'featured' : ''}`}
              >
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px', flexWrap: 'wrap', marginBottom: '12px' }}>
                    <span className="eyebrow" style={{ marginBottom: 0 }}>{tier.badge}</span>
                    <span style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>{tier.audience}</span>
                  </div>
                  <h3 style={{ margin: '0 0 8px', fontSize: '1.45rem', fontWeight: 700 }}>{tier.name}</h3>
                  <div className="ticket-price">
                    {tier.currency} {tier.price.toLocaleString()}
                  </div>

                  <div className="ticket-artwork-wrap">
                    <picture>
                      <source srcSet={tier.artwork.avif} type="image/avif" />
                      <source srcSet={tier.artwork.webp} type="image/webp" />
                      <img
                        src={tier.artwork.webp}
                        alt={tier.artwork.alt}
                        width={tier.artwork.width}
                        height={tier.artwork.height}
                        loading="lazy"
                        className="ticket-artwork-img"
                      />
                    </picture>
                  </div>

                  <ul style={{ margin: '18px 0 0', paddingLeft: '18px', color: 'var(--text-muted)', fontSize: '0.94rem', display: 'grid', gap: '8px' }}>
                    {tier.perks.map((perk, idx) => (
                      <li key={idx}>{perk}</li>
                    ))}
                  </ul>
                </div>

                <Link
                  to={`/tickets?tier=${tier.id}`}
                  className={`btn-pill ${tier.featured ? 'btn-primary' : 'btn-secondary'}`}
                  style={{ width: '100%' }}
                >
                  <TicketIcon size={17} />
                  <span>Select {tier.name}</span>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {lightboxPhoto && (
        <div
          className="lightbox-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={lightboxPhoto.alt}
          onClick={() => setLightboxPhoto(null)}
        >
          <div className="lightbox-dialog" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="lightbox-close"
              onClick={() => setLightboxPhoto(null)}
              aria-label="Close photo preview"
            >
              <MenuIcon open size={18} />
            </button>
            <img
              src={lightboxPhoto.full}
              alt={lightboxPhoto.alt}
              width="1280"
              height="780"
              style={{ width: '100%', height: 'auto', display: 'block' }}
            />
          </div>
        </div>
      )}
    </main>
  );
}
