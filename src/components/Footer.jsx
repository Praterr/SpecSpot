import React from 'react';
import { Monitor, Github, Twitter, Linkedin } from 'lucide-react';

const Footer = ({ darkMode }) => {
  const styles = darkMode ? darkFooterStyles : footerStyles;
  
  return (
    <footer style={styles.footer}>
      <div style={styles.container}>
        <div style={styles.content}>
          <div style={styles.column}>
            <div style={styles.logo}>
              <Monitor size={24} color="#2563eb" />
              <span style={styles.logoText}>SpecSpot</span>
            </div>
            <p style={styles.description}>
              Your trusted platform for comparing laptop specifications and making informed purchase decisions.
            </p>
            <div style={styles.social}>
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" style={styles.iconLink}>
                <Github size={20} style={styles.icon} />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" style={styles.iconLink}>
                <Twitter size={20} style={styles.icon} />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" style={styles.iconLink}>
                <Linkedin size={20} style={styles.icon} />
              </a>
            </div>
          </div>

          <div style={styles.column}>
            <h4 style={styles.heading}>Product</h4>
            <ul style={styles.list}>
              <li style={styles.listItem}>
                <a href="#browse" style={styles.link}>Browse Laptops</a>
              </li>
              <li style={styles.listItem}>
                <a href="#compare" style={styles.link}>Compare</a>
              </li>
              <li style={styles.listItem}>
                <a href="#rankings" style={styles.link}>Rankings</a>
              </li>
              <li style={styles.listItem}>
                <a href="#categories" style={styles.link}>Categories</a>
              </li>
            </ul>
          </div>

          <div style={styles.column}>
            <h4 style={styles.heading}>Company</h4>
            <ul style={styles.list}>
              <li style={styles.listItem}>
                <a href="#about" style={styles.link}>About Us</a>
              </li>
              <li style={styles.listItem}>
                <a href="#contact" style={styles.link}>Contact</a>
              </li>
              <li style={styles.listItem}>
                <a href="#privacy" style={styles.link}>Privacy Policy</a>
              </li>
              <li style={styles.listItem}>
                <a href="#terms" style={styles.link}>Terms of Service</a>
              </li>
            </ul>
          </div>

          <div style={styles.column}>
            <h4 style={styles.heading}>Resources</h4>
            <ul style={styles.list}>
              <li style={styles.listItem}>
                <a href="#blog" style={styles.link}>Blog</a>
              </li>
              <li style={styles.listItem}>
                <a href="#faq" style={styles.link}>FAQ</a>
              </li>
              <li style={styles.listItem}>
                <a href="#support" style={styles.link}>Support</a>
              </li>
              <li style={styles.listItem}>
                <a href="#feedback" style={styles.link}>Feedback</a>
              </li>
            </ul>
          </div>
        </div>

        <div style={styles.bottom}>
          <p style={styles.copyright}>© 2025 SpecSpot. All rights reserved.</p>
          <p style={styles.credit}>Developed by Prateek Singh</p>
        </div>
      </div>
    </footer>
  );
};

const footerStyles = {
  footer: {
    background: '#0a0e1a',
    color: '#fff',
    marginTop: '80px',
    borderTop: '1px solid #1e293b'
  },
  container: {
    maxWidth: '1400px',
    margin: '0 auto',
    padding: '60px 20px 30px'
  },
  content: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '40px',
    marginBottom: '40px'
  },
  column: {
    display: 'flex',
    flexDirection: 'column',
    gap: '16px'
  },
  logo: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px'
  },
  logoText: {
    fontSize: '22px',
    fontWeight: '700',
    color: '#fff'
  },
  description: {
    color: '#9ca3af',
    lineHeight: '1.6',
    fontSize: '14px'
  },
  social: {
    display: 'flex',
    gap: '16px',
    marginTop: '8px'
  },
  iconLink: {
    textDecoration: 'none',
    display: 'flex',
    alignItems: 'center'
  },
  icon: {
    cursor: 'pointer',
    color: '#9ca3af',
    transition: 'color 0.2s'
  },
  heading: {
    fontSize: '16px',
    fontWeight: '600',
    marginBottom: '8px',
    color: '#fff'
  },
  list: {
    listStyle: 'none',
    padding: 0,
    margin: 0,
    display: 'flex',
    flexDirection: 'column',
    gap: '10px'
  },
  listItem: {
    fontSize: '14px'
  },
  link: {
    color: '#9ca3af',
    textDecoration: 'none',
    cursor: 'pointer',
    transition: 'color 0.2s',
    display: 'inline-block'
  },
  bottom: {
    borderTop: '1px solid #374151',
    paddingTop: '30px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '16px'
  },
  copyright: {
    color: '#9ca3af',
    fontSize: '14px'
  },
  credit: {
    color: '#9ca3af',
    fontSize: '14px'
  }
};

const darkFooterStyles = {
  ...footerStyles,
  footer: {
    background: '#020617',
    color: '#fff',
    marginTop: '80px',
    borderTop: '1px solid #1e293b'
  }
};

export default Footer;