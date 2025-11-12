import React from 'react';
import { FaUser, FaSignOutAlt, FaClock } from 'react-icons/fa';

const ClientHeader = ({ user, onLogout }) => {
  const [currentTime, setCurrentTime] = React.useState(new Date());

  React.useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatTime = (date) => {
    return date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    });
  };

  return (
    <div style={styles.header}>
      <div style={styles.left}>
        <div style={styles.logo}>
          <span style={styles.logoIcon}>🎬</span>
          <div>
            <h1 style={styles.logoText}>Amagi Stream Stitching</h1>
            <p style={styles.logoSubtext}>Professional Multi-View Platform</p>
          </div>
        </div>
      </div>

      <div style={styles.right}>
        <div style={styles.timeDisplay}>
          <FaClock style={styles.timeIcon} />
          <span style={styles.timeText}>{formatTime(currentTime)}</span>
        </div>

        <div style={styles.divider}></div>

        <div style={styles.userSection}>
          <div style={styles.userInfo}>
            <FaUser style={styles.userIcon} />
            <div>
              <div style={styles.userName}>{user?.username || 'Client'}</div>
              <div style={styles.userRole}>Client Dashboard</div>
            </div>
          </div>

          <button onClick={onLogout} style={styles.logoutButton}>
            <FaSignOutAlt style={styles.logoutIcon} />
            <span style={styles.logoutText}>Logout</span>
          </button>
        </div>
      </div>
    </div>
  );
};

const styles = {
  header: {
    height: '80px',
    background: '#1e293b',
    borderBottom: '2px solid #334155',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '0 32px',
  },
  left: {
    display: 'flex',
    alignItems: 'center',
  },
  logo: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
  },
  logoIcon: {
    fontSize: '32px',
  },
  logoText: {
    fontSize: '20px',
    fontWeight: '700',
    color: 'white',
    margin: 0,
    lineHeight: 1.2,
  },
  logoSubtext: {
    fontSize: '12px',
    color: '#64748b',
    margin: 0,
    lineHeight: 1.2,
  },
  right: {
    display: 'flex',
    alignItems: 'center',
    gap: '24px',
  },
  timeDisplay: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    padding: '10px 16px',
    background: '#334155',
    borderRadius: '8px',
  },
  timeIcon: {
    fontSize: '14px',
    color: '#3b82f6',
  },
  timeText: {
    fontSize: '14px',
    fontWeight: '600',
    color: 'white',
    fontFamily: 'monospace',
  },
  divider: {
    width: '1px',
    height: '40px',
    background: '#334155',
  },
  userSection: {
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
  },
  userInfo: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
  },
  userIcon: {
    fontSize: '20px',
    color: '#3b82f6',
    padding: '10px',
    background: '#334155',
    borderRadius: '8px',
  },
  userName: {
    fontSize: '14px',
    fontWeight: '600',
    color: 'white',
    lineHeight: 1.2,
  },
  userRole: {
    fontSize: '12px',
    color: '#64748b',
    lineHeight: 1.2,
  },
  logoutButton: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    padding: '10px 16px',
    background: '#dc2626',
    border: 'none',
    borderRadius: '8px',
    color: 'white',
    fontSize: '14px',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'all 0.2s',
  },
  logoutIcon: {
    fontSize: '14px',
  },
  logoutText: {
    fontSize: '14px',
  },
};

export default ClientHeader;
