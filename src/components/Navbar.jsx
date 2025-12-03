// src/components/Navbar.jsx - FIXED POSITION (Stays at top when scrolling)
import React, { useState } from 'react';
import { Menu, X, Monitor, TrendingUp, GitCompare, List, DollarSign, Moon, Sun,Heart } from 'lucide-react';

const Navbar = ({ navigate, currentPage, compareCount, userBudget, onSetBudget, darkMode, setDarkMode }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const menuItems = [
    { id: 'home', label: 'Home', icon: Monitor },
    { id: 'browse', label: 'Browse', icon: List },
    { id: 'compare', label: `Compare ${compareCount > 0 ? `(${compareCount})` : ''}`, icon: GitCompare },
    { id: 'rankings', label: 'Rankings', icon: TrendingUp },
    { id: 'wishlist', label: 'Wishlist', icon: Heart }

  ];

  return (
    <div style={styles.navWrapper}>
      {/* Top Header Bar */}
      <div style={styles.topBar}>
        <div style={styles.container}>
          <div style={styles.topContent}>
            <div style={styles.logo} onClick={() => navigate('home')}>
              <Monitor size={32} color="#fbbf24" />
              <span style={styles.logoText}>
                SPEC<span style={styles.logoHighlight}>SPOT</span>
              </span>
            </div>
            
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              {/* Budget Button in Top Bar */}
              <button
                onClick={onSetBudget}
                style={styles.budgetButton}
                title="Set your budget"
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = '#fbbf24';
                  e.currentTarget.style.color = '#2c3e50';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'transparent';
                  e.currentTarget.style.color = '#fbbf24';
                }}
              >
                <DollarSign size={18} />
                <span>{userBudget > 0 ? `${userBudget.toLocaleString()}` : 'Set Budget'}</span>
              </button>

              {/* Dark Mode Toggle */}
              <button
                onClick={() => setDarkMode(!darkMode)}
                style={styles.themeToggle}
                title={darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
              >
                {darkMode ? <Sun size={20} /> : <Moon size={20} />}
              </button>
            </div>

            <button
              style={styles.mobileMenuButton}
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Navigation Menu Bar */}
      <div style={styles.menuBar}>
        <div style={styles.container}>
          <div style={styles.desktopMenu}>
            {menuItems.map(item => {
              const Icon = item.icon;
              const isActive = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    navigate(item.id);
                    setMobileMenuOpen(false);
                  }}
                  style={{
                    ...styles.navButton,
                    ...(isActive ? styles.navButtonActive : {})
                  }}
                  onMouseEnter={(e) => {
                    if (!isActive) {
                      e.currentTarget.style.background = '#2c3e50';
                      e.currentTarget.style.color = '#fbbf24';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!isActive) {
                      e.currentTarget.style.background = 'transparent';
                      e.currentTarget.style.color = '#d1d5db';
                    }
                  }}
                >
                  <Icon size={20} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>

          {mobileMenuOpen && (
            <div style={styles.mobileMenu}>
              {menuItems.map(item => {
                const Icon = item.icon;
                const isActive = currentPage === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      navigate(item.id);
                      setMobileMenuOpen(false);
                    }}
                    style={{
                      ...styles.mobileNavButton,
                      ...(isActive ? styles.mobileNavButtonActive : {})
                    }}
                  >
                    <Icon size={18} />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const styles = {
  navWrapper: {
    position: 'relative',
    width: '100%',
    zIndex: 1000,
    boxShadow: '0 2px 8px rgba(0,0,0,0.4)'
  },
  topBar: {
    background: '#2c3e50',
    borderBottom: '1px solid #1a252f'
  },
  container: {
    maxWidth: '1400px',
    margin: '0 auto',
    padding: '0 20px'
  },
  topContent: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    height: '70px'
  },
  logo: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    cursor: 'pointer',
    userSelect: 'none'
  },
  logoText: {
    fontSize: '26px',
    fontWeight: '700',
    color: '#e5e7eb',
    letterSpacing: '0.5px'
  },
  logoHighlight: {
    color: '#fbbf24'
  },
  budgetButton: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    padding: '10px 20px',
    border: '2px solid #fbbf24',
    background: 'transparent',
    color: '#fbbf24',
    fontSize: '15px',
    fontWeight: '600',
    cursor: 'pointer',
    borderRadius: '6px',
    transition: 'all 0.2s',
    fontFamily: 'inherit'
  },
  themeToggle: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '44px',
    height: '44px',
    border: '2px solid #fbbf24',
    background: 'transparent',
    color: '#fbbf24',
    cursor: 'pointer',
    borderRadius: '8px',
    transition: 'all 0.2s',
    fontFamily: 'inherit',
    marginLeft: '8px'
  },
  mobileMenuButton: {
    display: 'none',
    padding: '8px',
    border: 'none',
    background: 'transparent',
    cursor: 'pointer',
    color: '#e5e7eb'
  },
  menuBar: {
    background: '#34495e',
    borderBottom: '1px solid #2c3e50'
  },
  desktopMenu: {
    display: 'flex',
    gap: '0',
    alignItems: 'center'
  },
  navButton: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    padding: '16px 24px',
    border: 'none',
    background: 'transparent',
    color: '#d1d5db',
    fontSize: '15px',
    fontWeight: '500',
    cursor: 'pointer',
    borderRadius: '0',
    transition: 'all 0.2s',
    fontFamily: 'inherit',
    borderBottom: '3px solid transparent'
  },
  navButtonActive: {
    background: '#2c3e50',
    color: '#fbbf24',
    borderBottom: '3px solid #fbbf24'
  },
  mobileMenu: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0',
    paddingBottom: '12px'
  },
  mobileNavButton: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    padding: '14px 16px',
    border: 'none',
    background: 'transparent',
    color: '#d1d5db',
    fontSize: '15px',
    fontWeight: '500',
    cursor: 'pointer',
    borderRadius: '0',
    transition: 'all 0.2s',
    fontFamily: 'inherit',
    textAlign: 'left',
    borderLeft: '3px solid transparent'
  },
  mobileNavButtonActive: {
    background: '#2c3e50',
    color: '#fbbf24',
    borderLeft: '3px solid #fbbf24'
  }
};

// Add CSS for responsive behavior
if (typeof document !== 'undefined') {
  const styleElement = document.getElementById('navbar-responsive-styles') || document.createElement('style');
  styleElement.id = 'navbar-responsive-styles';
  styleElement.innerHTML = `
    @media (max-width: 768px) {
      nav [style*="desktopMenu"] {
        display: none !important;
      }
      nav button[style*="mobileMenuButton"] {
        display: block !important;
      }
    }
  `;
  if (!document.getElementById('navbar-responsive-styles')) {
    document.head.appendChild(styleElement);
  }
}

export default Navbar;