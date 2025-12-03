import { useState } from 'react';

const StairsTransition = () => {
  const [key, setKey] = useState(0);

  return (
    <>
      {/* Stairs Container */}
      <div key={key} style={styles.stairsContainer}>
        {[...Array(8)].map((_, i) => (
          <div
            key={i}
            style={{
              ...styles.stair,
              animation: `slideDown 0.6s ease forwards ${i * 0.15}s, slideUp 0.6s ease forwards ${2.5 + i * 0.15}s`
            }}
          >
            {/* Animated gradient overlay */}
            <div style={{
              ...styles.stairGradient,
              animationDelay: `${i * 0.1}s`
            }}></div>
            
            {/* Moving particles */}
           {[...Array(100)].map((_, p) => (
  <div
    key={p}
    style={{
      ...styles.particle,
      top: `${Math.random() * 100}%`,
      left: `${Math.random() * 100}%`,
      animationDelay: `${Math.random() * 3}s`,
      transform: `scale(${0.5 + Math.random()})`
    }}
  />
))}

          </div>
        ))}
      </div>

      {/* SpecSpot Text */}
      <div style={styles.textContainer}>
        <h1 style={styles.brandText}>SpecSpot</h1>
      </div>

      <style>
        {`
          @keyframes slideDown {
            from { transform: translateY(-100%); }
            to { transform: translateY(0); }
          }
          @keyframes slideUp {
            from { transform: translateY(0); }
            to { transform: translateY(100%); }
          }
          @keyframes fadeInOut {
            0% { opacity: 0; }
            20% { opacity: 1; }
            80% { opacity: 1; }
            100% { opacity: 0; }
          }
          @keyframes gradientShift {
            0% { transform: translateY(-100%); opacity: 0; }
            50% { opacity: 0.3; }
            100% { transform: translateY(100%); opacity: 0; }
          }
          @keyframes particleFloat {
            0% { transform: translateY(100vh) scale(0); opacity: 0; }
            10% { opacity: 0.6; }
            90% { opacity: 0.6; }
            100% { transform: translateY(-100vh) scale(1); opacity: 0; }
          }
          @keyframes shimmer {
            0% { background-position: -1000px 0; }
            100% { background-position: 1000px 0; }
          }
        `}
      </style>
    </>
  );
};

const styles = {
  stairsContainer: {
    position: 'fixed',
    top: 0,
    left: 0,
    width: '100%',
    height: '100vh',
    display: 'flex',
    pointerEvents: 'none',
    zIndex: 9999
  },
  stair: {
    flex: 1,
    background: '#1a1a2e',
    transform: 'translateY(-100%)',
    position: 'relative',
    overflow: 'hidden'
  },
  stairGradient: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    background: 'linear-gradient(180deg, transparent 0%, rgba(102, 126, 234, 0.4) 50%, transparent 100%)',
    animation: 'gradientShift 3s ease-in-out infinite',
    opacity: 0
  },
  particle: {
    position: 'absolute',
    left: '50%',
    width: '4px',
    height: '4px',
    background: 'rgba(102, 126, 234, 0.8)',
    borderRadius: '50%',
    boxShadow: '0 0 10px rgba(102, 126, 234, 0.8)',
    animation: 'particleFloat 4s ease-in-out infinite',
    transform: 'translateX(-50%)'
  },
  textContainer: {
    position: 'fixed',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    zIndex: 10000,
    pointerEvents: 'none',
    animation: 'fadeInOut 2.5s ease forwards 1.2s'
  },
  brandText: {
    fontSize: '72px',
    fontWeight: '900',
    color: '#fff',
    letterSpacing: '2px',
    textShadow: '0 4px 20px rgba(0,0,0,0.3)',
    margin: 0,
    whiteSpace: 'nowrap'
  }
};

export default StairsTransition;
