import React, { useRef, useEffect } from 'react';
import Hls from 'hls.js';
import { FaPlay, FaVolumeMute, FaVolumeUp } from 'react-icons/fa';

const VideoGrid = ({
  gridConfig,
  streams,
  selectedAudioPosition,
  onVideoClick,
  outputUrl,
  isStitching,
}) => {
  const videoRef = useRef(null);
  const hlsRef = useRef(null);

  // Calculate grid dimensions
  const getGridDimensions = () => {
    const layouts = {
      '1x1': { rows: 1, cols: 1 },
      '2x2': { rows: 2, cols: 2 },
      '3x3': { rows: 3, cols: 3 },
      '4x4': { rows: 4, cols: 4 },
    };
    return layouts[gridConfig.layout] || layouts['2x2'];
  };

  const { rows, cols } = getGridDimensions();
  const totalCells = rows * cols;
  const enabledStreams = streams.filter(s => s.enabled);

  // Initialize HLS player for stitched output
  useEffect(() => {
    if (!isStitching || !outputUrl || !videoRef.current) return;

    const video = videoRef.current;

    if (Hls.isSupported()) {
      const hls = new Hls({
        enableWorker: true,
        lowLatencyMode: true,
        backBufferLength: 90,
      });

      hls.loadSource(outputUrl);
      hls.attachMedia(video);

      hls.on(Hls.Events.MANIFEST_PARSED, () => {
        video.play().catch(err => console.log('Autoplay prevented:', err));
      });

      hls.on(Hls.Events.ERROR, (event, data) => {
        if (data.fatal) {
          console.error('HLS Error:', data);
        }
      });

      hlsRef.current = hls;

      return () => {
        hls.destroy();
      };
    } else if (video.canPlayType('application/vnd.apple.mpegurl')) {
      // Native HLS support (Safari)
      video.src = outputUrl;
      video.addEventListener('loadedmetadata', () => {
        video.play().catch(err => console.log('Autoplay prevented:', err));
      });
    }
  }, [isStitching, outputUrl]);

  // Render grid cells
  const renderGridCells = () => {
    const cells = [];
    
    for (let i = 0; i < totalCells; i++) {
      const stream = enabledStreams[i];
      const isSelected = i === selectedAudioPosition;
      
      cells.push(
        <div
          key={i}
          onClick={() => stream && onVideoClick(i)}
          style={{
            ...styles.cell,
            ...(stream && styles.cellActive),
            ...(isSelected && styles.cellSelected),
          }}
        >
          {stream ? (
            <>
              <div style={styles.cellContent}>
                <div style={styles.cellPosition}>{i + 1}</div>
                <div style={styles.cellInfo}>
                  <div style={styles.cellName}>{stream.name}</div>
                  <div style={styles.cellUrl}>{stream.url.substring(0, 40)}...</div>
                </div>
                {isSelected && (
                  <div style={styles.audioIndicator}>
                    <FaVolumeUp />
                    <span style={styles.audioText}>Audio Active</span>
                  </div>
                )}
              </div>
              {!isSelected && (
                <div style={styles.cellOverlay}>
                  <FaVolumeMute style={styles.muteIcon} />
                  <span style={styles.overlayText}>Click to enable audio</span>
                </div>
              )}
            </>
          ) : (
            <div style={styles.emptyCell}>
              <div style={styles.emptyIcon}>+</div>
              <div style={styles.emptyText}>No Stream</div>
            </div>
          )}
        </div>
      );
    }
    
    return cells;
  };

  return (
    <div style={styles.container}>
      {/* Preview Grid (before streaming) */}
      {!isStitching && (
        <div style={styles.previewContainer}>
          <div style={styles.previewHeader}>
            <h2 style={styles.previewTitle}>Stream Preview</h2>
            <p style={styles.previewSubtitle}>
              {gridConfig.layout} Grid • {gridConfig.resolution} • {gridConfig.framerate} FPS
            </p>
          </div>
          
          <div
            style={{
              ...styles.gridContainer,
              gridTemplateColumns: `repeat(${cols}, 1fr)`,
              gridTemplateRows: `repeat(${rows}, 1fr)`,
            }}
          >
            {renderGridCells()}
          </div>

          <div style={styles.previewFooter}>
            <div style={styles.infoCard}>
              <FaPlay style={styles.infoIcon} />
              <div>
                <div style={styles.infoTitle}>Ready to Stream</div>
                <div style={styles.infoText}>
                  Click "Start Streaming" to begin. You have {enabledStreams.length} active streams.
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Live Streaming Output */}
      {isStitching && (
        <div style={styles.streamingContainer}>
          <div style={styles.streamingHeader}>
            <div style={styles.liveIndicator}>
              <span style={styles.liveDot}></span>
              <span style={styles.liveText}>LIVE</span>
            </div>
            <div style={styles.streamInfo}>
              <span style={styles.streamInfoText}>
                {gridConfig.layout} • {gridConfig.resolution} • {gridConfig.framerate}fps
              </span>
            </div>
          </div>

          <div style={styles.videoContainer}>
            <video
              ref={videoRef}
              style={styles.video}
              controls
              autoPlay
              muted={false}
            />
          </div>

          {/* Stream Grid Overlay */}
          <div style={styles.streamControls}>
            <div style={styles.controlsHeader}>
              <h3 style={styles.controlsTitle}>Audio Source Selection</h3>
              <p style={styles.controlsSubtitle}>Click a stream to use its audio</p>
            </div>
            
            <div
              style={{
                ...styles.miniGridContainer,
                gridTemplateColumns: `repeat(${cols}, 1fr)`,
              }}
            >
              {Array.from({ length: totalCells }).map((_, i) => {
                const stream = enabledStreams[i];
                const isSelected = i === selectedAudioPosition;
                
                return (
                  <div
                    key={i}
                    onClick={() => stream && onVideoClick(i)}
                    style={{
                      ...styles.miniCell,
                      ...(stream && styles.miniCellActive),
                      ...(isSelected && styles.miniCellSelected),
                    }}
                  >
                    <div style={styles.miniCellNumber}>{i + 1}</div>
                    {stream && (
                      <div style={styles.miniCellName}>{stream.name}</div>
                    )}
                    {isSelected && <FaVolumeUp style={styles.miniAudioIcon} />}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const styles = {
  container: {
    height: '100%',
    display: 'flex',
    flexDirection: 'column',
  },
  previewContainer: {
    display: 'flex',
    flexDirection: 'column',
    gap: '24px',
  },
  previewHeader: {
    textAlign: 'center',
  },
  previewTitle: {
    fontSize: '28px',
    fontWeight: '700',
    color: 'white',
    margin: '0 0 8px 0',
  },
  previewSubtitle: {
    fontSize: '14px',
    color: '#94a3b8',
    margin: 0,
  },
  gridContainer: {
    display: 'grid',
    gap: '16px',
    aspectRatio: '16 / 9',
    maxHeight: 'calc(100vh - 300px)',
  },
  cell: {
    background: '#1e293b',
    border: '2px solid #334155',
    borderRadius: '12px',
    overflow: 'hidden',
    position: 'relative',
    cursor: 'default',
    transition: 'all 0.3s',
  },
  cellActive: {
    cursor: 'pointer',
    border: '2px solid #475569',
  },
  cellSelected: {
    border: '4px solid #3b82f6',
    boxShadow: '0 0 20px rgba(59, 130, 246, 0.4)',
  },
  cellContent: {
    padding: '16px',
    height: '100%',
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
  },
  cellPosition: {
    width: '32px',
    height: '32px',
    background: '#3b82f6',
    borderRadius: '8px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '16px',
    fontWeight: '700',
    color: 'white',
  },
  cellInfo: {
    flex: 1,
  },
  cellName: {
    fontSize: '16px',
    fontWeight: '600',
    color: 'white',
    marginBottom: '4px',
  },
  cellUrl: {
    fontSize: '11px',
    color: '#64748b',
    fontFamily: 'monospace',
  },
  audioIndicator: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    padding: '8px 12px',
    background: '#3b82f6',
    borderRadius: '8px',
    fontSize: '12px',
    fontWeight: '600',
    color: 'white',
  },
  audioText: {
    fontSize: '12px',
  },
  cellOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: 'rgba(0, 0, 0, 0.7)',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px',
    opacity: 0,
    transition: 'opacity 0.3s',
  },
  muteIcon: {
    fontSize: '32px',
    color: 'white',
  },
  overlayText: {
    fontSize: '13px',
    fontWeight: '600',
    color: 'white',
  },
  emptyCell: {
    height: '100%',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px',
  },
  emptyIcon: {
    fontSize: '48px',
    color: '#475569',
  },
  emptyText: {
    fontSize: '13px',
    color: '#64748b',
    fontWeight: '500',
  },
  previewFooter: {
    marginTop: '24px',
  },
  infoCard: {
    background: '#1e293b',
    border: '1px solid #334155',
    borderRadius: '12px',
    padding: '20px',
    display: 'flex',
    gap: '16px',
    alignItems: 'flex-start',
  },
  infoIcon: {
    fontSize: '24px',
    color: '#3b82f6',
    marginTop: '4px',
  },
  infoTitle: {
    fontSize: '16px',
    fontWeight: '600',
    color: 'white',
    marginBottom: '4px',
  },
  infoText: {
    fontSize: '14px',
    color: '#94a3b8',
    lineHeight: '1.6',
  },
  streamingContainer: {
    display: 'flex',
    flexDirection: 'column',
    gap: '24px',
  },
  streamingHeader: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  liveIndicator: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    padding: '8px 16px',
    background: '#dc2626',
    borderRadius: '8px',
  },
  liveDot: {
    width: '8px',
    height: '8px',
    background: 'white',
    borderRadius: '50%',
    animation: 'pulse 2s infinite',
  },
  liveText: {
    fontSize: '14px',
    fontWeight: '700',
    color: 'white',
  },
  streamInfo: {
    padding: '8px 16px',
    background: '#1e293b',
    borderRadius: '8px',
  },
  streamInfoText: {
    fontSize: '13px',
    color: '#94a3b8',
    fontWeight: '500',
  },
  videoContainer: {
    background: 'black',
    borderRadius: '12px',
    overflow: 'hidden',
    aspectRatio: '16 / 9',
  },
  video: {
    width: '100%',
    height: '100%',
    display: 'block',
  },
  streamControls: {
    background: '#1e293b',
    border: '1px solid #334155',
    borderRadius: '12px',
    padding: '20px',
  },
  controlsHeader: {
    marginBottom: '16px',
  },
  controlsTitle: {
    fontSize: '16px',
    fontWeight: '600',
    color: 'white',
    margin: '0 0 4px 0',
  },
  controlsSubtitle: {
    fontSize: '13px',
    color: '#64748b',
    margin: 0,
  },
  miniGridContainer: {
    display: 'grid',
    gap: '12px',
  },
  miniCell: {
    background: '#334155',
    border: '2px solid #475569',
    borderRadius: '8px',
    padding: '12px',
    cursor: 'default',
    transition: 'all 0.2s',
    position: 'relative',
    minHeight: '60px',
    display: 'flex',
    flexDirection: 'column',
    gap: '4px',
  },
  miniCellActive: {
    cursor: 'pointer',
  },
  miniCellSelected: {
    background: '#3b82f6',
    borderColor: '#3b82f6',
    transform: 'scale(1.05)',
  },
  miniCellNumber: {
    fontSize: '14px',
    fontWeight: '700',
    color: 'white',
  },
  miniCellName: {
    fontSize: '11px',
    color: '#cbd5e1',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap',
  },
  miniAudioIcon: {
    position: 'absolute',
    top: '8px',
    right: '8px',
    fontSize: '14px',
    color: 'white',
  },
};

// Add CSS for pulse animation
const styleSheet = document.styleSheets[0];
styleSheet.insertRule(`
  @keyframes pulse {
    0%, 100% { opacity: 1; }
    50% { opacity: 0.5; }
  }
`, styleSheet.cssRules.length);

export default VideoGrid;
