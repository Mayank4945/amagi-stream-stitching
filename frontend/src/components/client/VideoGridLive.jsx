import React, { useRef, useEffect, useState } from 'react';
import Hls from 'hls.js';
import { FaPlay, FaVolumeMute, FaVolumeUp, FaSpinner } from 'react-icons/fa';

// Individual stream cell component with its own video player
const StreamCell = ({ stream, position, isSelected, onClick }) => {
  const videoRef = useRef(null);
  const hlsRef = useRef(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!stream || !videoRef.current) return;

    const video = videoRef.current;
    setIsLoading(true);
    setError(null);

    // Check if URL is HLS
    const isHLS = stream.url.includes('.m3u8') || stream.url.includes('hls');

    if (isHLS && Hls.isSupported()) {
      const hls = new Hls({
        enableWorker: true,
        lowLatencyMode: true,
        backBufferLength: 30,
      });

      hls.loadSource(stream.url);
      hls.attachMedia(video);

      hls.on(Hls.Events.MANIFEST_PARSED, () => {
        setIsLoading(false);
        video.muted = !isSelected; // Only selected stream has audio
        video.play().catch(err => {
          console.log('Autoplay prevented:', err);
          setError('Click to play');
        });
      });

      hls.on(Hls.Events.ERROR, (event, data) => {
        if (data.fatal) {
          setError('Stream error');
          console.error('HLS Error:', data);
        }
      });

      hlsRef.current = hls;

      return () => {
        hls.destroy();
      };
    } else if (video.canPlayType('application/vnd.apple.mpegurl')) {
      // Native HLS support (Safari)
      video.src = stream.url;
      video.muted = !isSelected;
      video.addEventListener('loadedmetadata', () => {
        setIsLoading(false);
        video.play().catch(err => {
          console.log('Autoplay prevented:', err);
          setError('Click to play');
        });
      });
    } else {
      // Regular video
      video.src = stream.url;
      video.muted = !isSelected;
      video.onloadeddata = () => {
        setIsLoading(false);
        video.play().catch(err => setError('Click to play'));
      };
      video.onerror = () => {
        setError('Stream unavailable');
        setIsLoading(false);
      };
    }
  }, [stream, isSelected]);

  // Update audio when selection changes
  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.muted = !isSelected;
    }
  }, [isSelected]);

  const handleClick = () => {
    onClick(position);
    // Try to play if paused
    if (videoRef.current && videoRef.current.paused) {
      videoRef.current.play().catch(console.log);
    }
  };

  return (
    <div
      onClick={handleClick}
      style={{
        ...styles.cell,
        ...(stream && styles.cellActive),
        ...(isSelected && styles.cellSelected),
      }}
    >
      {stream ? (
        <>
          {/* Live Video Player */}
          <video
            ref={videoRef}
            style={styles.video}
            autoPlay
            loop
            playsInline
            muted={!isSelected}
          />

          {/* Loading Overlay */}
          {isLoading && (
            <div style={styles.loadingOverlay}>
              <FaSpinner style={styles.spinner} />
              <span style={styles.loadingText}>Loading stream...</span>
            </div>
          )}

          {/* Error Overlay */}
          {error && !isLoading && (
            <div style={styles.errorOverlay}>
              <span style={styles.errorText}>{error}</span>
            </div>
          )}

          {/* Stream Info Overlay */}
          <div style={styles.cellOverlay}>
            <div style={styles.cellHeader}>
              <div style={styles.cellPosition}>{position + 1}</div>
              <div style={styles.cellName}>{stream.name}</div>
            </div>
            
            {isSelected && (
              <div style={styles.audioIndicator}>
                <FaVolumeUp style={styles.audioIcon} />
                <span style={styles.audioText}>Audio Active</span>
              </div>
            )}
            
            {!isSelected && (
              <div style={styles.muteIndicator}>
                <FaVolumeMute style={styles.muteIcon} />
              </div>
            )}
          </div>
        </>
      ) : (
        <div style={styles.emptyCell}>
          <div style={styles.emptyIcon}>+</div>
          <div style={styles.emptyText}>No Stream</div>
        </div>
      )}
    </div>
  );
};

// Main VideoGrid component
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
      video.src = outputUrl;
      video.addEventListener('loadedmetadata', () => {
        video.play().catch(err => console.log('Autoplay prevented:', err));
      });
    }
  }, [isStitching, outputUrl]);

  return (
    <div style={styles.container}>
      {/* Live Preview Grid (ALWAYS SHOW LIVE STREAMS) */}
      <div style={styles.previewContainer}>
        <div style={styles.previewHeader}>
          <h2 style={styles.previewTitle}>
            {isStitching ? '🔴 Live Stitched Output' : '📺 Live Stream Preview'}
          </h2>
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
          {Array.from({ length: totalCells }).map((_, i) => (
            <StreamCell
              key={i}
              stream={enabledStreams[i]}
              position={i}
              isSelected={i === selectedAudioPosition}
              onClick={onVideoClick}
            />
          ))}
        </div>

        <div style={styles.previewFooter}>
          <div style={styles.infoCard}>
            <FaPlay style={styles.infoIcon} />
            <div>
              <div style={styles.infoTitle}>Live Streaming Active</div>
              <div style={styles.infoText}>
                Click any stream to select its audio • Selected stream has 🔵 blue border
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stitched Output Player (when streaming) */}
      {isStitching && outputUrl && (
        <div style={styles.outputContainer}>
          <h3 style={styles.outputTitle}>Final Stitched Output</h3>
          <video
            ref={videoRef}
            style={styles.outputVideo}
            controls
            autoPlay
            muted
          />
        </div>
      )}
    </div>
  );
};

const styles = {
  container: {
    width: '100%',
    height: '100%',
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
  },
  previewContainer: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
  },
  previewHeader: {
    textAlign: 'center',
  },
  previewTitle: {
    fontSize: '24px',
    fontWeight: '700',
    color: '#ffffff',
    margin: '0 0 8px 0',
  },
  previewSubtitle: {
    fontSize: '14px',
    color: '#94a3b8',
    margin: 0,
  },
  gridContainer: {
    display: 'grid',
    gap: '12px',
    flex: 1,
    minHeight: '400px',
  },
  cell: {
    position: 'relative',
    background: '#1e293b',
    borderRadius: '12px',
    overflow: 'hidden',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    border: '3px solid transparent',
    minHeight: '200px',
  },
  cellActive: {
    border: '3px solid #475569',
  },
  cellSelected: {
    border: '4px solid #3b82f6',
    boxShadow: '0 0 20px rgba(59, 130, 246, 0.5)',
  },
  video: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    position: 'absolute',
    top: 0,
    left: 0,
  },
  cellOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: 'linear-gradient(to bottom, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0) 40%, rgba(0,0,0,0) 60%, rgba(0,0,0,0.7) 100%)',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    padding: '12px',
    pointerEvents: 'none',
  },
  cellHeader: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  },
  cellPosition: {
    background: '#3b82f6',
    color: 'white',
    width: '32px',
    height: '32px',
    borderRadius: '8px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontWeight: '700',
    fontSize: '14px',
  },
  cellName: {
    fontSize: '16px',
    fontWeight: '600',
    color: 'white',
    textShadow: '0 2px 4px rgba(0,0,0,0.5)',
  },
  audioIndicator: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    background: '#10b981',
    padding: '6px 12px',
    borderRadius: '20px',
    alignSelf: 'flex-start',
  },
  audioIcon: {
    color: 'white',
    fontSize: '14px',
  },
  audioText: {
    color: 'white',
    fontSize: '12px',
    fontWeight: '600',
  },
  muteIndicator: {
    display: 'flex',
    alignItems: 'center',
    alignSelf: 'flex-end',
  },
  muteIcon: {
    color: '#94a3b8',
    fontSize: '20px',
  },
  loadingOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: 'rgba(15, 23, 42, 0.9)',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '12px',
    zIndex: 10,
  },
  spinner: {
    fontSize: '32px',
    color: '#3b82f6',
    animation: 'spin 1s linear infinite',
  },
  loadingText: {
    color: '#94a3b8',
    fontSize: '14px',
  },
  errorOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: 'rgba(239, 68, 68, 0.1)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 10,
  },
  errorText: {
    color: '#ef4444',
    fontSize: '14px',
    fontWeight: '600',
  },
  emptyCell: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    height: '100%',
    color: '#475569',
  },
  emptyIcon: {
    fontSize: '48px',
    marginBottom: '8px',
  },
  emptyText: {
    fontSize: '14px',
  },
  previewFooter: {
    display: 'flex',
    gap: '16px',
  },
  infoCard: {
    flex: 1,
    background: '#1e293b',
    borderRadius: '12px',
    padding: '16px',
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
  },
  infoIcon: {
    fontSize: '24px',
    color: '#3b82f6',
  },
  infoTitle: {
    fontSize: '14px',
    fontWeight: '600',
    color: '#ffffff',
    marginBottom: '4px',
  },
  infoText: {
    fontSize: '12px',
    color: '#94a3b8',
  },
  outputContainer: {
    background: '#1e293b',
    borderRadius: '12px',
    padding: '20px',
  },
  outputTitle: {
    fontSize: '18px',
    fontWeight: '600',
    color: '#ffffff',
    marginBottom: '12px',
  },
  outputVideo: {
    width: '100%',
    borderRadius: '8px',
    background: '#0f172a',
  },
};

// Add CSS animation for spinner
const styleSheet = document.createElement('style');
styleSheet.textContent = `
  @keyframes spin {
    from { transform: rotate(0deg); }
    to { transform: rotate(360deg); }
  }
`;
document.head.appendChild(styleSheet);

export default VideoGrid;
