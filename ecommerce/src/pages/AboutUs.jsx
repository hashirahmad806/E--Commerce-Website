import React from 'react';

const styles = {
  aboutPage: {
    fontFamily: "'Poppins', sans-serif",
    color: '#1e1e2f',
  },
  aboutHero: {
    backgroundColor: '#1e1e2f',
    color: 'white',
    padding: '80px 20px',
    textAlign: 'center',
  },
  brandName: {
    color: '#00c37a',
  },
  heroTitle: {
    fontSize: '3rem',
    marginBottom: '10px',
  },
  heroSubtitle: {
    fontSize: '1.2rem',
    opacity: 0.85,
  },
  aboutSection: {
    padding: '60px 20px',
    maxWidth: '900px',
    margin: '0 auto',
    textAlign: 'center',
  },
  aboutSectionAlt: {
    backgroundColor: '#f7f7f7',
  },
  sectionTitle: {
    fontSize: '2rem',
    marginBottom: '20px',
  },
  sectionText: {
    fontSize: '1.1rem',
    color: '#555',
    lineHeight: 1.7,
  },
  featuresSection: {
    backgroundColor: '#fff',
    padding: '60px 20px',
    textAlign: 'center',
  },
  featuresGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
    gap: '30px',
    maxWidth: '1000px',
    margin: '0 auto',
  },
  featureItem: {
    background: '#f9f9f9',
    padding: '25px',
    borderRadius: '10px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
  },
  featureTitle: {
    color: '#007B55',
    fontSize: '1.2rem',
    marginBottom: '10px',
  },
  ctaSection: {
    backgroundColor: '#007B55',
    color: 'white',
    textAlign: 'center',
    padding: '60px 20px',
  },
  ctaTitle: {
    fontSize: '2rem',
    marginBottom: '10px',
  },
  ctaText: {
    fontSize: '1.1rem',
    marginBottom: '20px',
  },
  ctaButton: {
    display: 'inline-block',
    background: 'white',
    color: '#007B55',
    padding: '12px 24px',
    fontWeight: 600,
    borderRadius: '8px',
    textDecoration: 'none',
    cursor: 'pointer',
    border: 'none',
  },
};

export default function AboutUs() {
  return (
    <div style={styles.aboutPage}>
      {/* Hero Section */}
      <section style={styles.aboutHero}>
        <h1 style={styles.heroTitle}>
          About <span style={styles.brandName}>MyShop</span>
        </h1>
        <p style={styles.heroSubtitle}>
          Your trusted place for everyday essentials and beyond.
        </p>
      </section>

      {/* Who We Are */}
      <section style={styles.aboutSection}>
        <h2 style={styles.sectionTitle}>Who We Are</h2>
        <p style={styles.sectionText}>
          MyShop was founded with a simple mission: to make quality products more accessible to everyone.
          We are a passionate team of creators, developers, and designers who believe shopping should be fun, fast, and affordable.
        </p>
      </section>

      {/* Our Mission */}
      <section style={{ ...styles.aboutSection, ...styles.aboutSectionAlt }}>
        <h2 style={styles.sectionTitle}>Our Mission</h2>
        <p style={styles.sectionText}>
          To deliver exceptional value and an unmatched shopping experience to our customers through
          innovation, quality service, and a carefully curated product selection.
        </p>
      </section>

      {/* Why Shop With Us */}
      <section style={styles.featuresSection}>
        <h2 style={styles.sectionTitle}>Why Shop With Us</h2>
        <div style={styles.featuresGrid}>
          <div style={styles.featureItem}>
            <h3 style={styles.featureTitle}>✔️ Quality Products</h3>
            <p>We partner with trusted brands to offer only the best.</p>
          </div>
          <div style={styles.featureItem}>
            <h3 style={styles.featureTitle}>🚚 Fast Delivery</h3>
            <p>Speedy and reliable shipping, every time.</p>
          </div>
          <div style={styles.featureItem}>
            <h3 style={styles.featureTitle}>💳 Secure Payments</h3>
            <p>Your transactions are safe with our top-level security.</p>
          </div>
          <div style={styles.featureItem}>
            <h3 style={styles.featureTitle}>⭐ Customer Support</h3>
            <p>We're here to help — before, during, and after your order.</p>
          </div>
        </div>
      </section>

      {/* Call To Action */}
      <section style={styles.ctaSection}>
        <h2 style={styles.ctaTitle}>Ready to explore?</h2>
        <p style={styles.ctaText}>
          Check out our latest collections and start your journey with MyShop today!
        </p>
        <button
          style={styles.ctaButton}
          onClick={() => (window.location.href = '/')}
          aria-label="Start Shopping"
        >
          Start Shopping
        </button>
      </section>
    </div>
  );
}
