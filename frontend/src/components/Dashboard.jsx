import React, { useEffect, useState } from 'react';
import axios from 'axios';

const Dashboard = ({ streams, stitchStatus }) => {
  const [systemHealth, setSystemHealth] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchSystemHealth();
    const interval = setInterval(fetchSystemHealth, 5000);
    return () => clearInterval(interval);
  }, []);

  const fetchSystemHealth = async () => {
    try {
      const response = await axios.get('/api/health/system');
      setSystemHealth(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching system health:', error);
      setLoading(false);
    }
  };

  if (loading) {
    return <div style={styles.loading}>Loading dashboard...</div>;
  }

  const activeStreams = streams.filter(s => s.enabled).length;
  const totalStreams = streams.length;

  return (
    <div style={styles.dashboard}>
      <h2 style={styles.title}>System Overview</h2>

      {/* Stats Grid */}
      <div style={styles.statsGrid}>
        <div style={styles.statCard}>
          <div style={styles.statIcon}>📹</div>
          <div style={styles.statContent}>
            <div style={styles.statValue}>{totalStreams}</div>
            <div style={styles.statLabel}>Total Streams</div>
          </div>
        </div>

        <div style={styles.statCard}>
          <div style={{ ...styles.statIcon, background: '#10b981' }}>✓</div>
          <div style={styles.statContent}>
            <div style={styles.statValue}>{activeStreams}</div>
            <div style={styles.statLabel}>Active Streams</div>
          </div>
        </div>

        <div style={styles.statCard}>
          <div style={{ ...styles.statIcon, background: stitchStatus?.isRunning ? '#10b981' : '#6b7280' }}>
            {stitchStatus?.isRunning ? '▶' : '⏸'}
          </div>
          <div style={styles.statContent}>
            <div style={styles.statValue}>{stitchStatus?.isRunning ? 'Running' : 'Stopped'}</div>
            <div style={styles.statLabel}>Stitch Status</div>
          </div>
        </div>

        <div style={styles.statCard}>
          <div style={{ ...styles.statIcon, background: '#f59e0b' }}>💻</div>
          <div style={styles.statContent}>
            <div style={styles.statValue}>{systemHealth?.cpu.cores}</div>
            <div style={styles.statLabel}>CPU Cores</div>
          </div>
        </div>
      </div>

      {/* System Health */}
      <div style={styles.section}>
        <h3 style={styles.sectionTitle}>System Health</h3>
        <div style={styles.grid}>
          <div style={styles.card}>
            <h4 style={styles.cardTitle}>CPU</h4>
            <p style={styles.cardText}>{systemHealth?.cpu.model}</p>
            <p style={styles.cardText}>Cores: {systemHealth?.cpu.cores}</p>
            <p style={styles.cardText}>
              Load: {systemHealth?.cpu.loadAvg.map(l => l.toFixed(2)).join(', ')}
            </p>
          </div>

          <div style={styles.card}>
            <h4 style={styles.cardTitle}>Memory</h4>
            <p style={styles.cardText}>Total: {systemHealth?.memory.total}</p>
            <p style={styles.cardText}>Used: {systemHealth?.memory.used}</p>
            <p style={styles.cardText}>Free: {systemHealth?.memory.free}</p>
            <div style={styles.progressBar}>
              <div 
                style={{
                  ...styles.progressFill,
                  width: systemHealth?.memory.usagePercent
                }}
              />
            </div>
            <p style={styles.cardText}>{systemHealth?.memory.usagePercent} used</p>
          </div>

          <div style={styles.card}>
            <h4 style={styles.cardTitle}>System</h4>
            <p style={styles.cardText}>Platform: {systemHealth?.system.platform}</p>
            <p style={styles.cardText}>Architecture: {systemHealth?.system.arch}</p>
            <p style={styles.cardText}>Hostname: {systemHealth?.system.hostname}</p>
            <p style={styles.cardText}>
              Uptime: {Math.floor(systemHealth?.system.uptime / 3600)}h {Math.floor((systemHealth?.system.uptime % 3600) / 60)}m
            </p>
          </div>
        </div>
      </div>

      {/* Recent Streams */}
      {streams.length > 0 && (
        <div style={styles.section}>
          <h3 style={styles.sectionTitle}>Recent Streams</h3>
          <div style={styles.streamList}>
            {streams.slice(0, 5).map(stream => (
              <div key={stream.id} style={styles.streamItem}>
                <div style={styles.streamInfo}>
                  <span style={styles.streamName}>{stream.name}</span>
                  <span style={styles.streamUrl}>{stream.url}</span>
                </div>
                <span style={{
                  ...styles.badge,
                  background: stream.enabled ? '#10b981' : '#6b7280'
                }}>
                  {stream.enabled ? 'Enabled' : 'Disabled'}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

const styles = {
  dashboard: {
    maxWidth: '1400px',
    margin: '0 auto',
  },
  title: {
    fontSize: '28px',
    fontWeight: '700',
    marginBottom: '30px',
    color: 'white',
  },
  loading: {
    textAlign: 'center',
    padding: '40px',
    fontSize: '18px',
    color: '#9ca3af',
  },
  statsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '20px',
    marginBottom: '40px',
  },
  statCard: {
    background: '#374151',
    borderRadius: '12px',
    padding: '24px',
    display: 'flex',
    alignItems: 'center',
    gap: '20px',
    boxShadow: '0 4px 6px rgba(0, 0, 0, 0.3)',
  },
  statIcon: {
    width: '60px',
    height: '60px',
    borderRadius: '12px',
    background: '#2563eb',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '28px',
  },
  statContent: {
    flex: 1,
  },
  statValue: {
    fontSize: '32px',
    fontWeight: '700',
    color: 'white',
    marginBottom: '4px',
  },
  statLabel: {
    fontSize: '14px',
    color: '#9ca3af',
  },
  section: {
    marginBottom: '40px',
  },
  sectionTitle: {
    fontSize: '20px',
    fontWeight: '600',
    marginBottom: '20px',
    color: 'white',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    gap: '20px',
  },
  card: {
    background: '#374151',
    borderRadius: '8px',
    padding: '20px',
    boxShadow: '0 4px 6px rgba(0, 0, 0, 0.3)',
  },
  cardTitle: {
    fontSize: '16px',
    fontWeight: '600',
    marginBottom: '16px',
    color: 'white',
  },
  cardText: {
    fontSize: '14px',
    color: '#d1d5db',
    marginBottom: '8px',
  },
  progressBar: {
    width: '100%',
    height: '8px',
    background: '#1f2937',
    borderRadius: '4px',
    overflow: 'hidden',
    marginTop: '12px',
    marginBottom: '8px',
  },
  progressFill: {
    height: '100%',
    background: 'linear-gradient(90deg, #10b981, #059669)',
    transition: 'width 0.3s ease',
  },
  streamList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
  },
  streamItem: {
    background: '#374151',
    borderRadius: '8px',
    padding: '16px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    boxShadow: '0 2px 4px rgba(0, 0, 0, 0.2)',
  },
  streamInfo: {
    display: 'flex',
    flexDirection: 'column',
    gap: '4px',
  },
  streamName: {
    fontSize: '14px',
    fontWeight: '600',
    color: 'white',
  },
  streamUrl: {
    fontSize: '12px',
    color: '#9ca3af',
  },
  badge: {
    padding: '4px 12px',
    borderRadius: '12px',
    fontSize: '12px',
    fontWeight: '600',
    color: 'white',
  },
};

export default Dashboard;
