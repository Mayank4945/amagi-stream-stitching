import React from 'react';

const Header = ({ activeTab, setActiveTab }) => {
  const tabs = [
    { id: 'dashboard', label: 'Dashboard', icon: '📊' },
    { id: 'streams', label: 'Streams', icon: '📹' },
    { id: 'monitor', label: 'Monitor', icon: '🖥️' },
    { id: 'control', label: 'Control', icon: '🎛️' },
  ];

  return (
    <header style={styles.header}>
      <div style={styles.container}>
        <div style={styles.logo}>
          <h1 style={styles.logoText}>
            <span style={styles.logoIcon}>🎥</span> Amagi Stream Stitching
          </h1>
          <p style={styles.subtitle}>Multi-View Live Stream Platform</p>
        </div>
        
        <nav style={styles.nav}>
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              style={{
                ...styles.navButton,
                ...(activeTab === tab.id ? styles.navButtonActive : {})
              }}
            >
              <span style={styles.tabIcon}>{tab.icon}</span>
              {tab.label}
            </button>
          ))}
        </nav>
      </div>
    </header>
  );
};

const styles = {
  header: {
    background: 'linear-gradient(135deg, #1e40af 0%, #2563eb 100%)',
    boxShadow: '0 4px 6px rgba(0, 0, 0, 0.3)',
    position: 'sticky',
    top: 0,
    zIndex: 1000,
  },
  container: {
    maxWidth: '1400px',
    margin: '0 auto',
    padding: '20px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '20px',
  },
  logo: {
    display: 'flex',
    flexDirection: 'column',
    gap: '4px',
  },
  logoText: {
    fontSize: '24px',
    fontWeight: '700',
    color: 'white',
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    margin: 0,
  },
  logoIcon: {
    fontSize: '28px',
  },
  subtitle: {
    fontSize: '12px',
    color: 'rgba(255, 255, 255, 0.8)',
    margin: 0,
  },
  nav: {
    display: 'flex',
    gap: '10px',
  },
  navButton: {
    padding: '10px 20px',
    border: 'none',
    borderRadius: '6px',
    background: 'rgba(255, 255, 255, 0.1)',
    color: 'white',
    fontSize: '14px',
    fontWeight: '500',
    cursor: 'pointer',
    transition: 'all 0.2s',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  },
  navButtonActive: {
    background: 'white',
    color: '#2563eb',
  },
  tabIcon: {
    fontSize: '16px',
  },
};

export default Header;
