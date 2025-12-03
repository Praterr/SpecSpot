// src/pages/Rankings.jsx
import React, { useState } from 'react';
import { Trophy, Medal, Award, Star, TrendingUp, Zap } from 'lucide-react';
import { laptopsData, categories } from '../data/laptops';

const Rankings = ({ navigate }) => {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredLaptops = selectedCategory === 'All'
    ? laptopsData
    : laptopsData.filter(l => l.category === selectedCategory);

  const rankedLaptops = [...filteredLaptops].sort((a, b) => b.score - a.score);

  const getMedalIcon = (rank) => {
    if (rank === 1) return <Trophy size={24} color="#fbbf24" />;
    if (rank === 2) return <Medal size={24} color="#d1d5db" />;
    if (rank === 3) return <Award size={24} color="#f97316" />;
    return null;
  };

  const getMedalColor = (rank) => {
    if (rank === 1) return '#fef3c7';
    if (rank === 2) return '#f3f4f6';
    if (rank === 3) return '#fed7aa';
    return '#fff';
  };

  const getScoreColor = (score) => {
    if (score >= 90) return '#16a34a';
    if (score >= 80) return '#2563eb';
    if (score >= 70) return '#f59e0b';
    return '#6b7280';
  };

  const getScoreLabel = (score) => {
    if (score >= 90) return 'Excellent';
    if (score >= 80) return 'Great';
    if (score >= 70) return 'Good';
    return 'Average';
  };

  return (
   
    <div>
      {/* Category Filter */}
      <div style={styles.filterSection}>
        <label style={styles.filterLabel}>Filter by Category:</label>
        <div style={styles.categoryButtons}>
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              style={{
                ...styles.categoryButton,
                ...(selectedCategory === cat ? styles.categoryButtonActive : {})
              }}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Top 3 Podium */}
      {selectedCategory === 'All' && rankedLaptops.length >= 3 && (
        <div style={styles.podium}>
          {/* 2nd Place */}
          <div style={styles.podiumItem}>
            <div style={{...styles.podiumCard, ...styles.secondPlace}}>
              <div style={styles.podiumRank}>
                <Medal size={32} color="#d1d5db" />
              </div>
              <img
                src={rankedLaptops[1].image}
                alt={rankedLaptops[1].name}
                style={styles.podiumImage}
              />
              <div style={styles.podiumContent}>
                <h3 style={styles.podiumName}>{rankedLaptops[1].name}</h3>
                <p style={styles.podiumBrand}>{rankedLaptops[1].brand}</p>
                <div style={styles.podiumScore}>
                  <Star size={20} fill="#fbbf24" color="#fbbf24" />
                  {rankedLaptops[1].score}
                </div>
              </div>
            </div>
            <div style={styles.podiumHeight2} />
          </div>

          {/* 1st Place */}
          <div style={styles.podiumItem}>
            <div style={{...styles.podiumCard, ...styles.firstPlace}}>
              <div style={styles.podiumRank}>
                <Trophy size={36} color="#fbbf24" />
              </div>
              <img
                src={rankedLaptops[0].image}
                alt={rankedLaptops[0].name}
                style={styles.podiumImage}
              />
              <div style={styles.podiumContent}>
                <h3 style={styles.podiumName}>{rankedLaptops[0].name}</h3>
                <p style={styles.podiumBrand}>{rankedLaptops[0].brand}</p>
                <div style={styles.podiumScore}>
                  <Star size={20} fill="#fbbf24" color="#fbbf24" />
                  {rankedLaptops[0].score}
                </div>
              </div>
            </div>
            <div style={styles.podiumHeight1} />
          </div>

          {/* 3rd Place */}
          <div style={styles.podiumItem}>
            <div style={{...styles.podiumCard, ...styles.thirdPlace}}>
              <div style={styles.podiumRank}>
                <Award size={28} color="#f97316" />
              </div>
              <img
                src={rankedLaptops[2].image}
                alt={rankedLaptops[2].name}
                style={styles.podiumImage}
              />
              <div style={styles.podiumContent}>
                <h3 style={styles.podiumName}>{rankedLaptops[2].name}</h3>
                <p style={styles.podiumBrand}>{rankedLaptops[2].brand}</p>
                <div style={styles.podiumScore}>
                  <Star size={20} fill="#fbbf24" color="#fbbf24" />
                  {rankedLaptops[2].score}
                </div>
              </div>
            </div>
            <div style={styles.podiumHeight3} />
          </div>
        </div>
      )}

      {/* Full Rankings List */}
      <div style={styles.rankingsList}>
        <h2 style={styles.listTitle}>Complete Rankings</h2>
        
        {rankedLaptops.map((laptop, index) => {
          const rank = index + 1;
          return (
            <div
              key={laptop.id}
              style={{
                ...styles.rankingCard,
                background: getMedalColor(rank)
              }}
              onClick={() => navigate('detail', laptop.id)}
            >
              <div style={styles.rankSection}>
                <div style={styles.rankNumber}>
                  {rank <= 3 ? getMedalIcon(rank) : `#${rank}`}
                </div>
              </div>

              <div style={styles.imageSection}>
                <img
                  src={laptop.image}
                  alt={laptop.name}
                  style={styles.rankingImage}
                />
              </div>

              <div style={styles.infoSection}>
                <h3 style={styles.rankingName}>{laptop.name}</h3>
                <p style={styles.rankingBrand}>{laptop.brand}</p>
                <div style={styles.rankingSpecs}>
                  <span style={styles.specPill}>{laptop.processor}</span>
                  <span style={styles.specPill}>{laptop.ram}GB RAM</span>
                  <span style={styles.specPill}>{laptop.category}</span>
                </div>
              </div>

              <div style={styles.scoreSection}>
                <div
                  style={{
                    ...styles.scoreCircle,
                    borderColor: getScoreColor(laptop.score)
                  }}
                >
                  <div
                    style={{
                      ...styles.scoreValue,
                      color: getScoreColor(laptop.score)
                    }}
                  >
                    {laptop.score}
                  </div>
                  <div style={styles.scoreMaxLabel}>/100</div>
                </div>
                <div
                  style={{
                    ...styles.scoreRating,
                    color: getScoreColor(laptop.score)
                  }}
                >
                  {getScoreLabel(laptop.score)}
                </div>
              </div>

              <div style={styles.priceSection}>
                <div style={styles.priceLabel}>Price</div>
                <div style={styles.priceValue}>${laptop.price.toLocaleString()}</div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Score Legend */}
      <div style={styles.legend}>
        <h3 style={styles.legendTitle}>Scoring Guide</h3>
        <div style={styles.legendItems}>
          <div style={styles.legendItem}>
            <div style={{...styles.legendDot, background: '#16a34a'}} />
            <span>80-100: Legendary</span>
          </div>
          <div style={styles.legendItem}>
            <div style={{...styles.legendDot, background: '#2563eb'}} />
            <span>72-79: Epic</span>
          </div>
          <div style={styles.legendItem}>
            <div style={{...styles.legendDot, background: '#f59e0b'}} />
            <span>65-:71 Rare</span>
          </div>
          <div style={styles.legendItem}>
            <div style={{...styles.legendDot, background: '#6b7280'}} />
            <span>Below 64: Uncommon</span>
          </div>
        </div>
        <p style={styles.legendNote}>
          Scores are calculated based on performance, value, battery life, display quality, and build quality
        </p>
      </div>
    </div>
  );
};

const styles = {
  container: {
    maxWidth: '1400px',
    margin: '0 auto',
    padding: '40px 20px',
    minHeight: 'calc(100vh - 70px)'
  },
  header: {
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    padding: '60px 40px',
    borderRadius: '20px',
    marginBottom: '40px',
    color: '#fff'
  },
  headerContent: {
    display: 'flex',
    alignItems: 'center',
    gap: '20px'
  },
  title: {
    fontSize: '36px',
    fontWeight: '800',
    marginBottom: '8px'
  },
  subtitle: {
    fontSize: '16px',
    opacity: 0.9
  },
  filterSection: {
    padding:'40px',
    marginBottom: '40px'
  },
  filterLabel: {
    fontSize: '16px',
    fontWeight: '600',
    color: '#374151',
    marginBottom: '16px',
    display: 'block'
  },
  categoryButtons: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '12px'
  },
  categoryButton: {
    padding: '10px 20px',
    background: '#fff',
    border: '2px solid #e5e7eb',
    borderRadius: '10px',
    fontSize: '14px',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'all 0.2s',
    fontFamily: 'inherit',
    color: '#6b7280'
  },
  categoryButtonActive: {
    background: '#2563eb',
    color: '#fff',
    borderColor: '#2563eb'
  },
  podium: {
    display: 'flex',
    alignItems: 'flex-end',
    justifyContent: 'center',
    gap: '20px',
    marginBottom: '60px',
    flexWrap: 'wrap'
  },
  podiumItem: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center'
  },
  podiumCard: {
    background: '#fff',
    border: '2px solid #e5e7eb',
    borderRadius: '16px',
    padding: '20px',
    width: '240px',
    textAlign: 'center',
    position: 'relative'
  },
  firstPlace: {
    transform: 'scale(1.1)',
    boxShadow: '0 10px 30px rgba(37, 99, 235, 0.2)',
    borderColor: '#fbbf24'
  },
  secondPlace: {
    borderColor: '#d1d5db'
  },
  thirdPlace: {
    borderColor: '#f97316'
  },
  podiumRank: {
    marginBottom: '16px'
  },
  podiumImage: {
    width: '100%',
    height: '140px',
    objectFit: 'cover',
    borderRadius: '12px',
    marginBottom: '16px'
  },
  podiumContent: {},
  podiumName: {
    fontSize: '16px',
    fontWeight: '700',
    color: '#1f2937',
    marginBottom: '4px'
  },
  podiumBrand: {
    fontSize: '13px',
    color: '#6b7280',
    marginBottom: '12px'
  },
  podiumScore: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '6px',
    fontSize: '20px',
    fontWeight: '800',
    color: '#2563eb'
  },
  podiumHeight1: {
    width: '240px',
    height: '100px',
    background: 'linear-gradient(to top, #fbbf24, #f59e0b)',
    borderRadius: '8px 8px 0 0',
    marginTop: '12px'
  },
  podiumHeight2: {
    width: '240px',
    height: '70px',
    background: 'linear-gradient(to top, #d1d5db, #9ca3af)',
    borderRadius: '8px 8px 0 0',
    marginTop: '12px'
  },
  podiumHeight3: {
    width: '240px',
    height: '50px',
    background: 'linear-gradient(to top, #f97316, #ea580c)',
    borderRadius: '8px 8px 0 0',
    marginTop: '12px'
  },
  rankingsList: {
    marginTop: '60px'
  },
  listTitle: {
    fontSize: '28px',
    fontWeight: '800',
    color: '#1f2937',
    marginBottom: '24px'
  },
  rankingCard: {
    display: 'grid',
    gridTemplateColumns: '80px 120px 1fr auto auto',
    gap: '20px',
    alignItems: 'center',
    padding: '20px',
    marginBottom: '16px',
    background: '#fff',
    border: '1px solid #e5e7eb',
    borderRadius: '16px',
    cursor: 'pointer',
    transition: 'transform 0.2s, box-shadow 0.2s'
  },
  rankSection: {
    display: 'flex',
    justifyContent: 'center'
  },
  rankNumber: {
    fontSize: '24px',
    fontWeight: '800',
    color: '#1f2937',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
  },
  imageSection: {},
  rankingImage: {
    width: '100px',
    height: '80px',
    objectFit: 'cover',
    borderRadius: '12px'
  },
  infoSection: {
    flex: 1
  },
  rankingName: {
    fontSize: '18px',
    fontWeight: '700',
    color: '#1f2937',
    marginBottom: '4px'
  },
  rankingBrand: {
    fontSize: '14px',
    color: '#6b7280',
    marginBottom: '8px'
  },
  rankingSpecs: {
    display: 'flex',
    gap: '8px',
    flexWrap: 'wrap'
  },
  specPill: {
    background: '#f3f4f6',
    padding: '4px 10px',
    borderRadius: '6px',
    fontSize: '12px',
    color: '#4b5563',
    fontWeight: '500'
  },
  scoreSection: {
    textAlign: 'center'
  },
  scoreCircle: {
    width: '70px',
    height: '70px',
    borderRadius: '50%',
    border: '4px solid',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: '8px'
  },
  scoreValue: {
    fontSize: '24px',
    fontWeight: '800'
  },
  scoreMaxLabel: {
    fontSize: '10px',
    color: '#9ca3af',
    fontWeight: '600'
  },
  scoreRating: {
    fontSize: '13px',
    fontWeight: '700'
  },
  priceSection: {
    textAlign: 'right',
    paddingRight: '10px'
  },
  priceLabel: {
    fontSize: '12px',
    color: '#6b7280',
    marginBottom: '4px'
  },
  priceValue: {
    fontSize: '20px',
    fontWeight: '800',
    color: '#2563eb'
  },
  legend: {
    background: '#f9fafb',
    border: '1px solid #e5e7eb',
    borderRadius: '16px',
    padding: '32px',
    marginTop: '60px'
  },
  legendTitle: {
    fontSize: '20px',
    fontWeight: '700',
    color: '#1f2937',
    marginBottom: '20px'
  },
  legendItems: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '16px',
    marginBottom: '20px'
  },
  legendItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    fontSize: '15px',
    color: '#374151',
    fontWeight: '500'
  },
  legendDot: {
    width: '16px',
    height: '16px',
    borderRadius: '50%'
  },
  legendNote: {
    fontSize: '14px',
    color: '#6b7280',
    fontStyle: 'italic',
    lineHeight: '1.6'
  }
};

export default Rankings;