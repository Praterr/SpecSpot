// src/pages/LaptopDetail.jsx
import React, { useEffect } from 'react';
import { ArrowLeft, Star, Cpu, HardDrive, Monitor, Battery, Weight, Calendar, DollarSign, Zap, Box, Award } from 'lucide-react';
import { laptopsData } from '../data/laptops';

const LaptopDetail = ({ laptopId, navigate }) => {
  const laptop = laptopsData.find(l => l.id === laptopId);

  useEffect(() => {
    // Inject pixel font
    if (!document.getElementById('pixel-font')) {
      const link = document.createElement('link');
      link.id = 'pixel-font';
      link.href = 'https://fonts.googleapis.com/css2?family=Press+Start+2P&display=swap';
      link.rel = 'stylesheet';
      document.head.appendChild(link);
    }
  }, []);

  if (!laptop) {
    return (
      <div style={styles.container}>
        <div style={styles.notFound}>
          <h2 style={styles.notFoundTitle}>LAPTOP NOT FOUND</h2>
          <button style={styles.backButton} onClick={() => navigate('browse')}>
            BACK TO BROWSE
          </button>
        </div>
      </div>
    );
  }

  const specifications = [
    { icon: Cpu, label: 'PROCESSOR', value: laptop.processor },
    { icon: Zap, label: 'GPU', value: laptop.gpu },
    { icon: HardDrive, label: 'RAM', value: `${laptop.ram}GB DDR4/DDR5` },
    { icon: HardDrive, label: 'STORAGE', value: `${laptop.storage}GB ${laptop.storageType}` },
    { icon: Monitor, label: 'DISPLAY', value: laptop.display },
    { icon: Monitor, label: 'RESOLUTION', value: laptop.resolution },
    { icon: Monitor, label: 'REFRESH', value: `${laptop.refreshRate}Hz` },
    { icon: Battery, label: 'BATTERY', value: `${laptop.battery} hrs` },
    { icon: Weight, label: 'WEIGHT', value: `${laptop.weight}kg` },
    { icon: Box, label: 'PORTS', value: laptop.ports },
    { icon: Calendar, label: 'YEAR', value: laptop.releaseYear },
  ];

  const scoreBreakdown = [
    { label: 'PERFORMANCE', score: Math.min(100, laptop.score + 2), color: '#10b981' },
    { label: 'VALUE', score: Math.max(60, laptop.score - 8), color: '#f59e0b' },
    { label: 'BATTERY', score: Math.min(95, (laptop.battery / 24) * 100), color: '#f97316' },
    { label: 'PORTABLE', score: Math.min(100, 100 - (laptop.weight * 30)), color: '#3b82f6' },
    { label: 'DISPLAY', score: Math.min(100, laptop.refreshRate > 100 ? 95 : 80), color: '#8b5cf6' },
  ];

  const getScoreColor = (score) => {
    if (score >= 90) return '#10b981';
    if (score >= 80) return '#3b82f6';
    if (score >= 70) return '#f59e0b';
    return '#6b7280';
  };

  const getScoreLabel = (score) => {
    if (score >= 80) return 'LEGENDARY';
    if (score >= 72) return 'EPIC';
    if (score >= 64) return 'RARE';
    return 'COMMON';
  };

  return (
    <div style={styles.container}>
      <button style={styles.backBtn} onClick={() => navigate('browse')}>
        <ArrowLeft size={20} />
        <span style={styles.pixelText}>BACK</span>
      </button>

      <div style={styles.hero}>
        <div style={styles.imageSection}>
          <div style={styles.imageFrame}>
            <img src={laptop.image} alt={laptop.name} style={styles.heroImage} />
            <div style={styles.scanlines}></div>
          </div>
          <div style={styles.categoryBadge}>
            <span style={styles.pixelTextSmall}>{laptop.category.toUpperCase()}</span>
          </div>
        </div>

          <div style={styles.heroInfo}>
          <div style={styles.brandLabel}>
            <span style={styles.pixelTextSmall}>{laptop.brand.toUpperCase()}</span>
          </div>
          <h1 style={styles.laptopTitle}>{laptop.name.toUpperCase()}</h1>
          
          <div style={styles.scoreContainer}>
            <div style={styles.mainScore}>
              <div 
                style={{
                  ...styles.scoreCircleLarge,
                  borderColor: getScoreColor(laptop.score)
                }}
              >
                <div style={{...styles.scoreNumberLarge, color: getScoreColor(laptop.score)}}>
                  {laptop.score}
                </div>
                <div style={styles.scoreMax}>/100</div>
              </div>
              <div>
                <div style={{...styles.scoreRating, color: getScoreColor(laptop.score)}}>
                  {getScoreLabel(laptop.score)}
                </div>
                <div style={styles.scoreDescription}>OVERALL SCORE</div>
              </div>
            </div>
          </div>

          <div style={styles.priceSection}>
            <div style={styles.priceLabel}>
              <span style={styles.pixelTextSmall}>STARTING PRICE</span>
            </div>
            <div style={styles.priceAmount}>
              <span style={styles.pixelTextPrice}>${laptop.price.toLocaleString()}</span>
            </div>
          </div>

          <div style={styles.highlights}>
            <div style={styles.highlight}>
              <Star size={16} fill="#ffd700" color="#ffd700" />
              <span style={styles.pixelTextTiny}>TOP {Math.round((laptop.score / 100) * 100)}% PERFORMANCE</span>
            </div>
            {laptop.battery >= 15 && (
              <div style={styles.highlight}>
                <Battery size={16} color="#00ff41" />
                <span style={styles.pixelTextTiny}>BATTERY MASTER</span>
              </div>
            )}
            {laptop.weight < 1.5 && (
              <div style={styles.highlight}>
                <Weight size={16} color="#00d9ff" />
                <span style={styles.pixelTextTiny}>ULTRA LIGHT</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Specifications */}
      <div style={styles.section}>
        <h2 style={styles.sectionTitle}>
          <Box size={28} color="#6b7280" />
          <span style={styles.pixelTextMedium}>TECH SPECS</span>
        </h2>
        <div style={styles.specsGrid}>
          {specifications.map((spec, index) => {
            const Icon = spec.icon;
            return (
              <div key={index} style={styles.specCard}>
                <div style={styles.specIcon}>
                  <Icon size={20} color="#9ca3af" />
                </div>
                <div style={styles.specContent}>
                  <div style={styles.specLabel}>
                    <span style={styles.pixelTextTiny}>{spec.label}</span>
                  </div>
                  <div style={styles.specValue}>
                    <span style={styles.pixelTextTiny}>{spec.value}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Score Breakdown */}
      <div style={styles.section}>
        <h2 style={styles.sectionTitle}>
          <Award size={28} color="#6b7280" />
          <span style={styles.pixelTextMedium}>STATS</span>
        </h2>
        <div style={styles.breakdownContainer}>
          {scoreBreakdown.map((item, index) => (
            <div key={index} style={styles.breakdownItem}>
              <div style={styles.breakdownHeader}>
                <span style={styles.breakdownLabel}>
                  <span style={styles.pixelTextSmall}>{item.label}</span>
                </span>
                <span style={{...styles.breakdownScore, color: item.color}}>
                  <span style={styles.pixelTextSmall}>{Math.round(item.score)}</span>
                </span>
              </div>
              <div style={styles.progressBar}>
                <div
                  style={{
                    ...styles.progressFill,
                    width: `${item.score}%`,
                    background: item.color
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Summary */}
      <div style={styles.section}>
        <h2 style={styles.sectionTitle}>
          <span style={styles.pixelTextMedium}>SUMMARY</span>
        </h2>
        <div style={styles.summaryCard}>
          <p style={styles.summaryText}>
            The <strong>{laptop.name}</strong> by {laptop.brand} is a {laptop.category.toLowerCase()} laptop 
            that offers {laptop.processor} processing power paired with {laptop.gpu} graphics. 
            With {laptop.ram}GB of RAM and {laptop.storage}GB of storage, it's designed for 
            {laptop.category === 'Gaming' ? ' intense gaming sessions and demanding workloads' :
             laptop.category === 'Ultrabook' ? ' portability and everyday productivity' :
             laptop.category === 'Workstation' ? ' professional creative work and heavy multitasking' :
             laptop.category === 'Business' ? ' business professionals who need reliability' :
             ' versatile computing needs'}.
          </p>
          <p style={styles.summaryText}>
            The {laptop.display} display with {laptop.refreshRate}Hz refresh rate provides 
            {laptop.refreshRate >= 120 ? ' smooth visuals perfect for gaming and content creation' :
             ' crisp visuals for productivity and media consumption'}. 
            Battery life of up to {laptop.battery} hours ensures 
            {laptop.battery >= 15 ? ' all-day productivity without charging' :
             laptop.battery >= 10 ? ' decent unplugged usage' :
             ' adequate mobility for shorter work sessions'}.
          </p>
          <p style={styles.summaryText}>
            At ${laptop.price.toLocaleString()}, this laptop scores <strong>{laptop.score}/100</strong> in 
            our comprehensive ranking system, making it a {getScoreLabel(laptop.score).toLowerCase()} choice 
            in the {laptop.category} category.
          </p>
        </div>
      </div>

      {/* Similar Laptops */}
      <div style={styles.section}>
        <h2 style={styles.sectionTitle}>
          <span style={styles.pixelTextMedium}>SIMILAR ITEMS</span>
        </h2>
        <div style={styles.similarGrid}>
          {laptopsData
            .filter(l => l.category === laptop.category && l.id !== laptop.id)
            .slice(0, 3)
            .map(similar => (
              <div
                key={similar.id}
                style={styles.similarCard}
                onClick={() => navigate('detail', similar.id)}
              >
                <div style={styles.similarImageContainer}>
                  <img src={similar.image} alt={similar.name} style={styles.similarImage} />
                  <div style={styles.scanlines}></div>
                </div>
                <div style={styles.similarContent}>
                  <h3 style={styles.similarName}>
                    <span style={styles.pixelTextTiny}>{similar.name.toUpperCase()}</span>
                  </h3>
                  <p style={styles.similarBrand}>
                    <span style={styles.pixelTextTiny}>{similar.brand.toUpperCase()}</span>
                  </p>
                  <div style={styles.similarFooter}>
                    <span style={styles.similarPrice}>
                      <span style={styles.pixelTextSmall}>${similar.price.toLocaleString()}</span>
                    </span>
                    <div style={styles.similarScore}>
                      <Star size={12} fill="#ffd700" color="#ffd700" />
                      <span style={styles.pixelTextTiny}>{similar.score}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: {
    maxWidth: '1400px',
    margin: '0 auto',
    padding: '40px 20px',
    minHeight: 'calc(100vh - 70px)',
    background: '#0a0e1a',
    fontFamily: "'Press Start 2P', cursive"
  },
  pixelText: {
    fontFamily: "'Press Start 2P', cursive",
    fontSize: '10px'
  },
  pixelTextTiny: {
    fontFamily: "'Press Start 2P', cursive",
    fontSize: '7px',
    lineHeight: '1.6'
  },
  pixelTextSmall: {
    fontFamily: "'Press Start 2P', cursive",
    fontSize: '8px',
    lineHeight: '1.6'
  },
  pixelTextMedium: {
    fontFamily: "'Press Start 2P', cursive",
    fontSize: '12px'
  },
  pixelTextPrice: {
    fontFamily: "'Press Start 2P', cursive",
    fontSize: '16px'
  },
  backBtn: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    padding: '12px 24px',
    background: '#1a1f35',
    border: '3px solid #4b5563',
    borderRadius: '0',
    cursor: 'pointer',
    marginBottom: '32px',
    color: '#e5e7eb',
    transition: 'all 0.3s',
    imageRendering: 'pixelated'
  },
  hero: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
    gap: '48px',
    marginBottom: '60px'
  },
  imageSection: {
    position: 'relative'
  },
  imageFrame: {
    position: 'relative',
    border: '4px solid #4b5563',
    borderRadius: '0',
    overflow: 'hidden',
    background: '#0f1419'
  },
  heroImage: {
    width: '100%',
    height: '500px',
    objectFit: 'cover',
    imageRendering: 'pixelated',
    filter: 'contrast(1.1) saturate(1.2)'
  },
  scanlines: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    background: 'repeating-linear-gradient(0deg, rgba(100, 100, 100, 0.03) 0px, rgba(100, 100, 100, 0.03) 1px, transparent 1px, transparent 2px)',
    pointerEvents: 'none',
    zIndex: 1
  },
  categoryBadge: {
    position: 'absolute',
    top: '20px',
    left: '20px',
    background: '#0a0e1a',
    padding: '10px 20px',
    border: '3px solid #9ca3af',
    zIndex: 2,
    color: '#e5e7eb'
  },
  heroInfo: {
    display: 'flex',
    flexDirection: 'column',
    gap: '24px'
  },
  brandLabel: {
    padding: '8px 16px',
    background: '#1a1f35',
    border: '2px solid #6b7280',
    display: 'inline-block',
    width: 'fit-content',
    color: '#e5e7eb'
  },
  laptopTitle: {
    fontSize: '20px',
    fontWeight: '400',
    color: '#e5e7eb',
    lineHeight: '1.6',
    marginTop: '-8px',
    fontFamily: "'Press Start 2P', cursive"
  },
  scoreContainer: {
    background: '#1a1f35',
    padding: '24px',
    border: '3px solid #4b5563'
  },
  mainScore: {
    display: 'flex',
    alignItems: 'center',
    gap: '24px'
  },
  scoreCircleLarge: {
    width: '100px',
    height: '100px',
    border: '4px solid',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    background: '#0a0e1a',
    imageRendering: 'pixelated'
  },
  scoreNumberLarge: {
    fontSize: '28px',
    fontWeight: '400',
    fontFamily: "'Press Start 2P', cursive"
  },
  scoreMax: {
    fontSize: '8px',
    color: '#6b7280',
    fontWeight: '400',
    fontFamily: "'Press Start 2P', cursive"
  },
  scoreRating: {
    fontSize: '14px',
    fontWeight: '400',
    marginBottom: '8px',
    fontFamily: "'Press Start 2P', cursive"
  },
  scoreDescription: {
    fontSize: '7px',
    color: '#9ca3af',
    fontFamily: "'Press Start 2P', cursive"
  },
  priceSection: {
    background: '#1a1f35',
    padding: '20px 24px',
    border: '3px solid #4b5563'
  },
  priceLabel: {
    marginBottom: '12px',
    color: '#9ca3af'
  },
  priceAmount: {
    color: '#e5e7eb'
  },
  highlights: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px'
  },
  highlight: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    padding: '12px 16px',
    background: '#1a1f35',
    border: '2px solid #374151',
    color: '#d1d5db'
  },
  section: {
    marginBottom: '60px'
  },
  sectionTitle: {
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
    color: '#e5e7eb',
    marginBottom: '24px',
    paddingBottom: '16px',
    borderBottom: '3px solid #4b5563'
  },
  specsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
    gap: '16px'
  },
  specCard: {
    display: 'flex',
    gap: '16px',
    padding: '16px',
    background: '#1a1f35',
    border: '2px solid #374151',
    transition: 'all 0.3s'
  },
  specIcon: {
    width: '40px',
    height: '40px',
    background: '#0a0e1a',
    border: '2px solid #6b7280',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0
  },
  specContent: {
    flex: 1
  },
  specLabel: {
    color: '#9ca3af',
    marginBottom: '6px'
  },
  specValue: {
    color: '#e5e7eb'
  },
  breakdownContainer: {
    background: '#1a1f35',
    border: '3px solid #4b5563',
    padding: '32px'
  },
  breakdownItem: {
    marginBottom: '24px'
  },
  breakdownHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    marginBottom: '12px'
  },
  breakdownLabel: {
    color: '#d1d5db'
  },
  breakdownScore: {
    fontWeight: '400'
  },
  progressBar: {
    width: '100%',
    height: '16px',
    background: '#0a0e1a',
    border: '2px solid #374151',
    overflow: 'hidden'
  },
  progressFill: {
    height: '100%',
    transition: 'width 0.5s ease',
    imageRendering: 'pixelated'
  },
  summaryCard: {
    background: '#1a1f35',
    border: '2px solid #374151',
    padding: '32px'
  },
  summaryText: {
    fontSize: '14px',
    lineHeight: '1.8',
    color: '#d1d5db',
    marginBottom: '16px',
    fontFamily: 'system-ui, -apple-system, sans-serif'
  },
  similarGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
    gap: '24px'
  },
  similarCard: {
    background: '#1a1f35',
    border: '3px solid #374151',
    overflow: 'hidden',
    cursor: 'pointer',
    transition: 'all 0.3s'
  },
  similarImageContainer: {
    position: 'relative',
    overflow: 'hidden',
    background: '#0f1419'
  },
  similarImage: {
    width: '100%',
    height: '180px',
    objectFit: 'cover',
    imageRendering: 'pixelated',
    filter: 'contrast(1.1)'
  },
  similarContent: {
    padding: '16px'
  },
  similarName: {
    color: '#e5e7eb',
    marginBottom: '8px'
  },
  similarBrand: {
    color: '#9ca3af',
    marginBottom: '16px'
  },
  similarFooter: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: '12px',
    borderTop: '2px solid #374151'
  },
  similarPrice: {
    color: '#e5e7eb'
  },
  similarScore: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    color: '#ffd700'
  },
  notFound: {
    textAlign: 'center',
    padding: '100px 20px'
  },
  notFoundTitle: {
    fontSize: '16px',
    fontWeight: '400',
    color: '#e5e7eb',
    marginBottom: '32px',
    fontFamily: "'Press Start 2P', cursive"
  },
  backButton: {
    padding: '14px 32px',
    background: '#1a1f35',
    color: '#e5e7eb',
    border: '3px solid #4b5563',
    cursor: 'pointer',
    fontFamily: "'Press Start 2P', cursive",
    fontSize: '10px',
    transition: 'all 0.3s'
  }
};

export default LaptopDetail;