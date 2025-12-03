// src/pages/Compare.jsx - ULTIMATE VERSION
import React, { useState } from 'react';
import { X, ArrowLeft, Zap, Trophy, Star, Award, Sparkles } from 'lucide-react';

const Compare = ({ compareList, removeFromCompare, navigate, userBudget, darkMode }) => {
  const [showComparison, setShowComparison] = useState(false);
  const [showWinner, setShowWinner] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);

  const specs = [
    { label: 'Processor', key: 'processor' },
    { label: 'GPU', key: 'gpu' },
    { label: 'RAM', key: 'ram', format: (val) => `${val}GB` },
    { label: 'Storage', key: 'storage', format: (val) => `${val}GB SSD` },
    { label: 'Display', key: 'display' },
    { label: 'Resolution', key: 'resolution' },
    { label: 'Refresh Rate', key: 'refreshRate', format: (val) => `${val}Hz` },
    { label: 'Battery Life', key: 'battery', format: (val) => `${val} hours` },
    { label: 'Weight', key: 'weight', format: (val) => `${val}kg` },
    { label: 'Price', key: 'price', format: (val) => `$${val.toLocaleString()}` }
  ];

  const getWinner = (spec) => {
    if (compareList.length !== 2) return null;
    const numericSpecs = ['ram', 'storage', 'refreshRate', 'battery', 'score'];
    const reverseSpecs = ['weight', 'price'];
    
    if (numericSpecs.includes(spec)) {
      return compareList[0][spec] > compareList[1][spec] ? 0 : 1;
    } else if (reverseSpecs.includes(spec)) {
      return compareList[0][spec] < compareList[1][spec] ? 0 : 1;
    }
    return null;
  };

  const getOverallWinner = () => {
    if (compareList.length !== 2) return null;
    return compareList[0].score >= compareList[1].score ? compareList[0] : compareList[1];
  };

  const handleRevealWinner = () => {
    setIsAnimating(true);
    setTimeout(() => {
      setShowWinner(true);
      setIsAnimating(false);
    }, 2000);
  };

  const isInBudget = (price) => {
    if (!userBudget || userBudget === 0) return true;
    return price <= userBudget;
  };

  const currentStyles = darkMode ? darkStyles : styles;

  return (
    <div style={currentStyles.container}>
      <button style={currentStyles.backButton} onClick={() => navigate('browse')}>
        <ArrowLeft size={18} />
        Back to Browse
      </button>

      <div style={currentStyles.header}>
        <h1 style={currentStyles.title}>Compare Laptops</h1>
        <p style={currentStyles.subtitle}>
          {compareList.length === 2 ? 'Ready to compare!' : `Select ${2 - compareList.length} more laptop${compareList.length === 1 ? '' : 's'}`}
        </p>
      </div>

      {/* Selected Laptops Display */}
      <div style={currentStyles.selectedContainer}>
        {[0, 1].map((index) => (
          <div key={index} style={currentStyles.selectedCard}>
            {compareList[index] ? (
              <>
                <button
                  style={currentStyles.removeBtn}
                  onClick={() => removeFromCompare(compareList[index].id)}
                >
                  <X size={18} />
                </button>
                <img
                  src={compareList[index].image}
                  alt={compareList[index].name}
                  style={currentStyles.selectedImage}
                />
                <div style={currentStyles.selectedInfo}>
                  <h3 style={currentStyles.selectedName}>{compareList[index].name}</h3>
                  <p style={currentStyles.selectedBrand}>{compareList[index].brand}</p>
                  <div style={{
                    ...currentStyles.selectedPrice,
                    color: isInBudget(compareList[index].price) ? '#16a34a' : '#ef4444'
                  }}>
                    ${compareList[index].price.toLocaleString()}
                    {!isInBudget(compareList[index].price) && (
                      <span style={currentStyles.budgetWarning}> Over Budget</span>
                    )}
                  </div>
                  {userBudget && userBudget > 0 && (
                    <div style={currentStyles.scoreDisplay}>
                      <Star size={16} fill="#fbbf24" color="#fbbf24" />
                      Score: {compareList[index].score}
                    </div>
                  )}
                </div>
              </>
            ) : (
              <div style={currentStyles.emptySlot}>
                <div style={currentStyles.plusIcon}>+</div>
                <p style={currentStyles.emptyText}>Select Laptop {index + 1}</p>
                <button style={currentStyles.selectBtn} onClick={() => navigate('browse')}>
                  Browse Laptops
                </button>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Compare Button */}
      {compareList.length === 2 && !showComparison && (
        <div style={currentStyles.compareButtonContainer}>
          <button
            style={currentStyles.compareButton}
            onClick={() => setShowComparison(true)}
          >
            Compare Specifications
          </button>
        </div>
      )}

      {/* Comparison Table */}
      {showComparison && compareList.length === 2 && (
        <div style={currentStyles.comparisonSection}>
          <div style={currentStyles.comparisonHeader}>
            <h2 style={currentStyles.comparisonTitle}>Detailed Comparison</h2>
            <button
              style={currentStyles.hideButton}
              onClick={() => setShowComparison(false)}
            >
              Hide Comparison
            </button>
          </div>

          <div style={currentStyles.comparisonTable}>
            <div style={currentStyles.tableHeader}>
              <div style={currentStyles.specColumn}>Specification</div>
              <div style={currentStyles.valueColumn}>{compareList[0].name}</div>
              <div style={currentStyles.valueColumn}>{compareList[1].name}</div>
            </div>

            {specs.map((spec) => {
              const winner = getWinner(spec.key);
              return (
                <div key={spec.key} style={currentStyles.tableRow}>
                  <div style={currentStyles.specCell}>{spec.label}</div>
                  <div style={{
                    ...currentStyles.valueCell,
                    ...(winner === 0 ? currentStyles.winnerCell : {})
                  }}>
                    <span>
                      {spec.format
                        ? spec.format(compareList[0][spec.key])
                        : compareList[0][spec.key]}
                    </span>
                    {winner === 0 && <Award size={16} color="#16a34a" />}
                  </div>
                  <div style={{
                    ...currentStyles.valueCell,
                    ...(winner === 1 ? currentStyles.winnerCell : {})
                  }}>
                    <span>
                      {spec.format
                        ? spec.format(compareList[1][spec.key])
                        : compareList[1][spec.key]}
                    </span>
                    {winner === 1 && <Award size={16} color="#16a34a" />}
                  </div>
                </div>
              );
            })}

            {userBudget && userBudget > 0 && (
              <div style={currentStyles.tableRow}>
                <div style={currentStyles.specCell}>Overall Score</div>
                <div style={{
                  ...currentStyles.valueCell,
                  ...(compareList[0].score >= compareList[1].score ? currentStyles.winnerCell : {})
                }}>
                  <span>{compareList[0].score}/100</span>
                  {compareList[0].score >= compareList[1].score && <Award size={16} color="#16a34a" />}
                </div>
                <div style={{
                  ...currentStyles.valueCell,
                  ...(compareList[1].score >= compareList[0].score ? currentStyles.winnerCell : {})
                }}>
                  <span>{compareList[1].score}/100</span>
                  {compareList[1].score >= compareList[0].score && <Award size={16} color="#16a34a" />}
                </div>
              </div>
            )}
          </div>

          {/* Winner Reveal Button */}
          {userBudget && userBudget > 0 && !showWinner && (
            <div style={currentStyles.winnerButtonContainer}>
              <button
                style={currentStyles.winnerButton}
                onClick={handleRevealWinner}
                disabled={isAnimating}
              >
                {isAnimating ? 'Calculating...' : "Who's The Winner?"}
              </button>
            </div>
          )}

          {/* Winner Animation */}
          {isAnimating && (
            <div style={currentStyles.animationOverlay}>
              <div style={currentStyles.animationContent}>
                <div style={currentStyles.spinner} />
                <p style={currentStyles.animationText}>Analyzing specifications...</p>
              </div>
            </div>
          )}

          {/* Winner Reveal */}
        {/* Winner Reveal + CONFETTI EXPLOSION */}
{showWinner && userBudget && userBudget > 0 && (
  <div style={currentStyles.winnerReveal}>

    {/* 🔥 CONFETTI BURST */}
    <div style={currentStyles.confettiContainer}>
      {Array.from({ length: 60 }).map((_, i) => (
        <div
          key={i}
          style={{
            ...currentStyles.confetti,
            left: `${Math.random() * 100}%`,
            backgroundColor: 
              ['#ff477e', '#ffd60a', '#00bbf9', '#8eecf5', '#caffbf'][Math.floor(Math.random() * 5)],
            animationDelay: `${Math.random() * 0.3}s`,
            transform: `rotate(${Math.random() * 360}deg)`
          }}
        />
      ))}
    </div>

    {/* Winner Card */}
    <div style={currentStyles.winnerCard}>
      <div style={currentStyles.winnerBadge}>
        <Trophy size={40} color="#fbbf24" />
        <span style={currentStyles.winnerBadgeText}>WINNER</span>
      </div>

      <img
        src={getOverallWinner().image}
        alt={getOverallWinner().name}
        style={currentStyles.winnerImage}
      />

      <h2 style={currentStyles.winnerName}>{getOverallWinner().name}</h2>
      <p style={currentStyles.winnerBrand}>{getOverallWinner().brand}</p>

      <div style={currentStyles.winnerScore}>
        <Star size={32} fill="#fbbf24" color="#fbbf24" />
        <span style={currentStyles.winnerScoreText}>{getOverallWinner().score}/100</span>
      </div>

      <p style={currentStyles.winnerReason}>
        Winner based on performance, specs & price value 🎯
      </p>

      <button
        style={currentStyles.closeWinnerButton}
        onClick={() => setShowWinner(false)}
      >
        Close
      </button>
    </div>
  </div>
)}

        </div>
      )}

      {/* Empty State */}
      {compareList.length === 0 && (
        <div style={currentStyles.emptyState}>
          <Zap size={64} color="#d1d5db" />
          <h3 style={currentStyles.emptyTitle}>No Laptops Selected</h3>
          <p style={currentStyles.emptyDesc}>
            Go to Browse page and add laptops to compare
          </p>
          <button style={currentStyles.browseButton} onClick={() => navigate('browse')}>
            Browse Laptops
          </button>
        </div>
      )}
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
  backButton: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    padding: '10px 20px',
    background: '#fff',
    border: '1px solid #e5e7eb',
    borderRadius: '10px',
    fontSize: '15px',
    fontWeight: '500',
    cursor: 'pointer',
    marginBottom: '24px',
    fontFamily: 'inherit',
    color: '#374151'
  },
  header: {
    textAlign: 'center',
    marginBottom: '40px'
  },
  title: {
    fontSize: '36px',
    fontWeight: '800',
    color: '#1f2937',
    marginBottom: '8px'
  },
  subtitle: {
    fontSize: '16px',
    color: '#6b7280'
  },
  selectedContainer: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
    gap: '24px',
    marginBottom: '40px'
  },
  selectedCard: {
    position: 'relative',
    background: '#fff',
    border: '2px solid #e5e7eb',
    borderRadius: '16px',
    overflow: 'hidden',
    minHeight: '450px'
  },
  removeBtn: {
    position: 'absolute',
    top: '12px',
    right: '12px',
    background: '#fff',
    border: 'none',
    borderRadius: '50%',
    width: '36px',
    height: '36px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    zIndex: 10
  },
  selectedImage: {
    width: '100%',
    height: '300px',
    objectFit: 'cover'
  },
  selectedInfo: {
    padding: '24px',
    textAlign: 'center'
  },
  selectedName: {
    fontSize: '22px',
    fontWeight: '700',
    color: '#1f2937',
    marginBottom: '8px'
  },
  selectedBrand: {
    fontSize: '14px',
    color: '#6b7280',
    marginBottom: '12px'
  },
  selectedPrice: {
    fontSize: '28px',
    fontWeight: '800',
    marginBottom: '8px'
  },
  budgetWarning: {
    fontSize: '12px',
    fontWeight: '600'
  },
  scoreDisplay: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px',
    fontSize: '16px',
    fontWeight: '700',
    color: '#1f2937',
    marginTop: '12px'
  },
  emptySlot: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: '450px',
    padding: '40px'
  },
  plusIcon: {
    fontSize: '64px',
    color: '#d1d5db',
    marginBottom: '16px'
  },
  emptyText: {
    fontSize: '18px',
    color: '#9ca3af',
    marginBottom: '24px'
  },
  selectBtn: {
    padding: '12px 24px',
    background: '#2563eb',
    color: '#fff',
    border: 'none',
    borderRadius: '10px',
    fontSize: '15px',
    fontWeight: '600',
    cursor: 'pointer',
    fontFamily: 'inherit'
  },
  compareButtonContainer: {
    display: 'flex',
    justifyContent: 'center',
    marginBottom: '40px'
  },
  compareButton: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    padding: '18px 48px',
    background: 'rgba(146, 115, 209, 0.59)',
    color: '#fff',
    border: 'none',
    fontSize: '20px',
    fontWeight: '700',
    cursor: 'pointer',
    fontFamily: 'inherit',
    transition: 'transform 0.2s'
  },
  comparisonSection: {
    background: '#fff',
    border: '1px solid #e5e7eb',
    borderRadius: '16px',
    padding: '32px',
    marginTop: '40px'
  },
  comparisonHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '24px'
  },
  comparisonTitle: {
    fontSize: '24px',
    fontWeight: '700',
    color: '#1f2937'
  },
  hideButton: {
    padding: '10px 20px',
    background: '#f3f4f6',
    border: 'none',
    borderRadius: '8px',
    fontSize: '14px',
    fontWeight: '600',
    cursor: 'pointer',
    fontFamily: 'inherit',
    color: '#6b7280'
  },
  comparisonTable: {
    border: '1px solid #e5e7eb',
    borderRadius: '12px',
    overflow: 'hidden'
  },
  tableHeader: {
    display: 'grid',
    gridTemplateColumns: '200px 1fr 1fr',
    gap: '1px',
    background: '#f9fafb',
    fontWeight: '700'
  },
  specColumn: {
    padding: '16px',
    fontSize: '14px',
    color: '#374151',
    borderRight: '1px solid #e5e7eb'
  },
  valueColumn: {
    padding: '16px',
    fontSize: '14px',
    color: '#374151',
    textAlign: 'center',
    borderRight: '1px solid #e5e7eb'
  },
  tableRow: {
    display: 'grid',
    gridTemplateColumns: '200px 1fr 1fr',
    gap: '1px',
    borderTop: '1px solid #e5e7eb'
  },
  specCell: {
    padding: '16px',
    fontSize: '14px',
    color: '#4b5563',
    fontWeight: '600',
    background: '#fff',
    borderRight: '1px solid #e5e7eb'
  },
  valueCell: {
    padding: '16px',
    fontSize: '14px',
    color: '#1f2937',
    fontWeight: '500',
    background: '#fff',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px',
    borderRight: '1px solid #e5e7eb'
  },
  winnerCell: {
    background: '#dcfce7',
    color: '#16a34a',
    fontWeight: '700'
  },
  winnerButtonContainer: {
    display: 'flex',
    justifyContent: 'center',
    marginTop: '40px'
  },
  winnerButton: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    padding: '18px 48px',
    background: 'rgba(146, 115, 209, 0.59)',
    color: '#fff',
    border: 'none',
    borderRadius: '12px',
    fontSize: '20px',
    fontWeight: '700',
    cursor: 'pointer',
    fontFamily: 'inherit',
    transition: 'transform 0.2s'
  },
  animationOverlay: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: 'rgba(0, 0, 0, 0.8)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1000
  },
  animationContent: {
    textAlign: 'center'
  },
  spinner: {
    width: '80px',
    height: '80px',
    border: '8px solid #374151',
    borderTop: '8px solid #fbbf24',
    borderRadius: '50%',
    margin: '0 auto 24px',
    animation: 'spin 1s linear infinite'
  },
  animationText: {
    fontSize: '20px',
    color: '#fff',
    fontWeight: '600'
  },
  winnerReveal: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: 'rgba(0, 0, 0, 0.9)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1001,
    animation: 'fadeIn 0.5s ease'
  },
  winnerCard: {
    background: '#fff',
    borderRadius: '24px',
    padding: '48px',
    maxWidth: '500px',
    textAlign: 'center',
    animation: 'slideUp 0.6s ease'
  },
  winnerBadge: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '12px',
    marginBottom: '24px'
  },
  winnerBadgeText: {
    fontSize: '32px',
    fontWeight: '800',
    color: '#fbbf24',
    textShadow: '2px 2px 4px rgba(0,0,0,0.2)'
  },
  winnerImage: {
    width: '100%',
    height: '300px',
    objectFit: 'cover',
    borderRadius: '16px',
    marginBottom: '24px'
  },
  winnerName: {
    fontSize: '32px',
    fontWeight: '800',
    color: '#1f2937',
    marginBottom: '8px'
  },
  winnerBrand: {
    fontSize: '18px',
    color: '#6b7280',
    marginBottom: '24px'
  },
  winnerScore: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '16px',
    marginBottom: '24px'
  },
  winnerScoreText: {
    fontSize: '48px',
    fontWeight: '800',
    color: '#2563eb'
  },
  winnerReason: {
    fontSize: '14px',
    color: '#6b7280',
    lineHeight: '1.6',
    marginBottom: '32px'
  },
  closeWinnerButton: {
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
  emptyState: {
    textAlign: 'center',
    padding: '80px 20px'
  },
  emptyTitle: {
    fontSize: '24px',
    fontWeight: '700',
    color: '#1f2937',
    margin: '24px 0 12px'
  },
  emptyDesc: {
    fontSize: '16px',
    color: '#6b7280',
    marginBottom: '32px'
  },
  browseButton: {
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
  confettiContainer: {
  position: "absolute",
  top: 0, left: 0,
  width: "100%",
  height: "100%",
  overflow: "hidden",
  pointerEvents: "none",
  zIndex: 2000
},
confetti: {
  position: "absolute",
  width: "10px",
  height: "18px",
  borderRadius: "4px",
  opacity: 0,
  animation: "confettiFall 1.4s ease-out forwards"
}

};

const darkStyles = {
  ...styles,
  title: {
    ...styles.title,
    color: '#e5e7eb'
  },
  subtitle: {
    ...styles.subtitle,
    color: '#9ca3af'
  }
};

export default Compare;