// src/components/ScoreBreakdown.jsx
import React from 'react';
import { Award, Zap, DollarSign, Battery, Feather, Monitor } from 'lucide-react';

const ScoreBreakdown = ({ laptop }) => {
  // Calculate individual scores based on laptop specs
  const calculateScores = () => {
    // Performance score (based on overall score + bonus for high-end specs)
    const performanceScore = Math.min(100, laptop.score + (laptop.ram >= 32 ? 5 : 0));
    
    // Value score (price vs performance ratio)
    const valueScore = Math.max(60, 100 - Math.floor((laptop.price - 500) / 50));
    
    // Battery score
    const batteryScore = Math.min(100, Math.floor((laptop.battery / 24) * 100));
    
    // Portability score (based on weight)
    const portabilityScore = Math.min(100, Math.floor(100 - (laptop.weight * 25)));
    
    // Display score (based on refresh rate and resolution)
    const displayScore = laptop.refreshRate >= 120 ? 95 : laptop.refreshRate >= 90 ? 85 : 75;
    
    // Build quality (based on price and brand reputation)
    const buildScore = laptop.price >= 2000 ? 95 : laptop.price >= 1500 ? 85 : laptop.price >= 1000 ? 80 : 75;

    return [
      { 
        label: 'Performance', 
        score: performanceScore, 
        color: '#2563eb',
        icon: Zap,
        description: 'CPU, GPU, RAM, and overall computing power'
      },
      { 
        label: 'Value for Money', 
        score: Math.min(100, valueScore), 
        color: '#16a34a',
        icon: DollarSign,
        description: 'Price-to-performance ratio and overall worth'
      },
      { 
        label: 'Battery Life', 
        score: batteryScore, 
        color: '#f59e0b',
        icon: Battery,
        description: 'Unplugged runtime and power efficiency'
      },
      { 
        label: 'Portability', 
        score: Math.max(50, portabilityScore), 
        color: '#8b5cf6',
        icon: Feather,
        description: 'Weight, thickness, and ease of transport'
      },
      { 
        label: 'Display Quality', 
        score: displayScore, 
        color: '#ec4899',
        icon: Monitor,
        description: 'Resolution, refresh rate, and panel type'
      },
      { 
        label: 'Build Quality', 
        score: buildScore, 
        color: '#06b6d4',
        icon: Award,
        description: 'Materials, durability, and construction'
      }
    ];
  };

  const scores = calculateScores();

  const getScoreLabel = (score) => {
    if (score >= 90) return 'Excellent';
    if (score >= 80) return 'Great';
    if (score >= 70) return 'Good';
    if (score >= 60) return 'Fair';
    return 'Average';
  };

  const getScoreLabelColor = (score) => {
    if (score >= 90) return '#16a34a';
    if (score >= 80) return '#2563eb';
    if (score >= 70) return '#f59e0b';
    if (score >= 60) return '#f97316';
    return '#6b7280';
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <Award size={28} color="#2563eb" />
        <div>
          <h3 style={styles.title}>Score Breakdown</h3>
          <p style={styles.subtitle}>Detailed analysis of {laptop.name}</p>
        </div>
      </div>

      <div style={styles.overallScore}>
        <div style={styles.scoreCircle}>
          <div style={styles.scoreNumber}>{laptop.score}</div>
          <div style={styles.scoreMax}>/100</div>
        </div>
        <div style={styles.overallInfo}>
          <div style={styles.overallLabel}>Overall Score</div>
          <div 
            style={{
              ...styles.overallRating,
              color: getScoreLabelColor(laptop.score)
            }}
          >
            {getScoreLabel(laptop.score)}
          </div>
        </div>
      </div>

      <div style={styles.breakdown}>
        {scores.map((item, index) => {
          const Icon = item.icon;
          return (
            <div key={index} style={styles.scoreItem}>
              <div style={styles.scoreHeader}>
                <div style={styles.scoreLabel}>
                  <div style={{...styles.iconContainer, background: `${item.color}15`}}>
                    <Icon size={18} color={item.color} />
                  </div>
                  <div>
                    <div style={styles.labelText}>{item.label}</div>
                    <div style={styles.description}>{item.description}</div>
                  </div>
                </div>
                <div style={styles.scoreValue}>
                  <span style={{...styles.scoreNumber, color: item.color}}>
                    {Math.round(item.score)}
                  </span>
                  <span style={styles.scoreLabel}>
                    {getScoreLabel(item.score)}
                  </span>
                </div>
              </div>
              
              <div style={styles.progressBar}>
                <div
                  style={{
                    ...styles.progressFill,
                    width: `${item.score}%`,
                    background: item.color
                  }}
                >
                  <div style={styles.progressGlow} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Category Comparison */}
      <div style={styles.comparison}>
        <h4 style={styles.comparisonTitle}>Category Performance</h4>
        <div style={styles.comparisonGrid}>
          <div style={styles.comparisonCard}>
            <div style={styles.comparisonLabel}>vs. {laptop.category} Average</div>
            <div style={styles.comparisonBar}>
              <div 
                style={{
                  ...styles.comparisonFill,
                  width: `${Math.min(100, (laptop.score / 85) * 100)}%`,
                  background: laptop.score >= 85 ? '#16a34a' : '#f59e0b'
                }}
              />
            </div>
            <div style={styles.comparisonValue}>
              {laptop.score >= 85 ? 'Above Average' : 'Average'}
            </div>
          </div>
          
          <div style={styles.comparisonCard}>
            <div style={styles.comparisonLabel}>Price Competitiveness</div>
            <div style={styles.comparisonBar}>
              <div 
                style={{
                  ...styles.comparisonFill,
                  width: `${Math.min(100, 100 - ((laptop.price - 500) / 30))}%`,
                  background: laptop.price <= 1500 ? '#16a34a' : '#2563eb'
                }}
              />
            </div>
            <div style={styles.comparisonValue}>
              {laptop.price <= 1500 ? 'Competitive' : 'Premium'}
            </div>
          </div>
        </div>
      </div>

      {/* Strengths & Weaknesses */}
      <div style={styles.analysis}>
        <div style={styles.analysisSection}>
          <h4 style={styles.analysisTitle}>
            <span style={styles.strengthBadge}>✓</span>
            Key Strengths
          </h4>
          <ul style={styles.analysisList}>
            {scores.filter(s => s.score >= 85).map((s, i) => (
              <li key={i} style={styles.analysisItem}>
                <span style={{...styles.bullet, background: '#16a34a'}} />
                {s.label}: {getScoreLabel(s.score)}
              </li>
            ))}
          </ul>
        </div>
        
        <div style={styles.analysisSection}>
          <h4 style={styles.analysisTitle}>
            <span style={styles.weaknessBadge}>!</span>
            Areas to Consider
          </h4>
          <ul style={styles.analysisList}>
            {scores.filter(s => s.score < 75).map((s, i) => (
              <li key={i} style={styles.analysisItem}>
                <span style={{...styles.bullet, background: '#f59e0b'}} />
                {s.label}: {getScoreLabel(s.score)}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: {
    background: '#fff',
    border: '1px solid #e5e7eb',
    borderRadius: '16px',
    padding: '32px'
  },
  header: {
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
    marginBottom: '32px',
    paddingBottom: '24px',
    borderBottom: '2px solid #f3f4f6'
  },
  title: {
    fontSize: '24px',
    fontWeight: '800',
    color: '#1f2937',
    marginBottom: '4px'
  },
  subtitle: {
    fontSize: '14px',
    color: '#6b7280'
  },
  overallScore: {
    display: 'flex',
    alignItems: 'center',
    gap: '24px',
    padding: '24px',
    background: '#f9fafb',
    borderRadius: '12px',
    marginBottom: '32px'
  },
  scoreCircle: {
    width: '100px',
    height: '100px',
    borderRadius: '50%',
    border: '6px solid #2563eb',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    background: '#fff'
  },
  scoreNumber: {
    fontSize: '32px',
    fontWeight: '800',
    color: '#2563eb'
  },
  scoreMax: {
    fontSize: '12px',
    color: '#9ca3af',
    fontWeight: '600'
  },
  overallInfo: {
    flex: 1
  },
  overallLabel: {
    fontSize: '16px',
    color: '#6b7280',
    marginBottom: '8px',
    fontWeight: '500'
  },
  overallRating: {
    fontSize: '28px',
    fontWeight: '800'
  },
  breakdown: {
    display: 'flex',
    flexDirection: 'column',
    gap: '24px',
    marginBottom: '32px'
  },
  scoreItem: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px'
  },
  scoreHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: '16px'
  },
  scoreLabel: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    flex: 1
  },
  iconContainer: {
    width: '40px',
    height: '40px',
    borderRadius: '10px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0
  },
  labelText: {
    fontSize: '15px',
    fontWeight: '700',
    color: '#1f2937',
    marginBottom: '2px'
  },
  description: {
    fontSize: '12px',
    color: '#6b7280',
    lineHeight: '1.4'
  },
  scoreValue: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-end',
    gap: '2px'
  },
  progressBar: {
    width: '100%',
    height: '14px',
    background: '#f3f4f6',
    borderRadius: '7px',
    overflow: 'hidden',
    position: 'relative'
  },
  progressFill: {
    height: '100%',
    borderRadius: '7px',
    transition: 'width 0.8s ease',
    position: 'relative'
  },
  progressGlow: {
    position: 'absolute',
    top: 0,
    right: 0,
    width: '30px',
    height: '100%',
    background: 'linear-gradient(to right, transparent, rgba(255,255,255,0.3))',
    animation: 'shimmer 2s infinite'
  },
  comparison: {
    padding: '24px',
    background: '#f9fafb',
    borderRadius: '12px',
    marginBottom: '24px'
  },
  comparisonTitle: {
    fontSize: '16px',
    fontWeight: '700',
    color: '#1f2937',
    marginBottom: '16px'
  },
  comparisonGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '16px'
  },
  comparisonCard: {
    background: '#fff',
    padding: '16px',
    borderRadius: '10px',
    border: '1px solid #e5e7eb'
  },
  comparisonLabel: {
    fontSize: '13px',
    color: '#6b7280',
    marginBottom: '8px',
    fontWeight: '600'
  },
  comparisonBar: {
    width: '100%',
    height: '8px',
    background: '#f3f4f6',
    borderRadius: '4px',
    overflow: 'hidden',
    marginBottom: '8px'
  },
  comparisonFill: {
    height: '100%',
    borderRadius: '4px',
    transition: 'width 0.8s ease'
  },
  comparisonValue: {
    fontSize: '14px',
    fontWeight: '700',
    color: '#1f2937'
  },
  analysis: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '24px'
  },
  analysisSection: {
    padding: '20px',
    background: '#f9fafb',
    borderRadius: '12px',
    border: '1px solid #e5e7eb'
  },
  analysisTitle: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    fontSize: '16px',
    fontWeight: '700',
    color: '#1f2937',
    marginBottom: '16px'
  },
  strengthBadge: {
    width: '24px',
    height: '24px',
    background: '#dcfce7',
    color: '#16a34a',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '14px',
    fontWeight: '800'
  },
  weaknessBadge: {
    width: '24px',
    height: '24px',
    background: '#fef3c7',
    color: '#f59e0b',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '14px',
    fontWeight: '800'
  },
  analysisList: {
    listStyle: 'none',
    padding: 0,
    margin: 0,
    display: 'flex',
    flexDirection: 'column',
    gap: '12px'
  },
  analysisItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    fontSize: '14px',
    color: '#374151',
    fontWeight: '500'
  },
  bullet: {
    width: '8px',
    height: '8px',
    borderRadius: '50%',
    flexShrink: 0
  }
};

export default ScoreBreakdown;