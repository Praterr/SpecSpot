import React, { useState, useEffect, useRef } from 'react';
import { Search, GitCompare, TrendingUp, Star, Zap, Shield, ArrowRight, Moon, Sun } from 'lucide-react';
import { laptopsData } from '../data/laptops';
import StairsTransition from '../components/StairsTransition';

const Home = ({ navigate, darkMode, setDarkMode }) => {
  const [animationComplete, setAnimationComplete] = useState(false);
  const [visibleSections, setVisibleSections] = useState(new Set());
  const topLaptops = [...laptopsData].sort((a, b) => b.score - a.score).slice(0, 3);

  const featuresRef = useRef(null);
  const topSectionRef = useRef(null);
  const statsRef = useRef(null);
  const ctaRef = useRef(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setAnimationComplete(true);
    }, 4000);
    
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const observers = [];
    const refs = [
      { ref: featuresRef, id: 'features' },
      { ref: topSectionRef, id: 'topSection' },
      { ref: statsRef, id: 'stats' },
      { ref: ctaRef, id: 'cta' }
    ];

    refs.forEach(({ ref, id }) => {
      if (ref.current) {
        const observer = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                setVisibleSections(prev => new Set([...prev, id]));
              }
            });
          },
          { threshold: 0.1 }
        );
        observer.observe(ref.current);
        observers.push(observer);
      }
    });

    return () => {
      observers.forEach(observer => observer.disconnect());
    };
  }, [animationComplete]);

  const getStyles = () => darkMode ? darkStyles : lightStyles;
  const styles = getStyles();

  const getSectionStyle = (sectionId, baseStyle) => ({
    ...baseStyle,
    opacity: visibleSections.has(sectionId) ? 1 : 0,
    transform: visibleSections.has(sectionId) ? 'translateY(0)' : 'translateY(50px)',
    transition: 'opacity 1.2s ease, transform 1.2s ease'
  });

  return (
    <>
      {/* Show animation overlay */}
      {!animationComplete && <StairsTransition />}
      
      {/* Content is always rendered (hidden behind animation initially) */}
      <div style={{ 
        ...styles.container,
        opacity: animationComplete ? 1 : 0,
        transition: 'opacity 0.5s ease'
      }}>
        {/* Hero Section with Background Video */}
        <section style={styles.hero}>
          <video
            autoPlay
            loop
            muted
            playsInline
            style={styles.videoBackground}
          >
            <source src="bg.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
          
          <div style={styles.videoOverlay}></div>
          
          <div style={styles.heroContent}>
            <h1 style={styles.heroTitle}>
              Find Your Perfect Laptop
            </h1>
            <p style={styles.heroSubtitle}>
              Compare specifications, read detailed reviews, and make informed decisions with our comprehensive laptop database
            </p>
            <div style={styles.heroButtons}>
              <button style={styles.primaryButton} onClick={() => navigate('browse')}>
                Browse Laptops
                <ArrowRight size={18} />
              </button>
              <button style={styles.secondaryButton} onClick={() => navigate('compare')}>
                Compare Now
              </button>
            </div>
          </div>
        </section>

        {/* Top Laptops */}
        <section ref={topSectionRef} style={getSectionStyle('topSection', styles.topSection)}>
          <div style={styles.sectionHeader}>
            <h2 style={styles.sectionTitle}>Top Rated Laptops</h2>
            <button style={styles.viewAllButton} onClick={() => navigate('rankings')}>
              View All Rankings
              <ArrowRight size={16} />
            </button>
          </div>

          <div style={styles.laptopGrid}>
            {topLaptops.map((laptop, index) => (
              <div 
                key={laptop.id} 
                style={{
                  ...styles.laptopCard,
                  opacity: visibleSections.has('topSection') ? 1 : 0,
                  transform: visibleSections.has('topSection') ? 'translateY(0)' : 'translateY(50px)',
                  transition: `opacity 1.2s ease ${index * 0.2}s, transform 1.2s ease ${index * 0.2}s`
                }}
                onClick={() => navigate('detail', laptop.id)}
              >
                <div style={styles.laptopImageContainer}>
                  <img src={laptop.image} alt={laptop.name} style={styles.laptopImage} />
                  <div style={styles.scoreBadge}>
                    <Star size={14} fill="#fbbf24" color="#fbbf24" />
                    {laptop.score}
                  </div>
                </div>
                <div style={styles.laptopContent}>
                  <h3 style={styles.laptopName}>{laptop.name}</h3>
                  <p style={styles.laptopBrand}>{laptop.brand}</p>
                  <div style={styles.laptopSpecs}>
                    <span style={styles.specBadge}>{laptop.processor}</span>
                    <span style={styles.specBadge}>{laptop.ram}GB RAM</span>
                  </div>
                  <div style={styles.laptopFooter}>
                    <span style={styles.laptopPrice}>${laptop.price.toLocaleString()}</span>
                    <span style={styles.laptopCategory}>{laptop.category}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Features */}
   

        {/* CTA */}
        <section ref={ctaRef} style={getSectionStyle('cta', styles.cta)}>
          <h2 style={styles.ctaTitle}>Ready to Find Your Perfect Laptop?</h2>
          <p style={styles.ctaText}>Start comparing specifications and make an informed decision today</p>
          <button style={styles.ctaButton} onClick={() => navigate('browse')}>
            Get Started
            <ArrowRight size={18} />
          </button>
        </section>

        {/* Flowing Laptops Animation */}
        <section style={styles.flowingSection}>
          <div style={styles.flowingContainer}>
            <div style={styles.flowingTrack}>
              {[...Array(4)].map((_, index) => (
                <div key={index} style={styles.flowingContent}>
                  {laptopsData.map((laptop, i) => (
                    <div 
                      key={`${index}-${i}`} 
                      style={styles.flowingCard}
                      onClick={() => navigate('detail', laptop.id)}
                    >
                      <img src={laptop.image} alt={laptop.brand} style={styles.flowingImage} />
                      <div style={styles.flowingBrand}>{laptop.brand}</div>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

// LIGHT MODE STYLES
const lightStyles = {
  container: {
    minHeight: 'calc(100vh - 70px)',
    background: '#ffffff',
    paddingBottom: '0'
  },
  darkModeToggle: {
    position: 'fixed',
    bottom: '30px',
    right: '30px',
    width: '56px',
    height: '56px',
    borderRadius: '50%',
    background: '#2563eb',
    color: '#fff',
    border: 'none',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
    zIndex: 1000,
    transition: 'all 0.3s',
    fontFamily: 'inherit'
  },
  hero: {
    position: 'relative',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    padding: '100px 20px',
    color: '#fff',
    textAlign: 'center',
    overflow: 'hidden'
  },
  videoBackground: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    opacity: 0.3,
    zIndex: 1
  },
  videoOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    background: 'rgba(0, 0, 0, 0.2)',
    zIndex: 2
  },
  heroContent: {
    position: 'relative',
    maxWidth: '800px',
    margin: '0 auto',
    zIndex: 3
  },
  heroTitle: {
    fontSize: '48px',
    fontWeight: '800',
    marginBottom: '24px',
    lineHeight: '1.2'
  },
  heroSubtitle: {
    fontSize: '20px',
    marginBottom: '40px',
    opacity: 0.95,
    lineHeight: '1.6'
  },
  heroButtons: {
    display: 'flex',
    gap: '16px',
    justifyContent: 'center',
    flexWrap: 'wrap'
  },
  primaryButton: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    padding: '14px 32px',
    background: '#fff',
    color: '#667eea',
    border: 'none',
    borderRadius: '10px',
    fontSize: '16px',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'transform 0.2s',
    fontFamily: 'inherit'
  },
  secondaryButton: {
    padding: '14px 32px',
    background: 'transparent',
    color: '#fff',
    border: '2px solid #fff',
    borderRadius: '10px',
    fontSize: '16px',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'background 0.2s',
    fontFamily: 'inherit'
  },
  features: {
    padding: '80px 20px',
    maxWidth: '1200px',
    margin: '0 auto'
  },
  featureGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
    gap: '32px'
  },
  featureCard: {
    padding: '32px',
    background: '#fff',
    borderRadius: '16px',
    border: '1px solid #e5e7eb',
    textAlign: 'center',
    transition: 'transform 0.2s, box-shadow 0.2s'
  },
  featureIcon: {
    width: '64px',
    height: '64px',
    background: '#eff6ff',
    borderRadius: '12px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    margin: '0 auto 20px'
  },
  featureTitle: {
    fontSize: '20px',
    fontWeight: '700',
    marginBottom: '12px',
    color: '#1f2937'
  },
  featureText: {
    color: '#6b7280',
    lineHeight: '1.6',
    fontSize: '15px'
  },
  topSection: {
    padding: '80px 20px',
    maxWidth: '1200px',
    margin: '0 auto'
  },
  sectionHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '40px',
    flexWrap: 'wrap',
    gap: '16px'
  },
  sectionTitle: {
    fontSize: '32px',
    fontWeight: '800',
    color: '#1f2937'
  },
  viewAllButton: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    padding: '10px 20px',
    background: '#eff6ff',
    color: '#2563eb',
    border: 'none',
    borderRadius: '8px',
    fontSize: '15px',
    fontWeight: '600',
    cursor: 'pointer',
    fontFamily: 'inherit'
  },
  laptopGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
    gap: '24px'
  },
  laptopCard: {
    background: '#fff',
    borderRadius: '16px',
    overflow: 'hidden',
    border: '1px solid #e5e7eb',
    cursor: 'pointer',
    transition: 'transform 0.2s, box-shadow 0.2s'
  },
  laptopImageContainer: {
    position: 'relative',
    paddingTop: '60%',
    background: '#f3f4f6',
    overflow: 'hidden'
  },
  laptopImage: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    objectFit: 'cover'
  },
  scoreBadge: {
    position: 'absolute',
    top: '12px',
    right: '12px',
    background: '#fff',
    padding: '6px 12px',
    borderRadius: '20px',
    display: 'flex',
    alignItems: 'center',
    gap: '4px',
    fontSize: '14px',
    fontWeight: '700',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
  },
  laptopContent: {
    padding: '20px'
  },
  laptopName: {
    fontSize: '18px',
    fontWeight: '700',
    marginBottom: '4px',
    color: '#1f2937'
  },
  laptopBrand: {
    color: '#6b7280',
    fontSize: '14px',
    marginBottom: '12px'
  },
  laptopSpecs: {
    display: 'flex',
    gap: '8px',
    flexWrap: 'wrap',
    marginBottom: '16px'
  },
  specBadge: {
    background: '#f3f4f6',
    padding: '4px 10px',
    borderRadius: '6px',
    fontSize: '12px',
    color: '#4b5563',
    fontWeight: '500'
  },
  laptopFooter: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: '16px',
    borderTop: '1px solid #e5e7eb'
  },
  laptopPrice: {
    fontSize: '20px',
    fontWeight: '800',
    color: '#2563eb'
  },
  laptopCategory: {
    background: '#eff6ff',
    color: '#2563eb',
    padding: '4px 10px',
    borderRadius: '6px',
    fontSize: '12px',
    fontWeight: '600'
  },
  stats: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '24px',
    padding: '60px 20px',
    maxWidth: '1000px',
    margin: '0 auto'
  },
  statCard: {
    textAlign: 'center',
    padding: '32px',
    background: '#f9fafb',
    borderRadius: '12px'
  },
  statNumber: {
    fontSize: '40px',
    fontWeight: '800',
    color: '#2563eb',
    marginBottom: '8px'
  },
  statLabel: {
    color: '#6b7280',
    fontSize: '16px',
    fontWeight: '500'
  },
  cta: {
    background: '#f9fafb',
    padding: '80px 20px',
    textAlign: 'center'
  },
  ctaTitle: {
    fontSize: '36px',
    fontWeight: '800',
    marginBottom: '16px',
    color: '#1f2937'
  },
  ctaText: {
    fontSize: '18px',
    color: '#6b7280',
    marginBottom: '32px'
  },
  ctaButton: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '8px',
    padding: '14px 32px',
    background: '#2563eb',
    color: '#fff',
    border: 'none',
    borderRadius: '10px',
    fontSize: '16px',
    fontWeight: '600',
    cursor: 'pointer',
    fontFamily: 'inherit'
  },
  flowingSection: {
    padding: '60px 0',
    overflow: 'hidden',
    background: '#f3f4f6'
  },
  flowingContainer: {
    width: '100%',
    overflow: 'hidden'
  },
  flowingTrack: {
    display: 'flex',
    animation: 'scroll 40s linear infinite',
    width: 'fit-content',
    willChange: 'transform'
  },
  flowingContent: {
    display: 'flex',
    gap: '40px',
    paddingRight: '40px'
  },
  flowingCard: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '12px',
    minWidth: '200px',
    cursor: 'pointer',
    transition: 'transform 0.3s ease'
  },
  flowingImage: {
    width: '180px',
    height: '120px',
    objectFit: 'contain',
    opacity: 0.7,
    transition: 'opacity 0.3s, transform 0.3s'
  },
  flowingBrand: {
    fontSize: '16px',
    fontWeight: '600',
    color: '#4b5563',
    textAlign: 'center'
  }
};

// DARK MODE STYLES
const darkStyles = {
  ...lightStyles,
  container: {
    minHeight: 'calc(100vh - 70px)',
    background: '#111827',
    paddingBottom: '0'
  },
  darkModeToggle: {
    ...lightStyles.darkModeToggle,
    background: '#fbbf24',
    color: '#111827'
  },
  featureCard: {
    ...lightStyles.featureCard,
    background: '#1f2937',
    border: '1px solid #374151'
  },
  featureTitle: {
    ...lightStyles.featureTitle,
    color: '#f9fafb'
  },
  featureText: {
    ...lightStyles.featureText,
    color: '#9ca3af'
  },
  sectionTitle: {
    ...lightStyles.sectionTitle,
    color: '#f9fafb'
  },
  laptopCard: {
    ...lightStyles.laptopCard,
    background: '#1f2937',
    border: '1px solid #374151'
  },
  laptopName: {
    ...lightStyles.laptopName,
    color: '#f9fafb'
  },
  laptopBrand: {
    ...lightStyles.laptopBrand,
    color: '#9ca3af'
  },
  specBadge: {
    ...lightStyles.specBadge,
    background: '#374151',
    color: '#d1d5db'
  },
  laptopFooter: {
    ...lightStyles.laptopFooter,
    borderTop: '1px solid #374151'
  },
  statCard: {
    ...lightStyles.statCard,
    background: '#1f2937',
    border: '1px solid #374151'
  },
  statLabel: {
    ...lightStyles.statLabel,
    color: '#9ca3af'
  },
  cta: {
    ...lightStyles.cta,
    background: '#0f172a'
  },
  ctaTitle: {
    ...lightStyles.ctaTitle,
    color: '#f9fafb'
  },
  ctaText: {
    ...lightStyles.ctaText,
    color: '#9ca3af'
  },
  flowingSection: {
    ...lightStyles.flowingSection,
    background: '#0f172a'
  },
  flowingBrand: {
    ...lightStyles.flowingBrand,
    color: '#9ca3af'
  }
};

// Add keyframe animation for flowing effect
if (typeof document !== 'undefined') {
  const styleSheet = document.createElement("style");
  styleSheet.innerText = `
    @keyframes scroll {
      from {
        transform: translateX(0);
      }
      to {
        transform: translateX(-25%);
      }
    }
  `;
  if (!document.head.querySelector('style[data-flowing-animation]')) {
    styleSheet.setAttribute('data-flowing-animation', 'true');
    document.head.appendChild(styleSheet);
  }
}

export default Home;