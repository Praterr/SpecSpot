// src/components/ComparisonTable.jsx
import React from 'react';
import { Award, Cpu, HardDrive, Monitor, Battery, DollarSign, Weight, Zap } from 'lucide-react';

const ComparisonTable = ({ laptop1, laptop2 }) => {
  const specs = [
    { 
      label: 'Processor', 
      key: 'processor', 
      icon: Cpu,
      type: 'text'
    },
    { 
      label: 'GPU', 
      key: 'gpu', 
      icon: Zap,
      type: 'text'
    },
    { 
      label: 'RAM', 
      key: 'ram', 
      icon: HardDrive,
      format: (val) => `${val}GB`,
      type: 'number',
      higher: true
    },
    { 
      label: 'Storage', 
      key: 'storage', 
      icon: HardDrive,
      format: (val) => `${val}GB SSD`,
      type: 'number',
      higher: true
    },
    { 
      label: 'Display', 
      key: 'display', 
      icon: Monitor,
      type: 'text'
    },
    { 
      label: 'Resolution', 
      key: 'resolution', 
      icon: Monitor,
      type: 'text'
    },
    { 
      label: 'Refresh Rate', 
      key: 'refreshRate', 
      icon: Monitor,
      format: (val) => `${val}Hz`,
      type: 'number',
      higher: true
    },
    { 
      label: 'Battery Life', 
      key: 'battery', 
      icon: Battery,
      format: (val) => `${val} hours`,
      type: 'number',
      higher: true
    },
    { 
      label: 'Weight', 
      key: 'weight', 
      icon: Weight,
      format: (val) => `${val}kg`,
      type: 'number',
      higher: false
    },
    { 
      label: 'Price', 
      key: 'price', 
      icon: DollarSign,
      format: (val) => `$${val.toLocaleString()}`,
      type: 'number',
      higher: false
    },
    { 
      label: 'Overall Score', 
      key: 'score', 
      icon: Award,
      format: (val) => `${val}/100`,
      type: 'number',
      higher: true
    }
  ];

  const getWinner = (spec) => {
    if (!laptop1 || !laptop2 || spec.type !== 'number') return null;
    
    const val1 = laptop1[spec.key];
    const val2 = laptop2[spec.key];
    
    if (spec.higher) {
      return val1 > val2 ? 'laptop1' : val1 < val2 ? 'laptop2' : null;
    } else {
      return val1 < val2 ? 'laptop1' : val1 > val2 ? 'laptop2' : null;
    }
  };

  const getCellStyle = (spec, laptop) => {
    const winner = getWinner(spec);
    const isWinner = (laptop === 'laptop1' && winner === 'laptop1') || 
                     (laptop === 'laptop2' && winner === 'laptop2');
    
    return {
      ...styles.cell,
      ...(isWinner ? styles.winnerCell : {})
    };
  };

  return (
    <div style={styles.container}>
      <div style={styles.table}>
        <div style={styles.headerRow}>
          <div style={styles.headerCell}>Specification</div>
          <div style={styles.headerCell}>
            {laptop1 ? laptop1.name : 'Laptop 1'}
          </div>
          <div style={styles.headerCell}>
            {laptop2 ? laptop2.name : 'Laptop 2'}
          </div>
        </div>

        {specs.map((spec, index) => {
          const Icon = spec.icon;
          const winner = getWinner(spec);
          
          return (
            <div key={spec.key} style={styles.row}>
              <div style={styles.labelCell}>
                <Icon size={18} color="#6b7280" />
                <span>{spec.label}</span>
              </div>
              
              <div style={getCellStyle(spec, 'laptop1')}>
                {laptop1 ? (
                  <div style={styles.cellContent}>
                    <span>
                      {spec.format ? spec.format(laptop1[spec.key]) : laptop1[spec.key]}
                    </span>
                    {winner === 'laptop1' && (
                      <Award size={16} color="#16a34a" style={styles.winnerIcon} />
                    )}
                  </div>
                ) : (
                  <span style={styles.emptyCell}>-</span>
                )}
              </div>
              
              <div style={getCellStyle(spec, 'laptop2')}>
                {laptop2 ? (
                  <div style={styles.cellContent}>
                    <span>
                      {spec.format ? spec.format(laptop2[spec.key]) : laptop2[spec.key]}
                    </span>
                    {winner === 'laptop2' && (
                      <Award size={16} color="#16a34a" style={styles.winnerIcon} />
                    )}
                  </div>
                ) : (
                  <span style={styles.emptyCell}>-</span>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Summary */}
      {laptop1 && laptop2 && (
        <div style={styles.summary}>
          <h4 style={styles.summaryTitle}>Quick Summary</h4>
          <div style={styles.summaryGrid}>
            <div style={styles.summaryCard}>
              <div style={styles.summaryLabel}>Better Performance</div>
              <div style={styles.summaryValue}>
                {laptop1.score >= laptop2.score ? laptop1.name : laptop2.name}
              </div>
            </div>
            <div style={styles.summaryCard}>
              <div style={styles.summaryLabel}>Better Value</div>
              <div style={styles.summaryValue}>
                {laptop1.price <= laptop2.price ? laptop1.name : laptop2.name}
              </div>
            </div>
            <div style={styles.summaryCard}>
              <div style={styles.summaryLabel}>Longer Battery</div>
              <div style={styles.summaryValue}>
                {laptop1.battery >= laptop2.battery ? laptop1.name : laptop2.name}
              </div>
            </div>
            <div style={styles.summaryCard}>
              <div style={styles.summaryLabel}>More Portable</div>
              <div style={styles.summaryValue}>
                {laptop1.weight <= laptop2.weight ? laptop1.name : laptop2.name}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const styles = {
  container: {
    background: '#fff',
    border: '1px solid #e5e7eb',
    borderRadius: '16px',
    padding: '32px',
    overflow: 'auto'
  },
  table: {
    width: '100%',
    minWidth: '600px'
  },
  headerRow: {
    display: 'grid',
    gridTemplateColumns: '200px 1fr 1fr',
    gap: '16px',
    marginBottom: '16px',
    paddingBottom: '16px',
    borderBottom: '2px solid #e5e7eb'
  },
  headerCell: {
    fontSize: '16px',
    fontWeight: '700',
    color: '#1f2937',
    padding: '12px'
  },
  row: {
    display: 'grid',
    gridTemplateColumns: '200px 1fr 1fr',
    gap: '16px',
    marginBottom: '8px',
    alignItems: 'center'
  },
  labelCell: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    fontSize: '14px',
    fontWeight: '600',
    color: '#4b5563',
    padding: '12px'
  },
  cell: {
    padding: '12px 16px',
    background: '#f9fafb',
    borderRadius: '8px',
    fontSize: '14px',
    color: '#1f2937',
    fontWeight: '500',
    minHeight: '48px',
    display: 'flex',
    alignItems: 'center'
  },
  winnerCell: {
    background: '#dcfce7',
    color: '#16a34a',
    fontWeight: '700',
    border: '2px solid #86efac'
  },
  cellContent: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
    gap: '8px'
  },
  winnerIcon: {
    flexShrink: 0
  },
  emptyCell: {
    color: '#9ca3af',
    fontStyle: 'italic'
  },
  summary: {
    marginTop: '40px',
    paddingTop: '32px',
    borderTop: '2px solid #e5e7eb'
  },
  summaryTitle: {
    fontSize: '20px',
    fontWeight: '700',
    color: '#1f2937',
    marginBottom: '20px'
  },
  summaryGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '16px'
  },
  summaryCard: {
    background: '#f9fafb',
    padding: '16px',
    borderRadius: '12px',
    border: '1px solid #e5e7eb'
  },
  summaryLabel: {
    fontSize: '12px',
    color: '#6b7280',
    fontWeight: '600',
    marginBottom: '8px',
    textTransform: 'uppercase',
    letterSpacing: '0.5px'
  },
  summaryValue: {
    fontSize: '15px',
    color: '#1f2937',
    fontWeight: '700'
  }
};

export default ComparisonTable;