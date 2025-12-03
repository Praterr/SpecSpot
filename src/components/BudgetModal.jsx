// src/components/BudgetModal.jsx
import React, { useState } from 'react';
import { X, DollarSign, Check } from 'lucide-react';

const BudgetModal = ({ currentBudget, onSetBudget, onClose }) => {
  const [budget, setBudget] = useState(currentBudget || 2000);

  const budgetPresets = [
    { value: 0, label: 'No Budget Limit' },
    { value: 1000, label: 'Under $1,000' },
    { value: 1500, label: 'Under $1,500' },
    { value: 2000, label: 'Under $2,000' },
    { value: 2500, label: 'Under $2,500' },
    { value: 3000, label: 'Under $3,000' },
    { value: 5000, label: 'Under $5,000' }
  ];

  return (
    <div style={styles.overlay} onClick={onClose}>
      <div style={styles.modal} onClick={(e) => e.stopPropagation()}>
        <button style={styles.closeButton} onClick={onClose}>
          <X size={24} />
        </button>

        <div style={styles.header}>
          <DollarSign size={40} color="#2563eb" />
          <h2 style={styles.title}>Set Your Budget</h2>
          <p style={styles.subtitle}>
            Set a budget to see scores and filter laptops within your price range
          </p>
        </div>

        <div style={styles.content}>
          <div style={styles.sliderContainer}>
            <label style={styles.label}>
              Budget: {budget === 0 ? 'No Limit' : `$${budget.toLocaleString()}`}
            </label>
            <input
              type="range"
              min="0"
              max="5000"
              step="100"
              value={budget}
              onChange={(e) => setBudget(parseInt(e.target.value))}
              style={styles.slider}
            />
            <div style={styles.sliderLabels}>
              <span>$0</span>
              <span>$5,000</span>
            </div>
          </div>

          <div style={styles.presets}>
            <p style={styles.presetsLabel}>Quick Select:</p>
            <div style={styles.presetsGrid}>
              {budgetPresets.map((preset) => (
                <button
                  key={preset.value}
                  onClick={() => setBudget(preset.value)}
                  style={{
                    ...styles.presetButton,
                    ...(budget === preset.value ? styles.presetButtonActive : {})
                  }}
                >
                  {budget === preset.value && <Check size={16} />}
                  {preset.label}
                </button>
              ))}
            </div>
          </div>

          <button
            style={styles.applyButton}
            onClick={() => onSetBudget(budget)}
          >
            Apply Budget
          </button>
        </div>
      </div>
    </div>
  );
};

const styles = {
  overlay: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: 'rgba(0, 0, 0, 0.6)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 2000,
    padding: '20px'
  },
  modal: {
    background: '#fff',
    borderRadius: '20px',
    width: '100%',
    maxWidth: '600px',
    maxHeight: '90vh',
    overflow: 'auto',
    position: 'relative',
    animation: 'slideUp 0.3s ease'
  },
  closeButton: {
    position: 'absolute',
    top: '20px',
    right: '20px',
    background: 'transparent',
    border: 'none',
    cursor: 'pointer',
    color: '#6b7280',
    padding: '8px',
    borderRadius: '8px',
    transition: 'background 0.2s'
  },
  header: {
    textAlign: 'center',
    padding: '40px 40px 24px',
    borderBottom: '1px solid #e5e7eb'
  },
  title: {
    fontSize: '28px',
    fontWeight: '800',
    color: '#1f2937',
    marginTop: '16px',
    marginBottom: '8px'
  },
  subtitle: {
    fontSize: '15px',
    color: '#6b7280',
    lineHeight: '1.6'
  },
  content: {
    padding: '32px 40px'
  },
  sliderContainer: {
    marginBottom: '32px'
  },
  label: {
    display: 'block',
    fontSize: '18px',
    fontWeight: '700',
    color: '#1f2937',
    marginBottom: '16px',
    textAlign: 'center'
  },
  slider: {
    width: '100%',
    height: '8px',
    borderRadius: '4px',
    outline: 'none',
    cursor: 'pointer',
    appearance: 'none',
    background: 'linear-gradient(to right, #dbeafe, #2563eb)'
  },
  sliderLabels: {
    display: 'flex',
    justifyContent: 'space-between',
    marginTop: '8px',
    fontSize: '13px',
    color: '#6b7280',
    fontWeight: '500'
  },
  presets: {
    marginBottom: '32px'
  },
  presetsLabel: {
    fontSize: '14px',
    fontWeight: '600',
    color: '#4b5563',
    marginBottom: '12px'
  },
  presetsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(2, 1fr)',
    gap: '10px'
  },
  presetButton: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px',
    padding: '12px 16px',
    background: '#f9fafb',
    border: '2px solid #e5e7eb',
    borderRadius: '10px',
    fontSize: '14px',
    fontWeight: '600',
    cursor: 'pointer',
    fontFamily: 'inherit',
    color: '#4b5563',
    transition: 'all 0.2s'
  },
  presetButtonActive: {
    background: '#eff6ff',
    borderColor: '#2563eb',
    color: '#2563eb'
  },
  info: {
    background: '#f0f9ff',
    border: '1px solid #bae6fd',
    borderRadius: '12px',
    padding: '20px',
    marginBottom: '24px'
  },
  infoText: {
    fontSize: '14px',
    fontWeight: '600',
    color: '#0369a1',
    marginBottom: '12px'
  },
  infoList: {
    margin: 0,
    paddingLeft: '20px',
    fontSize: '14px',
    color: '#0c4a6e',
    lineHeight: '1.8'
  },
  applyButton: {
    width: '100%',
    padding: '16px',
    background: 'linear-gradient(135deg, #2563eb, #1d4ed8)',
    color: '#fff',
    border: 'none',
    borderRadius: '12px',
    fontSize: '17px',
    fontWeight: '700',
    cursor: 'pointer',
    fontFamily: 'inherit',
    boxShadow: '0 4px 12px rgba(37, 99, 235, 0.3)',
    transition: 'transform 0.2s'
  }
};

export default BudgetModal;