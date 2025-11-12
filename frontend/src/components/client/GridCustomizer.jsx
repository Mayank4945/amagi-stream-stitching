import React from 'react';
import { FaPlay, FaStop, FaTh, FaVideo, FaCog } from 'react-icons/fa';

const GridCustomizer = ({
  gridConfig,
  setGridConfig,
  streams,
  isStitching,
  onStartStreaming,
  onStopStreaming,
}) => {
  const layouts = [
    { id: '1x1', name: 'Single', rows: 1, cols: 1, icon: '▢' },
    { id: '2x2', name: '2×2 Grid', rows: 2, cols: 2, icon: '⊞' },
    { id: '3x3', name: '3×3 Grid', rows: 3, cols: 3, icon: '⊟' },
    { id: '4x4', name: '4×4 Grid', rows: 4, cols: 4, icon: '⊠' },
  ];

  const resolutions = [
    { value: '1280x720', label: '720p HD' },
    { value: '1920x1080', label: '1080p Full HD' },
    { value: '2560x1440', label: '1440p 2K' },
    { value: '3840x2160', label: '2160p 4K' },
  ];

  const framerates = [
    { value: 25, label: '25 FPS' },
    { value: 30, label: '30 FPS' },
    { value: 60, label: '60 FPS' },
  ];

  const bitrates = [
    { value: '1000k', label: '1 Mbps' },
    { value: '2000k', label: '2 Mbps' },
    { value: '4000k', label: '4 Mbps' },
    { value: '8000k', label: '8 Mbps' },
  ];

  return (
    <div style={styles.container}>
      {/* Header */}
      <div style={styles.header}>
        <FaCog style={styles.headerIcon} />
        <h2 style={styles.title}>Grid Customizer</h2>
      </div>

      {/* Layout Selection */}
      <div style={styles.section}>
        <label style={styles.sectionLabel}>
          <FaTh style={styles.labelIcon} />
          Layout Type
        </label>
        <div style={styles.layoutGrid}>
          {layouts.map(layout => (
            <button
              key={layout.id}
              onClick={() => !isStitching && setGridConfig({ ...gridConfig, layout: layout.id })}
              style={{
                ...styles.layoutButton,
                ...(gridConfig.layout === layout.id && styles.layoutButtonActive),
                ...(isStitching && styles.layoutButtonDisabled),
              }}
              disabled={isStitching}
            >
              <span style={styles.layoutIcon}>{layout.icon}</span>
              <span style={styles.layoutName}>{layout.name}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Video Quality Settings */}
      <div style={styles.section}>
        <label style={styles.sectionLabel}>
          <FaVideo style={styles.labelIcon} />
          Video Quality
        </label>

        {/* Resolution */}
        <div style={styles.inputGroup}>
          <label style={styles.inputLabel}>Resolution</label>
          <select
            value={gridConfig.resolution}
            onChange={(e) => !isStitching && setGridConfig({ ...gridConfig, resolution: e.target.value })}
            style={styles.select}
            disabled={isStitching}
          >
            {resolutions.map(res => (
              <option key={res.value} value={res.value}>{res.label}</option>
            ))}
          </select>
        </div>

        {/* Frame Rate */}
        <div style={styles.inputGroup}>
          <label style={styles.inputLabel}>Frame Rate</label>
          <select
            value={gridConfig.framerate}
            onChange={(e) => !isStitching && setGridConfig({ ...gridConfig, framerate: parseInt(e.target.value) })}
            style={styles.select}
            disabled={isStitching}
          >
            {framerates.map(fps => (
              <option key={fps.value} value={fps.value}>{fps.label}</option>
            ))}
          </select>
        </div>

        {/* Bitrate */}
        <div style={styles.inputGroup}>
          <label style={styles.inputLabel}>Bitrate</label>
          <select
            value={gridConfig.bitrate}
            onChange={(e) => !isStitching && setGridConfig({ ...gridConfig, bitrate: e.target.value })}
            style={styles.select}
            disabled={isStitching}
          >
            {bitrates.map(br => (
              <option key={br.value} value={br.value}>{br.label}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Stream Status */}
      <div style={styles.section}>
        <label style={styles.sectionLabel}>Stream Status</label>
        <div style={styles.statusCard}>
          <div style={styles.statusRow}>
            <span style={styles.statusLabel}>Active Streams:</span>
            <span style={styles.statusValue}>{streams.filter(s => s.enabled).length}</span>
          </div>
          <div style={styles.statusRow}>
            <span style={styles.statusLabel}>Total Streams:</span>
            <span style={styles.statusValue}>{streams.length}</span>
          </div>
          <div style={styles.statusRow}>
            <span style={styles.statusLabel}>Status:</span>
            <span style={{
              ...styles.statusBadge,
              background: isStitching ? '#10b981' : '#6b7280',
            }}>
              {isStitching ? 'Streaming' : 'Stopped'}
            </span>
          </div>
        </div>
      </div>

      {/* Control Buttons */}
      <div style={styles.controls}>
        {!isStitching ? (
          <button onClick={onStartStreaming} style={styles.startButton}>
            <FaPlay style={styles.buttonIcon} />
            Start Streaming
          </button>
        ) : (
          <button onClick={onStopStreaming} style={styles.stopButton}>
            <FaStop style={styles.buttonIcon} />
            Stop Streaming
          </button>
        )}
      </div>

      {/* Instructions */}
      <div style={styles.instructions}>
        <p style={styles.instructionTitle}>💡 How to Use:</p>
        <ul style={styles.instructionList}>
          <li>Select your preferred grid layout</li>
          <li>Adjust video quality settings</li>
          <li>Click "Start Streaming" to begin</li>
          <li>Click on any video to select its audio</li>
          <li>Selected video will show a blue outline</li>
        </ul>
      </div>
    </div>
  );
};

const styles = {
  container: {
    height: '100%',
    display: 'flex',
    flexDirection: 'column',
    padding: '24px',
    gap: '24px',
  },
  header: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    paddingBottom: '16px',
    borderBottom: '2px solid #334155',
  },
  headerIcon: {
    fontSize: '24px',
    color: '#3b82f6',
  },
  title: {
    fontSize: '22px',
    fontWeight: '700',
    color: 'white',
    margin: 0,
  },
  section: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
  },
  sectionLabel: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    fontSize: '14px',
    fontWeight: '600',
    color: '#94a3b8',
    textTransform: 'uppercase',
    letterSpacing: '0.5px',
  },
  labelIcon: {
    fontSize: '14px',
    color: '#3b82f6',
  },
  layoutGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(2, 1fr)',
    gap: '12px',
  },
  layoutButton: {
    padding: '16px',
    background: '#334155',
    border: '2px solid #475569',
    borderRadius: '12px',
    cursor: 'pointer',
    transition: 'all 0.2s',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '8px',
  },
  layoutButtonActive: {
    background: '#3b82f6',
    borderColor: '#3b82f6',
    transform: 'scale(1.05)',
  },
  layoutButtonDisabled: {
    opacity: 0.5,
    cursor: 'not-allowed',
  },
  layoutIcon: {
    fontSize: '32px',
    color: 'white',
  },
  layoutName: {
    fontSize: '12px',
    fontWeight: '600',
    color: 'white',
  },
  inputGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
  },
  inputLabel: {
    fontSize: '13px',
    fontWeight: '500',
    color: '#cbd5e1',
  },
  select: {
    padding: '10px 12px',
    background: '#334155',
    border: '1px solid #475569',
    borderRadius: '8px',
    color: 'white',
    fontSize: '14px',
    cursor: 'pointer',
    outline: 'none',
  },
  statusCard: {
    background: '#334155',
    borderRadius: '12px',
    padding: '16px',
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
  },
  statusRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  statusLabel: {
    fontSize: '13px',
    color: '#94a3b8',
  },
  statusValue: {
    fontSize: '14px',
    fontWeight: '600',
    color: 'white',
  },
  statusBadge: {
    padding: '4px 12px',
    borderRadius: '12px',
    fontSize: '12px',
    fontWeight: '600',
    color: 'white',
  },
  controls: {
    marginTop: 'auto',
  },
  startButton: {
    width: '100%',
    padding: '16px',
    background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
    border: 'none',
    borderRadius: '12px',
    color: 'white',
    fontSize: '16px',
    fontWeight: '600',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px',
    transition: 'transform 0.2s',
  },
  stopButton: {
    width: '100%',
    padding: '16px',
    background: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
    border: 'none',
    borderRadius: '12px',
    color: 'white',
    fontSize: '16px',
    fontWeight: '600',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px',
    transition: 'transform 0.2s',
  },
  buttonIcon: {
    fontSize: '16px',
  },
  instructions: {
    background: '#334155',
    borderRadius: '12px',
    padding: '16px',
  },
  instructionTitle: {
    fontSize: '13px',
    fontWeight: '600',
    color: '#fbbf24',
    margin: '0 0 12px 0',
  },
  instructionList: {
    margin: 0,
    paddingLeft: '20px',
    fontSize: '12px',
    color: '#cbd5e1',
    lineHeight: '1.8',
  },
};

export default GridCustomizer;
