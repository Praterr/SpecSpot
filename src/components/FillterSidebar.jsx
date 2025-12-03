// src/components/FilterSidebar.jsx
import React from 'react';
import { X, RotateCcw } from 'lucide-react';
import { categories, brands } from '../data/laptops';

const FilterSidebar = ({
  selectedCategory,
  setSelectedCategory,
  selectedBrand,
  setSelectedBrand,
  priceRange,
  setPriceRange,
  minRam,
  setMinRam,
  minStorage,
  setMinStorage,
  onReset,
  onClose
}) => {
  return (
    <div style={styles.sidebar}>
      <div style={styles.header}>
        <h3 style={styles.title}>Filters</h3>
        <div style={styles.headerButtons}>
          <button style={styles.resetButton} onClick={onReset}>
            <RotateCcw size={16} />
            Reset
          </button>
          {onClose && (
            <button style={styles.closeButton} onClick={onClose}>
              <X size={20} />
            </button>
          )}
        </div>
      </div>

      <div style={styles.filterSection}>
        <label style={styles.label}>Category</label>
        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          style={styles.select}
        >
          {categories.map(cat => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>
      </div>

      <div style={styles.filterSection}>
        <label style={styles.label}>Brand</label>
        <select
          value={selectedBrand}
          onChange={(e) => setSelectedBrand(e.target.value)}
          style={styles.select}
        >
          {brands.map(brand => (
            <option key={brand} value={brand}>{brand}</option>
          ))}
        </select>
      </div>

      <div style={styles.filterSection}>
        <label style={styles.label}>
          Price Range: ${priceRange[0]} - ${priceRange[1]}
        </label>
        <div style={styles.rangeContainer}>
          <input
            type="range"
            min="0"
            max="5000"
            step="100"
            value={priceRange[0]}
            onChange={(e) => setPriceRange([parseInt(e.target.value), priceRange[1]])}
            style={styles.range}
          />
          <input
            type="range"
            min="0"
            max="5000"
            step="100"
            value={priceRange[1]}
            onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
            style={styles.range}
          />
        </div>
        <div style={styles.rangeLabels}>
          <span style={styles.rangeLabel}>Min: ${priceRange[0]}</span>
          <span style={styles.rangeLabel}>Max: ${priceRange[1]}</span>
        </div>
      </div>

      <div style={styles.filterSection}>
        <label style={styles.label}>Minimum RAM</label>
        <div style={styles.buttonGroup}>
          {[0, 8, 16, 32].map(ram => (
            <button
              key={ram}
              onClick={() => setMinRam(ram)}
              style={{
                ...styles.optionButton,
                ...(minRam === ram ? styles.optionButtonActive : {})
              }}
            >
              {ram === 0 ? 'Any' : `${ram}GB`}
            </button>
          ))}
        </div>
      </div>

      <div style={styles.filterSection}>
        <label style={styles.label}>Minimum Storage</label>
        <div style={styles.buttonGroup}>
          {[0, 256, 512, 1024].map(storage => (
            <button
              key={storage}
              onClick={() => setMinStorage && setMinStorage(storage)}
              style={{
                ...styles.optionButton,
                ...(minStorage === storage ? styles.optionButtonActive : {})
              }}
            >
              {storage === 0 ? 'Any' : `${storage}GB`}
            </button>
          ))}
        </div>
      </div>

      <div style={styles.filterSection}>
        <label style={styles.label}>Display Type</label>
        <div style={styles.checkboxGroup}>
          <label style={styles.checkboxLabel}>
            <input type="checkbox" style={styles.checkbox} />
            <span>OLED</span>
          </label>
          <label style={styles.checkboxLabel}>
            <input type="checkbox" style={styles.checkbox} />
            <span>IPS</span>
          </label>
          <label style={styles.checkboxLabel}>
            <input type="checkbox" style={styles.checkbox} />
            <span>120Hz+</span>
          </label>
        </div>
      </div>

      <div style={styles.filterSection}>
        <label style={styles.label}>Weight</label>
        <div style={styles.buttonGroup}>
          {['Any', 'Under 1.5kg', 'Under 2kg', 'Under 3kg'].map((option, index) => (
            <button
              key={option}
              style={styles.optionButton}
            >
              {option}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

const styles = {
  sidebar: {
    background: '#fff',
    border: '1px solid #e5e7eb',
    borderRadius: '12px',
    padding: '24px',
    height: 'fit-content',
    position: 'sticky',
    top: '90px'
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '24px',
    paddingBottom: '16px',
    borderBottom: '1px solid #e5e7eb'
  },
  title: {
    fontSize: '20px',
    fontWeight: '700',
    color: '#1f2937'
  },
  headerButtons: {
    display: 'flex',
    gap: '8px'
  },
  resetButton: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    padding: '8px 12px',
    background: '#f3f4f6',
    border: 'none',
    borderRadius: '8px',
    fontSize: '14px',
    fontWeight: '500',
    cursor: 'pointer',
    color: '#6b7280',
    fontFamily: 'inherit',
    transition: 'background 0.2s'
  },
  closeButton: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '8px',
    background: 'transparent',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    color: '#6b7280',
    transition: 'background 0.2s'
  },
  filterSection: {
    marginBottom: '24px'
  },
  label: {
    display: 'block',
    fontSize: '14px',
    fontWeight: '600',
    color: '#374151',
    marginBottom: '8px'
  },
  select: {
    width: '100%',
    padding: '10px 12px',
    border: '1px solid #d1d5db',
    borderRadius: '8px',
    fontSize: '14px',
    fontFamily: 'inherit',
    background: '#fff',
    cursor: 'pointer',
    outline: 'none'
  },
  rangeContainer: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
    marginBottom: '8px'
  },
  range: {
    width: '100%',
    cursor: 'pointer'
  },
  rangeLabels: {
    display: 'flex',
    justifyContent: 'space-between'
  },
  rangeLabel: {
    fontSize: '12px',
    color: '#6b7280',
    fontWeight: '500'
  },
  buttonGroup: {
    display: 'grid',
    gridTemplateColumns: 'repeat(2, 1fr)',
    gap: '8px'
  },
  optionButton: {
    padding: '10px',
    background: '#f9fafb',
    border: '1px solid #e5e7eb',
    borderRadius: '8px',
    fontSize: '14px',
    fontWeight: '500',
    cursor: 'pointer',
    color: '#4b5563',
    fontFamily: 'inherit',
    transition: 'all 0.2s'
  },
  optionButtonActive: {
    background: '#2563eb',
    color: '#fff',
    borderColor: '#2563eb'
  },
  checkboxGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px'
  },
  checkboxLabel: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    cursor: 'pointer',
    fontSize: '14px',
    color: '#374151'
  },
  checkbox: {
    width: '16px',
    height: '16px',
    cursor: 'pointer'
  }
};

export default FilterSidebar;