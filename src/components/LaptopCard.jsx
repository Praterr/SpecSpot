// src/components/LaptopCard.jsx
import React from 'react';
import { Star, Plus, Check } from 'lucide-react';

const LaptopCard = ({ laptop, onClick, onCompare, isInCompareList, compareDisabled }) => {
  return (
    <div style={styles.card} onClick={onClick}>
      <div style={styles.imageContainer}>
        <img src={laptop.image} alt={laptop.name} style={styles.image} />
        <div style={styles.scoreBadge}>
          <Star size={14} fill="#fbbf24" color="#fbbf24" />
          {laptop.score}
        </div>
      </div>

      <div style={styles.content}>
        <h3 style={styles.name}>{laptop.name}</h3>
        <p style={styles.brand}>{laptop.brand}</p>

        <div style={styles.specs}>
          <span style={styles.spec}>{laptop.processor}</span>
          <span style={styles.spec}>{laptop.ram}GB RAM</span>
          <span style={styles.spec}>{laptop.storage}GB SSD</span>
        </div>

        <div style={styles.footer}>
          <span style={styles.price}>${laptop.price.toLocaleString()}</span>
          
          {onCompare && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                onCompare(laptop);
              }}
              disabled={compareDisabled && !isInCompareList}
              style={{
                ...styles.compareButton,
                ...(isInCompareList ? styles.compareButtonActive : {}),
                ...(compareDisabled && !isInCompareList ? styles.compareButtonDisabled : {})
              }}
            >
              {isInCompareList ? (
                <>
                  <Check size={16} />
                  Added
                </>
              ) : (
                <>
                  <Plus size={16} />
                  Compare
                </>
              )}
            </button>
          )}
        </div>

        <div style={styles.category}>
          {laptop.category}
        </div>
      </div>
    </div>
  );
};

const styles = {
  card: {
    background: '#fff',
    border: '1px solid #e5e7eb',
    borderRadius: '12px',
    overflow: 'hidden',
    cursor: 'pointer',
    transition: 'transform 0.2s, box-shadow 0.2s',
    height: '100%',
    display: 'flex',
    flexDirection: 'column'
  },
  imageContainer: {
    position: 'relative',
    paddingTop: '60%',
    background: '#f3f4f6',
    overflow: 'hidden'
  },
  image: {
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
  content: {
    padding: '20px',
    flex: 1,
    display: 'flex',
    flexDirection: 'column'
  },
  name: {
    fontSize: '18px',
    fontWeight: '700',
    color: '#1f2937',
    marginBottom: '4px'
  },
  brand: {
    fontSize: '14px',
    color: '#6b7280',
    marginBottom: '12px'
  },
  specs: {
    display: 'flex',
    flexDirection: 'column',
    gap: '6px',
    marginBottom: '16px',
    flex: 1
  },
  spec: {
    fontSize: '13px',
    color: '#4b5563',
    background: '#f3f4f6',
    padding: '4px 10px',
    borderRadius: '6px',
    display: 'inline-block'
  },
  footer: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: '16px',
    borderTop: '1px solid #e5e7eb',
    marginBottom: '12px'
  },
  price: {
    fontSize: '20px',
    fontWeight: '800',
    color: '#2563eb'
  },
  compareButton: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    padding: '8px 16px',
    background: '#eff6ff',
    color: '#2563eb',
    border: 'none',
    borderRadius: '8px',
    fontSize: '14px',
    fontWeight: '600',
    cursor: 'pointer',
    fontFamily: 'inherit',
    transition: 'all 0.2s'
  },
  compareButtonActive: {
    background: '#dcfce7',
    color: '#16a34a'
  },
  compareButtonDisabled: {
    opacity: 0.5,
    cursor: 'not-allowed'
  },
  category: {
    background: '#eff6ff',
    color: '#2563eb',
    padding: '6px 12px',
    borderRadius: '6px',
    fontSize: '12px',
    fontWeight: '600',
    textAlign: 'center'
  }
};

export default LaptopCard;