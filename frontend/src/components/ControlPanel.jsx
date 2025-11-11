import React, { useState, useEffect } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';

const ControlPanel = ({ streams, stitchStatus, setStitchStatus }) => {
  const [config, setConfig] = useState({
    layout: '4x4',
    resolution: '1920x1080',
    framerate: 30,
    bitrate: '4000k',
  });
  const [layouts, setLayouts] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchLayouts();
    fetchStitchStatus();
  }, []);

  const fetchLayouts = async () => {
    try {
      const response = await axios.get('/api/stitch/layouts');
      setLayouts(response.data.data);
    } catch (error) {
      console.error('Error fetching layouts:', error);
    }
  };

  const fetchStitchStatus = async () => {
    try {
      const response = await axios.get('/api/stitch/status');
      setStitchStatus(response.data.data);
      if (response.data.data.config) {
        setConfig(response.data.data.config);
      }
    } catch (error) {
      console.error('Error fetching stitch status:', error);
    }
  };

  const handleStartStitch = async () => {
    setLoading(true);
    try {
      const response = await axios.post('/api/stitch/start', config);
      toast.success('Stitching started successfully!');
      setStitchStatus(response.data.data);
      setLoading(false);
    } catch (error) {
      toast.error(error.response?.data?.error || 'Failed to start stitching');
      setLoading(false);
    }
  };

  const handleStopStitch = async () => {
    setLoading(true);
    try {
      await axios.post('/api/stitch/stop');
      toast.success('Stitching stopped');
      fetchStitchStatus();
      setLoading(false);
    } catch (error) {
      toast.error('Failed to stop stitching');
      setLoading(false);
    }
  };

  const handleSnapshot = async () => {
    try {
      const response = await axios.post('/api/stitch/snapshot');
      toast.success('Snapshot captured!');
      window.open(response.data.data.url, '_blank');
    } catch (error) {
      toast.error(error.response?.data?.error || 'Failed to capture snapshot');
    }
  };

  const enabledStreams = streams.filter(s => s.enabled).length;

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Stitch Control Panel</h2>

      {/* Status Overview */}
      <div style={styles.statusCard}>
        <div style={styles.statusHeader}>
          <h3 style={styles.statusTitle}>Current Status</h3>
          <span style={{
            ...styles.statusBadge,
            background: stitchStatus?.isRunning ? '#10b981' : '#6b7280'
          }}>
            {stitchStatus?.isRunning ? '● Running' : '○ Stopped'}
          </span>
        </div>

        <div style={styles.statusGrid}>
          <div style={styles.statusItem}>
            <span style={styles.statusLabel}>Active Streams</span>
            <span style={styles.statusValue}>{enabledStreams} / {streams.length}</span>
          </div>
          <div style={styles.statusItem}>
            <span style={styles.statusLabel}>Layout</span>
            <span style={styles.statusValue}>{stitchStatus?.config?.layout || config.layout}</span>
          </div>
          <div style={styles.statusItem}>
            <span style={styles.statusLabel}>Resolution</span>
            <span style={styles.statusValue}>{stitchStatus?.config?.resolution || config.resolution}</span>
          </div>
          <div style={styles.statusItem}>
            <span style={styles.statusLabel}>Uptime</span>
            <span style={styles.statusValue}>
              {stitchStatus?.uptime ? `${Math.floor(stitchStatus.uptime / 60)}m ${stitchStatus.uptime % 60}s` : '0s'}
            </span>
          </div>
        </div>

        {stitchStatus?.outputUrl && (
          <div style={styles.outputUrl}>
            <span style={styles.outputLabel}>Output URL:</span>
            <a href={stitchStatus.outputUrl} target="_blank" rel="noopener noreferrer" style={styles.outputLink}>
              {stitchStatus.outputUrl}
            </a>
          </div>
        )}
      </div>

      {/* Configuration */}
      <div style={styles.configCard}>
        <h3 style={styles.configTitle}>Stitch Configuration</h3>
        
        <div style={styles.configGrid}>
          <div style={styles.formGroup}>
            <label style={styles.label}>Layout</label>
            <select
              value={config.layout}
              onChange={(e) => setConfig({ ...config, layout: e.target.value })}
              disabled={stitchStatus?.isRunning}
              style={styles.select}
            >
              {layouts.map(layout => (
                <option key={layout.id} value={layout.id}>
                  {layout.name} ({layout.maxStreams} streams)
                </option>
              ))}
            </select>
          </div>

          <div style={styles.formGroup}>
            <label style={styles.label}>Resolution</label>
            <select
              value={config.resolution}
              onChange={(e) => setConfig({ ...config, resolution: e.target.value })}
              disabled={stitchStatus?.isRunning}
              style={styles.select}
            >
              <option value="1920x1080">1920x1080 (Full HD)</option>
              <option value="1280x720">1280x720 (HD)</option>
              <option value="960x540">960x540 (qHD)</option>
              <option value="640x360">640x360 (Low)</option>
            </select>
          </div>

          <div style={styles.formGroup}>
            <label style={styles.label}>Frame Rate</label>
            <select
              value={config.framerate}
              onChange={(e) => setConfig({ ...config, framerate: parseInt(e.target.value) })}
              disabled={stitchStatus?.isRunning}
              style={styles.select}
            >
              <option value="60">60 FPS</option>
              <option value="30">30 FPS</option>
              <option value="25">25 FPS</option>
              <option value="24">24 FPS</option>
              <option value="15">15 FPS</option>
            </select>
          </div>

          <div style={styles.formGroup}>
            <label style={styles.label}>Bitrate</label>
            <select
              value={config.bitrate}
              onChange={(e) => setConfig({ ...config, bitrate: e.target.value })}
              disabled={stitchStatus?.isRunning}
              style={styles.select}
            >
              <option value="6000k">6000 kbps (High)</option>
              <option value="4000k">4000 kbps (Medium)</option>
              <option value="2000k">2000 kbps (Low)</option>
              <option value="1000k">1000 kbps (Very Low)</option>
            </select>
          </div>
        </div>

        {stitchStatus?.isRunning && (
          <div style={styles.warningBox}>
            ⚠️ Stop stitching to modify configuration
          </div>
        )}
      </div>

      {/* Controls */}
      <div style={styles.controls}>
        {!stitchStatus?.isRunning ? (
          <button
            onClick={handleStartStitch}
            disabled={loading || enabledStreams === 0}
            style={{
              ...styles.btnLarge,
              background: '#10b981',
              opacity: enabledStreams === 0 ? 0.5 : 1,
            }}
          >
            {loading ? '⏳ Starting...' : '▶️ Start Stitching'}
          </button>
        ) : (
          <>
            <button
              onClick={handleStopStitch}
              disabled={loading}
              style={{ ...styles.btnLarge, background: '#ef4444' }}
            >
              {loading ? '⏳ Stopping...' : '⏹️ Stop Stitching'}
            </button>
            <button
              onClick={handleSnapshot}
              style={{ ...styles.btnLarge, background: '#f59e0b' }}
            >
              📸 Take Snapshot
            </button>
          </>
        )}
      </div>

      {enabledStreams === 0 && (
        <div style={styles.infoBox}>
          ℹ️ Please add and enable at least one stream to start stitching
        </div>
      )}

      {/* Recommendations for Limited Hardware */}
      <div style={styles.recommendationsCard}>
        <h3 style={styles.recommendationsTitle}>⚡ Performance Recommendations</h3>
        <p style={styles.recommendationsText}>
          For your system (i5-6200U, 8GB RAM), we recommend:
        </p>
        <ul style={styles.recommendationsList}>
          <li>Start with <strong>2x2</strong> layout (4 streams max)</li>
          <li>Use <strong>1280x720</strong> resolution</li>
          <li>Set framerate to <strong>25-30 FPS</strong></li>
          <li>Use <strong>2000k bitrate</strong></li>
          <li>Consider using <strong>Oracle Cloud Free Tier</strong> for processing 16 streams</li>
          <li>Close unnecessary applications while stitching</li>
        </ul>
      </div>
    </div>
  );
};

const styles = {
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
  },
  title: {
    fontSize: '28px',
    fontWeight: '700',
    marginBottom: '30px',
    color: 'white',
  },
  statusCard: {
    background: '#374151',
    borderRadius: '12px',
    padding: '24px',
    marginBottom: '24px',
    boxShadow: '0 4px 6px rgba(0, 0, 0, 0.3)',
  },
  statusHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '20px',
  },
  statusTitle: {
    fontSize: '20px',
    fontWeight: '600',
    color: 'white',
  },
  statusBadge: {
    padding: '6px 16px',
    borderRadius: '16px',
    fontSize: '14px',
    fontWeight: '600',
    color: 'white',
  },
  statusGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '16px',
  },
  statusItem: {
    display: 'flex',
    flexDirection: 'column',
    gap: '4px',
  },
  statusLabel: {
    fontSize: '12px',
    color: '#9ca3af',
    fontWeight: '500',
  },
  statusValue: {
    fontSize: '18px',
    color: 'white',
    fontWeight: '600',
  },
  outputUrl: {
    marginTop: '16px',
    padding: '12px',
    background: '#1f2937',
    borderRadius: '6px',
    display: 'flex',
    gap: '8px',
    alignItems: 'center',
  },
  outputLabel: {
    fontSize: '14px',
    color: '#9ca3af',
    fontWeight: '500',
  },
  outputLink: {
    fontSize: '14px',
    color: '#60a5fa',
    textDecoration: 'none',
    wordBreak: 'break-all',
  },
  configCard: {
    background: '#374151',
    borderRadius: '12px',
    padding: '24px',
    marginBottom: '24px',
    boxShadow: '0 4px 6px rgba(0, 0, 0, 0.3)',
  },
  configTitle: {
    fontSize: '20px',
    fontWeight: '600',
    marginBottom: '20px',
    color: 'white',
  },
  configGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '16px',
  },
  formGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
  },
  label: {
    fontSize: '14px',
    fontWeight: '500',
    color: '#d1d5db',
  },
  select: {
    padding: '10px',
    background: '#1f2937',
    border: '1px solid #4b5563',
    borderRadius: '6px',
    color: 'white',
    fontSize: '14px',
  },
  warningBox: {
    marginTop: '16px',
    padding: '12px',
    background: '#f59e0b20',
    border: '1px solid #f59e0b',
    borderRadius: '6px',
    color: '#fbbf24',
    fontSize: '14px',
  },
  controls: {
    display: 'flex',
    gap: '16px',
    marginBottom: '24px',
    flexWrap: 'wrap',
  },
  btnLarge: {
    flex: 1,
    minWidth: '200px',
    padding: '16px 32px',
    border: 'none',
    borderRadius: '8px',
    color: 'white',
    fontSize: '16px',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'opacity 0.2s',
  },
  infoBox: {
    padding: '16px',
    background: '#2563eb20',
    border: '1px solid #2563eb',
    borderRadius: '8px',
    color: '#60a5fa',
    fontSize: '14px',
    marginBottom: '24px',
  },
  recommendationsCard: {
    background: '#374151',
    borderRadius: '12px',
    padding: '24px',
    boxShadow: '0 4px 6px rgba(0, 0, 0, 0.3)',
  },
  recommendationsTitle: {
    fontSize: '18px',
    fontWeight: '600',
    marginBottom: '12px',
    color: 'white',
  },
  recommendationsText: {
    fontSize: '14px',
    color: '#d1d5db',
    marginBottom: '12px',
  },
  recommendationsList: {
    margin: 0,
    paddingLeft: '20px',
    color: '#d1d5db',
    fontSize: '14px',
  },
};

export default ControlPanel;
